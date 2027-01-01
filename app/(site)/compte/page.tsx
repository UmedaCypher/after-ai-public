import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AccountHeader } from '@/components/compte/AccountHeader';
import { ProfileForm } from '@/components/compte/ProfileForm';
import { CodeForm } from '@/components/compte/CodeForm';
import { Segments } from '@/components/compte/Segments';
import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { formations, getFormation } from '@/lib/catalogue';
import { getCourse } from '@/lib/courses';
import { deleteDiagnostic } from './actions';

// Rendu à chaque requête : dépend de la session et des variables du Worker.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Mon compte', robots: { index: false } };

const date = (iso: string) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

/** Formations proposées quand le compte n'en a encore aucune : la gratuite d'abord, puis des premiers modules libres. */
function suggestions() {
  return formations
    .filter((f) => f.status === 'disponible' && getCourse(f.course ?? f.slug))
    .sort((a, b) => Number(b.price === 'Gratuit') - Number(a.price === 'Gratuit') || a.vague - b.vague)
    .slice(0, 3)
    .map((f) => {
      const c = getCourse(f.course ?? f.slug)!;
      const free = f.price === 'Gratuit';
      return { title: f.title, summary: f.summary, duration: f.duration, modules: c.modules.length, free, offer: free ? 'Gratuit' : '1er module offert', href: `/academie/${c.slug}/${c.modules[0].slug}/` };
    });
}

export default async function Compte({ searchParams }: { searchParams: Promise<{ 'mot-de-passe'?: string }> }) {
  const { supabase, user } = await currentUser();
  if (!supabase || !user) redirect('/connexion/?suite=/compte/');
  const notice = (await searchParams)['mot-de-passe'] === 'ok';

  // Demandes d'accès : table fermée aux visiteurs (RLS), lue côté serveur pour la seule adresse vérifiée du compte.
  const admin = user.email ? createAdminClient() : null;
  const [profile, enrollments, diagnostics, progress, certificates, orgs, requests] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('enrollments').select('course_slug, source, completed_at, created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
    supabase.from('diagnostic_results').select('id, metier_slug, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5),
    supabase.from('course_progress').select('course_slug, module_slug').eq('user_id', user.id),
    supabase.from('certificates').select('code, course_slug').eq('user_id', user.id),
    supabase.from('organization_members').select('organization_id').eq('user_id', user.id),
    admin ? admin.from('access_requests').select('reference, course_title, status, created_at').eq('email', user.email!.toLowerCase()).eq('status', 'demande').order('created_at', { ascending: false }).limit(5) : Promise.resolve({ data: [] as { reference: string; course_title: string; status: string; created_at: string }[] }),
  ]);

  const courses = (enrollments.data ?? []).map((e) => {
    const f = getFormation(e.course_slug);
    const parcours = getCourse(e.course_slug);
    const done = new Set((progress.data ?? []).filter((p) => p.course_slug === e.course_slug).map((p) => p.module_slug));
    const total = parcours?.modules.length ?? 0;
    const count = e.completed_at && total ? total : parcours ? parcours.modules.filter((m) => done.has(m.slug)).length : done.size;
    const next = parcours?.modules.find((m) => !done.has(m.slug));
    const finished = Boolean(e.completed_at) || (total > 0 && count === total);
    const href = parcours ? (next ? `/academie/${parcours.slug}/${next.slug}/` : `/academie/${parcours.slug}/attestation/`) : f?.href;
    const cert = certificates.data?.find((c) => c.course_slug === e.course_slug)?.code;
    return { ...e, title: f?.title ?? parcours?.title ?? e.course_slug, total, count, next, finished, href, cert };
  });
  const current = courses.find((c) => !c.finished && c.next);
  const [first, ...others] = courses.length ? [] : suggestions();
  const pending = requests.data ?? [];
  const firstName = profile.data?.full_name?.trim().split(/\s+/)[0];
  const hasOrg = Boolean(orgs.data?.length);

  return (
    <>
      <AccountHeader title={firstName ? `Bonjour ${firstName}` : 'Tableau de bord'} email={user.email} active="/compte/" />
      <section className="wrap py-10 sm:py-12">
        {notice && <p role="status" className="mb-6 rounded-md border border-line bg-[#f4f8ff] px-4 py-3 text-[14px]">Votre mot de passe est enregistré.</p>}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <div className="min-w-0 space-y-12">
            {/* Une seule action principale : reprendre, ou commencer. */}
            {current ? (
              <div className="card !p-6 sm:!p-8">
                <h2 className="font-sans text-xl font-semibold tracking-tight sm:text-2xl">{current.title}</h2>
                <div className="mt-6"><Segments total={current.total} done={current.count} label={`Progression : ${current.title}`} /></div>
                <div className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[14px] text-ink-2">
                  <span>Prochain module : <span className="text-ink">{current.next!.title}</span></span>
                  <span className="tabular-nums text-muted">{current.count}/{current.total} modules</span>
                </div>
                <Link href={current.href!} className="btn-primary mt-6">Continuer</Link>
              </div>
            ) : !courses.length && first ? (
              <div className="card !p-6 sm:!p-8">
                <h2 className="font-sans text-xl font-semibold tracking-tight sm:text-2xl">{first.title}</h2>
                <p className="measure mt-2 text-[15px] leading-relaxed text-ink-2">{first.summary}</p>
                <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-muted">
                  <div><dt className="sr-only">Durée</dt><dd>{first.duration}</dd></div>
                  <div><dt className="sr-only">Modules</dt><dd>{first.modules} modules</dd></div>
                  <div><dt className="sr-only">Prix</dt><dd>{first.offer}</dd></div>
                </dl>
                <div className="mt-4"><Segments total={first.modules} done={0} label={`Progression : ${first.title}`} /></div>
                <Link href={first.href} className="btn-primary mt-6">Commencer</Link>
              </div>
            ) : null}

            <section aria-labelledby="formations">
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <h2 id="formations" className="font-sans text-base font-semibold">{courses.length ? 'Mes formations' : 'À essayer ensuite'}</h2>
                <Link href="/academie/" className="text-[14px] text-ink-2 underline underline-offset-2 hover:text-ink">Catalogue</Link>
              </div>
              {courses.length ? (
                <ul className="divide-y divide-line">
                  {courses.map((c) => (
                    <li key={c.course_slug} className="relative grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8">
                      <div className="min-w-0">
                        <p className="font-medium">{c.href ? <Link href={c.href} className="after:absolute after:inset-0 hover:text-blue">{c.title}</Link> : c.title}</p>
                        <p className="mt-0.5 flex flex-wrap gap-x-4 text-[13px] text-muted">
                          <span>{c.finished ? (c.completed_at ? `Terminée le ${date(c.completed_at)}` : 'Terminée') : `Commencée le ${date(c.created_at)}`}</span>
                          {c.cert && <Link className="relative z-10 underline underline-offset-2 hover:text-ink" href={`/attestation/${c.cert}/`}>Attestation {c.cert}</Link>}
                        </p>
                        {c.total > 0 && (
                          <div className="mt-3 flex items-center gap-3">
                            <div className="min-w-0 flex-1"><Segments total={c.total} done={c.count} label={`Progression : ${c.title}`} /></div>
                            <span className="shrink-0 text-[13px] tabular-nums text-muted">{c.count}/{c.total}</span>
                          </div>
                        )}
                      </div>
                      {c.href && <span aria-hidden="true" className="btn-secondary pointer-events-none justify-self-start">{c.finished ? 'Attestation' : 'Reprendre'}</span>}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="divide-y divide-line">
                  {others.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="group flex items-center justify-between gap-6 py-4">
                        <span className="min-w-0">
                          <span className="block font-medium group-hover:text-blue">{s.title}</span>
                          <span className="mt-0.5 flex flex-wrap gap-x-4 text-[13px] text-muted">{[s.duration, `${s.modules} modules`, s.offer].filter(Boolean).map((t) => <span key={t}>{t}</span>)}</span>
                        </span>
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-muted group-hover:text-blue"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section aria-labelledby="diagnostics">
              <h2 id="diagnostics" className="border-b border-line pb-3 font-sans text-base font-semibold">Mes diagnostics</h2>
              {diagnostics.data?.length ? (
                <ul className="divide-y divide-line">
                  {diagnostics.data.map((d) => (
                    <li key={d.id} className="flex items-center justify-between gap-4 py-3">
                      <p className="text-[15px]">Diagnostic du {date(d.created_at)}</p>
                      <form action={deleteDiagnostic}>
                        <input type="hidden" name="id" value={d.id} />
                        <button className="text-[13px] text-muted underline underline-offset-2 hover:text-ink">Supprimer</button>
                      </form>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pt-4 text-[15px] text-ink-2">Aucun diagnostic enregistré. <Link href="/carriere/diagnostic/" className="underline underline-offset-2">Évaluer mon métier</Link></p>
              )}
            </section>

            <details className="group border-t border-line pt-4" open={!profile.data?.full_name}>
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 font-sans text-base font-semibold">
                Mes informations
                <span className="text-[14px] font-normal text-ink-2 underline underline-offset-2 group-open:hidden">Modifier</span>
              </summary>
              <div className="mt-5 max-w-xl">
                {profile.data ? <ProfileForm profile={profile.data} /> : <p className="text-ink-2">Profil introuvable. Déconnectez-vous puis reconnectez-vous.</p>}
              </div>
            </details>
          </div>

          <aside className="space-y-10 text-[14px]">
            {(progress.data?.length || certificates.data?.length) ? (
            <section aria-labelledby="chiffres">
              <h2 id="chiffres" className="font-sans text-base font-semibold">Vue d’ensemble</h2>
              <dl className="mt-3 divide-y divide-line border-y border-line">
                {[
                  ['Modules validés', progress.data?.length ?? 0],
                  ['Attestations', certificates.data?.length ?? 0],
                ].map(([k, n]) => (
                  <div key={k} className="flex items-baseline justify-between py-2.5">
                    <dt className="text-ink-2">{k}</dt>
                    <dd className="text-[15px] font-medium tabular-nums text-ink">{n}</dd>
                  </div>
                ))}
              </dl>
            </section>
            ) : null}

            {pending.length > 0 && (
              <section aria-labelledby="demandes">
                <h2 id="demandes" className="font-sans text-base font-semibold">Demandes d’accès</h2>
                <ul className="mt-3 space-y-3">
                  {pending.map((r) => (
                    <li key={r.reference}>
                      <p className="font-medium">{r.course_title}</p>
                      <p className="flex flex-wrap gap-x-4 text-[13px] text-muted"><span className="font-mono">{r.reference}</span><span>{date(r.created_at)}</span></p>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13px] text-ink-2">En attente du virement. La formation s’ouvre ensuite sur ce compte et vous recevez votre lien par e-mail.</p>
              </section>
            )}

            <section aria-labelledby="orga">
              <h2 id="orga" className="font-sans text-base font-semibold">Organisation</h2>
              <p className="mt-3 text-ink-2">{hasOrg ? 'Équipe, formations attribuées et missions en cours.' : 'Un espace pour former les équipes d’une entreprise ou d’une collectivité et suivre leur progression.'}</p>
              <Link href="/compte/organisation/" className="mt-3 inline-block font-medium underline underline-offset-2 hover:text-blue">{hasOrg ? 'Ouvrir l’espace' : 'Créer l’espace'}</Link>
            </section>

            <section aria-labelledby="code">
              <h2 id="code" className="font-sans text-base font-semibold">Code d’accès</h2>
              <p className="mt-3 mb-3 text-ink-2">Fourni par votre employeur ou votre collectivité.</p>
              <CodeForm />
            </section>
          </aside>
        </div>
      </section>
    </>
  );
}
