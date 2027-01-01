import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PageHero } from '@/components/ui';
import { ProfileForm } from '@/components/compte/ProfileForm';
import { CodeForm } from '@/components/compte/CodeForm';
import { currentUser } from '@/lib/supabase/server';
import { getFormation } from '@/lib/catalogue';
import { getCourse } from '@/lib/courses';
import { deleteDiagnostic, signOut } from './actions';

// Rendu à chaque requête : dépend de la session et des variables du Worker.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Mon compte', robots: { index: false } };

const date = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function Compte() {
  const { supabase, user } = await currentUser();
  if (!supabase || !user) redirect('/connexion/?suite=/compte/');

  const [profile, enrollments, diagnostics, progress, certificates, orgs] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('enrollments').select('course_slug, source, completed_at, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
    supabase.from('diagnostic_results').select('id, metier_slug, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10),
    supabase.from('course_progress').select('course_slug, module_slug').eq('user_id', user.id),
    supabase.from('certificates').select('code, course_slug').eq('user_id', user.id),
    supabase.from('organization_members').select('organization_id').eq('user_id', user.id),
  ]);
  const doneIn = (slug: string) => new Set((progress.data ?? []).filter((p) => p.course_slug === slug).map((p) => p.module_slug));

  return (
    <>
      <PageHero aside={<Planche sujet="reseau" />} label="Mon compte" title="Bonjour." lead={user.email ? `Connecté avec ${user.email}.` : 'Vous êtes connecté.'} />
      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="space-y-12">
            <div>
              <h2 className="t-h3">Mes formations</h2>
              {enrollments.data?.length ? (
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {enrollments.data.map((e) => {
                    const f = getFormation(e.course_slug);
                    const parcours = getCourse(e.course_slug);
                    const done = doneIn(e.course_slug);
                    const total = parcours?.modules.length ?? 0;
                    const count = parcours ? parcours.modules.filter((m) => done.has(m.slug)).length : done.size;
                    const next = parcours?.modules.find((m) => !done.has(m.slug));
                    const href = parcours ? (next ? `/academie/${parcours.slug}/${next.slug}/` : `/academie/${parcours.slug}/attestation/`) : f?.href;
                    const finished = e.completed_at || (total > 0 && count === total);
                    return (
                      <li key={e.course_slug} className="py-5">
                        <div className="flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <p className="font-medium">{f?.title ?? parcours?.title ?? e.course_slug}</p>
                            <p className="text-[13px] text-muted">
                              {finished ? (e.completed_at ? `Terminée le ${date(e.completed_at)}` : 'Terminée') : `Commencée le ${date(e.created_at)}`}
                              {total > 0 && ` · ${count} module${count > 1 ? 's' : ''} validé${count > 1 ? 's' : ''} sur ${total}`}
                            </p>
                          </div>
                          {href && <Link href={href} className="btn-secondary shrink-0">{finished ? 'Attestation' : 'Reprendre'}</Link>}
                        </div>
                        {certificates.data?.find((c) => c.course_slug === e.course_slug) && (
                          <p className="mt-2 text-[13px] text-muted">
                            Attestation vérifiable : <Link className="underline underline-offset-2" href={`/attestation/${certificates.data.find((c) => c.course_slug === e.course_slug)!.code}/`}>{certificates.data.find((c) => c.course_slug === e.course_slug)!.code}</Link>
                          </p>
                        )}
                        {total > 0 && (
                          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-steel-100" role="progressbar" aria-label="Progression" aria-valuemin={0} aria-valuemax={total} aria-valuenow={count}>
                            <div className="h-full rounded-full bg-spectre" style={{ width: `${Math.round((count / total) * 100)}%` }} />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-4 text-ink-2">Aucune formation pour l’instant. <Link href="/academie/" className="underline underline-offset-2">Voir le catalogue de l’Académie</Link></p>
              )}
            </div>
            <div>
              <h2 className="t-h3">Mes diagnostics</h2>
              {diagnostics.data?.length ? (
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {diagnostics.data.map((d) => (
                    <li key={d.id} className="flex items-center justify-between gap-4 py-4">
                      <p className="font-medium">Diagnostic du {date(d.created_at)}</p>
                      <form action={deleteDiagnostic}>
                        <input type="hidden" name="id" value={d.id} />
                        <button className="text-[13px] text-muted underline underline-offset-2 hover:text-ink">Supprimer</button>
                      </form>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-ink-2">Aucun diagnostic enregistré. <Link href="/carriere/diagnostic/" className="underline underline-offset-2">Faire mon diagnostic</Link></p>
              )}
            </div>
            <div>
              <h2 className="t-h3">Mes informations</h2>
              <div className="mt-5">
                {profile.data ? <ProfileForm profile={profile.data} /> : <p className="text-ink-2">Profil introuvable. Déconnectez-vous puis reconnectez-vous.</p>}
              </div>
            </div>
          </div>
          <aside className="space-y-5 text-sm">
            <div className="card">
              <h2 className="font-sans text-base font-semibold">Mon organisation</h2>
              <p className="mt-2 text-ink-2">{orgs.data?.length ? 'Équipe, formations attribuées et missions en cours.' : 'Entreprise ou collectivité : créez votre espace pour former vos équipes.'}</p>
              <Link href="/compte/organisation/" className="btn-secondary mt-4 w-full">{orgs.data?.length ? 'Ouvrir' : 'Créer l’espace'}</Link>
            </div>
            <div className="card">
              <h2 className="font-sans text-base font-semibold">Un code d’accès ?</h2>
              <p className="mt-2 mb-4 text-ink-2">Fourni par votre employeur ou votre collectivité.</p>
              <CodeForm />
            </div>
            <form action={signOut} className="card">
              <h2 className="font-sans text-base font-semibold">Session</h2>
              <p className="mt-2 text-ink-2">Sur un ordinateur partagé, pensez à vous déconnecter.</p>
              <button type="submit" className="btn-secondary mt-4 w-full">Se déconnecter</button>
              <Link href="/compte/mot-de-passe/" className="mt-3 block text-center text-sm text-ink-2 underline underline-offset-2 hover:text-ink">Changer de mot de passe</Link>
            </form>
          </aside>
        </div>
      </section>
    </>
  );
}
