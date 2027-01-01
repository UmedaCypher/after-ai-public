import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AccountHeader } from '@/components/compte/AccountHeader';
import { ProfileForm } from '@/components/compte/ProfileForm';
import { CodeForm } from '@/components/compte/CodeForm';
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
      return { title: f.title, meta: [f.duration, f.price === 'Gratuit' ? 'Gratuit' : '1er module offert'].filter(Boolean).join(' · '), href: `/academie/${c.slug}/${c.modules[0].slug}/` };
    });
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="card !p-5">
      <p className="text-[28px] font-semibold leading-none tracking-tight tabular-nums">{value}</p>
      <p className="mt-2 text-[13px] text-ink-2">{label}</p>
    </div>
  );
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
    const count = parcours ? parcours.modules.filter((m) => done.has(m.slug)).length : done.size;
    const next = parcours?.modules.find((m) => !done.has(m.slug));
    const finished = Boolean(e.completed_at) || (total > 0 && count === total);
    const href = parcours ? (next ? `/academie/${parcours.slug}/${next.slug}/` : `/academie/${parcours.slug}/attestation/`) : f?.href;
    const cert = certificates.data?.find((c) => c.course_slug === e.course_slug)?.code;
    return { ...e, title: f?.title ?? parcours?.title ?? e.course_slug, total, count, next, finished, href, cert };
  });
  const current = courses.find((c) => !c.finished && c.next);
  const pending = requests.data ?? [];
  const firstName = profile.data?.full_name?.trim().split(/\s+/)[0];
  const hasOrg = Boolean(orgs.data?.length);

  return (
    <>
      <AccountHeader title={firstName ? `Bonjour ${firstName}` : 'Tableau de bord'} email={user.email} active="/compte/" />
      <section className="wrap py-8 sm:py-10">
        {notice && <p role="status" className="mb-6 rounded-md border border-line bg-[#f4f8ff] px-4 py-3 text-[14px]">Votre mot de passe est enregistré.</p>}

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat value={courses.filter((c) => !c.finished).length} label="Formations en cours" />
          <Stat value={progress.data?.length ?? 0} label="Modules validés" />
          <Stat value={certificates.data?.length ?? 0} label="Attestations" />
          <Stat value={pending.length} label="Demandes d’accès en attente" />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-8">
            {current && (
              <div className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="label-mono">Reprendre</p>
                  <p className="mt-2 font-medium">{current.title}</p>
                  <p className="text-[14px] text-ink-2">Prochain module : {current.next!.title}</p>
                </div>
                <Link href={current.href!} className="btn-primary shrink-0">Continuer</Link>
              </div>
            )}

            <div>
              <h2 className="font-sans text-lg font-semibold">Mes formations</h2>
              {courses.length ? (
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {courses.map((c) => (
                    <li key={c.course_slug} className="py-4">
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="font-medium">{c.title}</p>
                          <p className="text-[13px] text-muted">
                            {c.finished ? (c.completed_at ? `Terminée le ${date(c.completed_at)}` : 'Terminée') : `Commencée le ${date(c.created_at)}`}
                            {c.total > 0 && ` · ${c.count}/${c.total} modules`}
                            {c.cert && <> · Attestation <Link className="underline underline-offset-2" href={`/attestation/${c.cert}/`}>{c.cert}</Link></>}
                          </p>
                        </div>
                        {c.href && <Link href={c.href} className="btn-secondary shrink-0">{c.finished ? 'Attestation' : 'Reprendre'}</Link>}
                      </div>
                      {c.total > 0 && (
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-steel-100" role="progressbar" aria-label="Progression" aria-valuemin={0} aria-valuemax={c.total} aria-valuenow={c.count}>
                          <div className="h-full rounded-full bg-spectre" style={{ width: `${Math.round((c.count / c.total) * 100)}%` }} />
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-3">
                  <p className="text-[15px] text-ink-2">Aucune formation pour l’instant. Pour commencer, le premier module de chaque formation est libre :</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                    {suggestions().map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="card block h-full !p-5 transition-colors hover:border-blue">
                          <p className="font-medium leading-snug">{s.title}</p>
                          <p className="mt-2 text-[13px] text-muted">{s.meta}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[14px]"><Link href="/academie/" className="underline underline-offset-2">Tout le catalogue de l’Académie</Link></p>
                </div>
              )}
            </div>

            <div>
              <h2 className="font-sans text-lg font-semibold">Mes diagnostics</h2>
              {diagnostics.data?.length ? (
                <ul className="mt-3 divide-y divide-line border-y border-line">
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
                <p className="mt-3 text-[15px] text-ink-2">Aucun diagnostic enregistré. <Link href="/carriere/diagnostic/" className="underline underline-offset-2">Évaluer mon métier</Link></p>
              )}
            </div>

            <details className="card group" open={!profile.data?.full_name}>
              <summary className="flex cursor-pointer list-none items-center justify-between font-sans text-lg font-semibold">
                Mes informations
                <span className="text-[13px] font-normal text-ink-2 underline underline-offset-2 group-open:hidden">Modifier</span>
              </summary>
              <div className="mt-5">
                {profile.data ? <ProfileForm profile={profile.data} /> : <p className="text-ink-2">Profil introuvable. Déconnectez-vous puis reconnectez-vous.</p>}
              </div>
            </details>
          </div>

          <aside className="space-y-4 text-sm">
            {pending.length > 0 && (
              <div className="card">
                <h2 className="font-sans text-base font-semibold">Demandes d’accès</h2>
                <ul className="mt-3 space-y-3">
                  {pending.map((r) => (
                    <li key={r.reference}>
                      <p className="font-medium">{r.course_title}</p>
                      <p className="text-[13px] text-muted">Réf. {r.reference} · {date(r.created_at)}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[13px] text-ink-2">Dès réception du virement, la formation s’ouvre sur ce compte et vous recevez votre lien par e-mail.</p>
              </div>
            )}
            <div className="card">
              <h2 className="font-sans text-base font-semibold">Mon organisation</h2>
              <p className="mt-2 text-ink-2">{hasOrg ? 'Équipe, formations attribuées et missions en cours.' : 'Entreprise ou collectivité : créez votre espace pour former vos équipes.'}</p>
              <Link href="/compte/organisation/" className="btn-secondary mt-4 w-full">{hasOrg ? 'Ouvrir' : 'Créer l’espace'}</Link>
            </div>
            <div className="card">
              <h2 className="font-sans text-base font-semibold">Un code d’accès ?</h2>
              <p className="mt-2 mb-4 text-ink-2">Fourni par votre employeur ou votre collectivité.</p>
              <CodeForm />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
