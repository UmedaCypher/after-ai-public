'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { safeNext } from '@/lib/supabase/redirect';
import { syncAccessFromAccount } from '@/lib/academie/acces-sync';

export type LoginState = { status: 'idle' | 'sent' | 'error'; error?: string; email?: string; kind?: 'lien' | 'inscription' | 'oubli' };

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const MIN_PASSWORD = 10;
const unavailable = 'La connexion est indisponible pour le moment.';

async function origin() {
  const h = await headers();
  return `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('x-forwarded-host') ?? h.get('host')}`;
}

function readEmail(form: FormData) {
  return String(form.get('email') ?? '').trim().toLowerCase();
}

function authError(error: { status?: number; code?: string }, email: string, fallback: string): LoginState {
  if (error.status === 429) return { status: 'error', email, error: 'Trop de tentatives. Patientez une minute avant de réessayer.' };
  return { status: 'error', email, error: fallback };
}

/** Connexion par e-mail et mot de passe. */
export async function signIn(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = readEmail(form);
  const password = String(form.get('password') ?? '');
  if (!EMAIL.test(email) || !password) return { status: 'error', email, error: 'Indiquez votre adresse e-mail et votre mot de passe.' };
  const supabase = await createClient();
  if (!supabase) return { status: 'error', email, error: unavailable };

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.code === 'email_not_confirmed') return { status: 'error', email, error: 'Votre adresse n’est pas encore confirmée : ouvrez le lien reçu par e-mail à l’inscription.' };
    return authError(error, email, 'Adresse e-mail ou mot de passe incorrect.');
  }
  await syncAccessFromAccount(supabase, data.user.id, (await origin()).startsWith('https'));
  redirect(safeNext(form.get('suite')));
}

/** Création de compte avec mot de passe. Un e-mail de confirmation est envoyé (Brevo). */
export async function signUp(_prev: LoginState, form: FormData): Promise<LoginState> {
  if (String(form.get('website') ?? '').trim()) return { status: 'sent', kind: 'inscription' }; // champ piège
  const email = readEmail(form);
  const password = String(form.get('password') ?? '');
  const fullName = String(form.get('full_name') ?? '').trim().slice(0, 120);
  if (fullName.length < 2) return { status: 'error', email, error: 'Indiquez votre prénom et votre nom.' };
  if (!EMAIL.test(email) || email.length > 254) return { status: 'error', email, error: 'Cette adresse e-mail ne semble pas valide.' };
  if (password.length < MIN_PASSWORD) return { status: 'error', email, error: `Choisissez un mot de passe d’au moins ${MIN_PASSWORD} caractères.` };
  if (form.get('consent') !== 'on') return { status: 'error', email, error: 'Merci de confirmer avoir pris connaissance de l’information sur vos données.' };
  const supabase = await createClient();
  if (!supabase) return { status: 'error', email, error: unavailable };

  const suite = safeNext(form.get('suite'));
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${await origin()}/auth/callback/?suite=${encodeURIComponent(suite)}`,
      // Repris dans le profil à la création du compte (aucun droit n'en dépend).
      data: { full_name: fullName, account_type: form.get('account_type') === 'pro' ? 'pro' : 'particulier' },
    },
  });
  if (error) {
    if (error.code === 'weak_password') return { status: 'error', email, error: 'Ce mot de passe est trop faible : allongez-le ou mélangez lettres, chiffres et signes.' };
    console.error('inscription impossible', error.status, error.code);
    return authError(error, email, 'Le compte n’a pas pu être créé. Réessayez dans un instant.');
  }
  // Confirmation d'e-mail désactivée dans Supabase : la session existe déjà.
  if (data.session) redirect(suite);
  return { status: 'sent', email, kind: 'inscription' };
}

/** Mot de passe oublié : lien de réinitialisation par e-mail, qui mène à /compte/mot-de-passe/. */
export async function requestReset(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = readEmail(form);
  if (!EMAIL.test(email)) return { status: 'error', email, error: 'Cette adresse e-mail ne semble pas valide.' };
  const supabase = await createClient();
  if (!supabase) return { status: 'error', email, error: unavailable };
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await origin()}/auth/callback/?suite=${encodeURIComponent('/compte/mot-de-passe/')}`,
  });
  if (error) return authError(error, email, 'L’e-mail n’a pas pu être envoyé. Réessayez dans un instant.');
  return { status: 'sent', email, kind: 'oubli' };
}

/** Lien de connexion sans mot de passe (reste proposé en second choix). */
export async function sendLoginLink(_prev: LoginState, form: FormData): Promise<LoginState> {
  if (String(form.get('website') ?? '').trim()) return { status: 'sent', kind: 'lien' };
  const email = readEmail(form);
  if (!EMAIL.test(email) || email.length > 254) return { status: 'error', error: 'Cette adresse e-mail ne semble pas valide.', email };
  const supabase = await createClient();
  if (!supabase) return { status: 'error', error: unavailable, email };

  const suite = safeNext(form.get('suite'));
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${await origin()}/auth/callback/?suite=${encodeURIComponent(suite)}`, shouldCreateUser: false },
  });
  if (error) {
    console.error('connexion: envoi du lien impossible', error.status, error.code);
    return authError(error, email, 'Le lien n’a pas pu être envoyé. Réessayez dans un instant.');
  }
  return { status: 'sent', email, kind: 'lien' };
}

/** Nouveau mot de passe (après le lien « mot de passe oublié », ou depuis Mon compte). */
export async function updatePassword(_prev: LoginState, form: FormData): Promise<LoginState> {
  const password = String(form.get('password') ?? '');
  if (password.length < MIN_PASSWORD) return { status: 'error', error: `Choisissez un mot de passe d’au moins ${MIN_PASSWORD} caractères.` };
  if (password !== String(form.get('confirm') ?? '')) return { status: 'error', error: 'Les deux mots de passe ne sont pas identiques.' };
  const supabase = await createClient();
  if (!supabase) return { status: 'error', error: unavailable };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    if (error.code === 'weak_password') return { status: 'error', error: 'Ce mot de passe est trop faible : allongez-le ou mélangez lettres, chiffres et signes.' };
    if (error.code === 'same_password') return { status: 'error', error: 'Choisissez un mot de passe différent de l’ancien.' };
    return authError(error, '', 'Le mot de passe n’a pas pu être changé. Reconnectez-vous et réessayez.');
  }
  redirect('/compte/?mot-de-passe=ok');
}
