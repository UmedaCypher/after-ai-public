'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { EMAIL, clean, randomCode, sha256 } from '@/lib/supabase/http';
import { getFormation } from '@/lib/catalogue';

export type OrgState = { status: 'idle' | 'ok' | 'error'; error?: string; link?: string };

const ORG_TYPES = ['entreprise', 'collectivite', 'opco', 'branche', 'formation', 'emploi', 'institution', 'association', 'autre'];

/** Rôle de la personne connectée dans l'organisation (lu avec ses propres droits). */
async function myRole(orgId: string) {
  const { supabase, user } = await currentUser();
  if (!supabase || !user) return { user: null, role: null } as const;
  const { data } = await supabase.from('organization_members').select('role').eq('organization_id', orgId).eq('user_id', user.id).maybeSingle();
  return { user, role: data?.role ?? null } as const;
}

export async function createOrganization(_prev: OrgState, form: FormData): Promise<OrgState> {
  const { user } = await currentUser();
  const admin = createAdminClient();
  if (!user || !admin) return { status: 'error', error: 'Reconnectez-vous puis réessayez.' };
  const name = clean(form.get('name'), 160);
  const orgType = clean(form.get('org_type'), 40);
  const siret = clean(form.get('siret'), 20).replace(/\s/g, '');
  if (name.length < 2) return { status: 'error', error: 'Indiquez le nom de l’organisation.' };
  if (!ORG_TYPES.includes(orgType)) return { status: 'error', error: 'Choisissez un type d’organisation.' };
  if (siret && !/^[0-9]{14}$/.test(siret)) return { status: 'error', error: 'Le SIRET compte 14 chiffres.' };

  const { count } = await admin.from('organization_members').select('*', { count: 'exact', head: true }).eq('user_id', user.id).eq('role', 'owner');
  if ((count ?? 0) >= 3) return { status: 'error', error: 'Vous gérez déjà trois organisations. Écrivez-nous pour en ajouter.' };

  const { data: org, error } = await admin.from('organizations').insert({ name, org_type: orgType, siret: siret || null }).select('id').single();
  if (error || !org) return { status: 'error', error: 'Organisation non créée. Réessayez.' };
  await admin.from('organization_members').insert({ organization_id: org.id, user_id: user.id, role: 'owner' });
  await admin.from('profiles').update({ account_type: 'pro', organisation: name }).eq('id', user.id);
  revalidatePath('/compte/organisation/');
  return { status: 'ok' };
}

export async function inviteMember(_prev: OrgState, form: FormData): Promise<OrgState> {
  const orgId = clean(form.get('org'), 40);
  const email = clean(form.get('email'), 254).toLowerCase();
  const role = form.get('role') === 'admin' ? 'admin' : 'member';
  if (!EMAIL.test(email)) return { status: 'error', error: 'Cette adresse e-mail ne semble pas valide.' };
  const { user, role: mine } = await myRole(orgId);
  const admin = createAdminClient();
  if (!user || !admin) return { status: 'error', error: 'Reconnectez-vous puis réessayez.' };
  if (mine !== 'owner' && mine !== 'admin') return { status: 'error', error: 'Seuls les responsables peuvent inviter.' };

  const token = `${randomCode(12)}${randomCode(12)}`;
  const { error } = await admin.from('organization_invitations').insert({
    organization_id: orgId, email, role, token_hash: await sha256(token), invited_by: user.id,
  });
  if (error) return { status: 'error', error: 'Invitation non créée. Réessayez.' };
  const h = await headers();
  const origin = `${h.get('x-forwarded-proto') ?? 'https'}://${h.get('x-forwarded-host') ?? h.get('host')}`;
  revalidatePath('/compte/organisation/');
  // Pas encore d'envoi d'e-mail automatique : le lien est à transmettre à la personne.
  return { status: 'ok', link: `${origin}/compte/invitation/${token}/` };
}

export async function assignSeat(_prev: OrgState, form: FormData): Promise<OrgState> {
  const orgId = clean(form.get('org'), 40);
  const member = clean(form.get('member'), 40);
  const course = getFormation(clean(form.get('course'), 80));
  const { user, role } = await myRole(orgId);
  const admin = createAdminClient();
  if (!user || !admin) return { status: 'error', error: 'Reconnectez-vous puis réessayez.' };
  if (role !== 'owner' && role !== 'admin') return { status: 'error', error: 'Seuls les responsables attribuent les places.' };
  if (!course) return { status: 'error', error: 'Choisissez une formation.' };

  const [{ data: org }, { count: used }, { data: isMember }] = await Promise.all([
    admin.from('organizations').select('seats').eq('id', orgId).single(),
    admin.from('enrollments').select('*', { count: 'exact', head: true }).eq('organization_id', orgId),
    admin.from('organization_members').select('user_id').eq('organization_id', orgId).eq('user_id', member).maybeSingle(),
  ]);
  if (!isMember) return { status: 'error', error: 'Cette personne ne fait pas partie de l’organisation.' };
  if ((used ?? 0) >= (org?.seats ?? 0)) return { status: 'error', error: 'Toutes les places achetées sont attribuées.' };

  const { error } = await admin.from('enrollments').upsert(
    { user_id: member, course_slug: course.slug, source: 'organization', organization_id: orgId },
    { onConflict: 'user_id,course_slug', ignoreDuplicates: true },
  );
  if (error) return { status: 'error', error: 'Place non attribuée. Réessayez.' };
  revalidatePath('/compte/organisation/');
  return { status: 'ok' };
}

export async function removeMember(form: FormData) {
  const orgId = clean(form.get('org'), 40);
  const member = clean(form.get('member'), 40);
  const { user, role } = await myRole(orgId);
  const admin = createAdminClient();
  if (!user || !admin || (role !== 'owner' && role !== 'admin') || member === user.id) return;
  // On ne retire jamais le propriétaire.
  await admin.from('organization_members').delete().eq('organization_id', orgId).eq('user_id', member).neq('role', 'owner');
  revalidatePath('/compte/organisation/');
}

export async function acceptInvitation(form: FormData) {
  const token = clean(form.get('token'), 64);
  const { user } = await currentUser();
  const admin = createAdminClient();
  if (!user || !admin) redirect(`/connexion/?suite=${encodeURIComponent(`/compte/invitation/${token}/`)}`);
  const { data: inv } = await admin.from('organization_invitations').select('*').eq('token_hash', await sha256(token)).maybeSingle();
  if (!inv || inv.accepted_at || new Date(inv.expires_at) < new Date() || inv.email !== (user.email ?? '').toLowerCase()) {
    redirect(`/compte/invitation/${token}/?erreur=1`);
  }
  await admin.from('organization_members').upsert(
    { organization_id: inv.organization_id, user_id: user.id, role: inv.role },
    { onConflict: 'organization_id,user_id', ignoreDuplicates: true },
  );
  await admin.from('organization_invitations').update({ accepted_at: new Date().toISOString() }).eq('id', inv.id);
  redirect('/compte/');
}
