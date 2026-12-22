import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PageHero } from '@/components/ui';
import { ActionForm } from '@/components/compte/ActionForm';
import { currentUser } from '@/lib/supabase/server';
import { formations } from '@/lib/catalogue';
import { getCourse } from '@/lib/courses';
import { assignSeat, createOrganization, inviteMember, removeMember } from './actions';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Mon organisation', robots: { index: false } };

const input = 'mt-2 h-11 w-full rounded-md border border-line-strong bg-white px-4 text-[15px] focus:border-blue focus:outline-none';
const date = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
const offres: Record<string, string> = {
  diagnostic: 'Diagnostic', formation_collective: 'Formation collective', accompagnement: 'Accompagnement', licence: 'Licence Académie',
  etude: 'Étude', conference: 'Conférence', diagnostic_territorial: 'Diagnostic territorial', programme_territorial: 'Programme territorial',
};
const statuts: Record<string, string> = { devis: 'Devis', signe: 'Signé', en_cours: 'En cours', livre: 'Livré', annule: 'Annulé', a_venir: 'À venir', fait: 'Fait' };

export default async function Organisation() {
  const { supabase, user } = await currentUser();
  if (!supabase || !user) redirect('/connexion/?suite=/compte/organisation/');

  const { data: memberships } = await supabase.from('organization_members').select('organization_id, role').eq('user_id', user.id);
  const orgIds = (memberships ?? []).map((m) => m.organization_id);
  const [orgs, members, profiles, enrollments, progress, invitations, codes, redemptions, engagements, steps] = await Promise.all([
    supabase.from('organizations').select('*').in('id', orgIds),
    supabase.from('organization_members').select('*').in('organization_id', orgIds),
    supabase.from('profiles').select('id, full_name, job_title'),
    supabase.from('enrollments').select('user_id, course_slug, completed_at, organization_id'),
    supabase.from('course_progress').select('user_id, course_slug, module_slug'),
    supabase.from('organization_invitations').select('id, organization_id, email, role, expires_at, accepted_at').is('accepted_at', null),
    supabase.from('access_codes').select('*').in('organization_id', orgIds),
    supabase.from('access_code_redemptions').select('code_id'),
    supabase.from('engagements').select('id, organization_id, offer, title, status, starts_on, ends_on').in('organization_id', orgIds),
    supabase.from('engagement_steps').select('*').order('position'),
  ]);
  const nameOf = (id: string) => profiles.data?.find((p) => p.id === id)?.full_name || 'Sans nom';
  const progressOf = (uid: string, slug: string) => {
    const total = getCourse(slug)?.modules.length ?? 0;
    const done = (progress.data ?? []).filter((p) => p.user_id === uid && p.course_slug === slug).length;
    return total ? `${done}/${total} modules` : `${done} modules`;
  };
  const available = formations.filter((f) => f.status === 'disponible');

  return (
    <>
      <PageHero aside={<Planche sujet="reseau" />} label="Mon compte" title="Mon organisation." lead="Invitez vos équipes, attribuez les formations et suivez leur progression." />
      <section className="wrap section-y space-y-16">
        <p><Link href="/compte/" className="text-[15px] text-muted hover:text-ink">← Mon compte</Link></p>

        {(orgs.data ?? []).map((org) => {
          const role = memberships?.find((m) => m.organization_id === org.id)?.role;
          const isAdmin = role === 'owner' || role === 'admin';
          const orgMembers = (members.data ?? []).filter((m) => m.organization_id === org.id);
          const used = (enrollments.data ?? []).filter((e) => e.organization_id === org.id).length;
          const orgEngagements = (engagements.data ?? []).filter((e) => e.organization_id === org.id);
          const orgCodes = (codes.data ?? []).filter((c) => c.organization_id === org.id);
          return (
            <div key={org.id} className="space-y-10">
              <div>
                <p className="label-mono">{isAdmin ? 'Responsable' : 'Membre'}</p>
                <h2 className="t-h2 mt-3">{org.name}</h2>
                {isAdmin && <p className="mt-2 text-ink-2">{used} place{used > 1 ? 's' : ''} attribuée{used > 1 ? 's' : ''} sur {org.seats}.</p>}
              </div>

              {orgEngagements.length > 0 && (
                <div>
                  <h3 className="t-h3">Missions</h3>
                  <ul className="mt-4 divide-y divide-line border-y border-line">
                    {orgEngagements.map((e) => (
                      <li key={e.id} className="py-4">
                        <p className="font-medium">{e.title} <span className="text-[13px] font-normal text-muted">· {offres[e.offer]} · {statuts[e.status]}</span></p>
                        <ol className="mt-2 space-y-1 text-[14px] text-ink-2">
                          {(steps.data ?? []).filter((s) => s.engagement_id === e.id).map((s) => (
                            <li key={s.id}>{s.title} <span className="text-muted">· {statuts[s.status]}{s.due_on ? ` · ${date(s.due_on)}` : ''}</span></li>
                          ))}
                        </ol>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {isAdmin && (
                <div>
                  <h3 className="t-h3">Équipe et progression</h3>
                  <ul className="mt-4 divide-y divide-line border-y border-line">
                    {orgMembers.map((m) => {
                      const theirs = (enrollments.data ?? []).filter((e) => e.user_id === m.user_id);
                      return (
                        <li key={m.user_id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                          <div>
                            <p className="font-medium">{nameOf(m.user_id)} {m.user_id === user.id && <span className="text-muted">(vous)</span>}</p>
                            <p className="text-[13px] text-muted">{m.role === 'owner' ? 'Propriétaire' : m.role === 'admin' ? 'Responsable' : 'Membre'}</p>
                            <ul className="mt-1 text-[14px] text-ink-2">
                              {theirs.map((e) => <li key={e.course_slug}>{getCourse(e.course_slug)?.title ?? e.course_slug} · {e.completed_at ? 'terminée' : progressOf(m.user_id, e.course_slug)}</li>)}
                            </ul>
                          </div>
                          {m.role !== 'owner' && m.user_id !== user.id && (
                            <form action={removeMember}>
                              <input type="hidden" name="org" value={org.id} /><input type="hidden" name="member" value={m.user_id} />
                              <button className="text-[13px] text-muted underline underline-offset-2 hover:text-ink">Retirer</button>
                            </form>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {(invitations.data ?? []).filter((i) => i.organization_id === org.id).length > 0 && (
                    <p className="mt-3 text-[14px] text-muted">
                      Invitations en attente : {(invitations.data ?? []).filter((i) => i.organization_id === org.id).map((i) => i.email).join(', ')}
                    </p>
                  )}

                  <div className="mt-8 grid gap-10 lg:grid-cols-2">
                    <ActionForm action={inviteMember} submit="Créer l’invitation">
                      <p className="font-medium">Inviter une personne</p>
                      <input type="hidden" name="org" value={org.id} />
                      <label className="block"><span className="text-sm font-medium">Adresse e-mail</span><input name="email" type="email" required className={input} /></label>
                      <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" name="role" value="admin" className="accent-[#2f6bff]" /> Responsable (peut inviter et attribuer)</label>
                    </ActionForm>
                    <ActionForm action={assignSeat} submit="Attribuer la place" done="Place attribuée.">
                      <p className="font-medium">Attribuer une formation</p>
                      <input type="hidden" name="org" value={org.id} />
                      <label className="block"><span className="text-sm font-medium">Personne</span>
                        <select name="member" className={input}>{orgMembers.map((m) => <option key={m.user_id} value={m.user_id}>{nameOf(m.user_id)}</option>)}</select>
                      </label>
                      <label className="block"><span className="text-sm font-medium">Formation</span>
                        <select name="course" className={input}>{available.map((f) => <option key={f.slug} value={f.slug}>{f.title}</option>)}</select>
                      </label>
                    </ActionForm>
                  </div>

                  {orgCodes.length > 0 && (
                    <div className="mt-10">
                      <h3 className="t-h3">Codes d’accès</h3>
                      <ul className="mt-4 divide-y divide-line border-y border-line text-[15px]">
                        {orgCodes.map((c) => {
                          const n = (redemptions.data ?? []).filter((r) => r.code_id === c.id).length;
                          return <li key={c.id} className="py-3"><code className="font-mono">{c.code}</code> · {c.label ?? (c.course_slug ? getCourse(c.course_slug)?.title : 'Toutes les formations')} · {n} utilisé{n > 1 ? 's' : ''} sur {c.max_uses}</li>;
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {!orgs.data?.length && (
          <div className="max-w-xl">
            <h2 className="t-h3">Créer l’espace de votre organisation</h2>
            <p className="mt-2 text-ink-2">Entreprise, collectivité ou autre structure : vous en serez le responsable et pourrez inviter vos équipes.</p>
            <div className="mt-6">
              <ActionForm action={createOrganization} submit="Créer l’espace" done="Espace créé.">
                <label className="block"><span className="text-sm font-medium">Nom</span><input name="name" required maxLength={160} className={input} /></label>
                <label className="block"><span className="text-sm font-medium">Type</span>
                  <select name="org_type" className={input} defaultValue="entreprise">
                    <option value="entreprise">Entreprise</option><option value="collectivite">Collectivité</option><option value="opco">OPCO</option>
                    <option value="branche">Fédération ou branche</option><option value="formation">Organisme de formation</option>
                    <option value="emploi">Acteur de l’emploi</option><option value="institution">Institution</option>
                    <option value="association">Association</option><option value="autre">Autre</option>
                  </select>
                </label>
                <label className="block"><span className="text-sm font-medium">SIRET <span className="font-normal text-muted">(facultatif)</span></span><input name="siret" inputMode="numeric" className={input} /></label>
              </ActionForm>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
