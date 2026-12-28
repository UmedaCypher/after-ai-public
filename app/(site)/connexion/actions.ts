'use server';

import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { safeNext } from '@/lib/supabase/redirect';

export type LoginState = { status: 'idle' | 'sent' | 'error'; error?: string; email?: string };

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

/** Envoie un lien de connexion par e-mail. Crée le compte s'il n'existe pas. */
export async function sendLoginLink(_prev: LoginState, form: FormData): Promise<LoginState> {
  if (String(form.get('website') ?? '').trim()) return { status: 'sent' }; // champ piège
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return { status: 'error', error: 'Cette adresse e-mail ne semble pas valide.', email };

  const supabase = await createClient();
  if (!supabase) return { status: 'error', error: 'La connexion est indisponible pour le moment.', email };

  const h = await headers();
  const origin = `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('x-forwarded-host') ?? h.get('host')}`;
  const suite = safeNext(form.get('suite'));
  const accountType = form.get('account_type') === 'pro' ? 'pro' : 'particulier';

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${origin}/auth/callback/?suite=${encodeURIComponent(suite)}`,
      shouldCreateUser: true,
      // Repris dans le profil à la création du compte (aucun droit n'en dépend).
      data: { account_type: accountType },
    },
  });
  if (error) {
    console.error('connexion: envoi du lien impossible', error.status, error.code);
    const tooMany = error.status === 429;
    return { status: 'error', email, error: tooMany ? 'Trop de demandes. Patientez une minute avant de réessayer.' : 'Le lien n’a pas pu être envoyé. Réessayez dans un instant.' };
  }
  return { status: 'sent', email };
}
