import { inscrit, mode, tarif } from '@/lib/paiement/acces';
import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { breadcrumb, ldJson, orgId, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courses, getCourse, totalMinutes } from '@/lib/courses';
import { Glow } from '@/components/Glow';
import { ModuleNav } from '@/components/course/ModuleNav';
import { StartButton } from '@/components/course/StartButton';

export const dynamicParams = false;
export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

type Props = { params: Promise<{ course: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).course);
  if (!c) return {};
  const meta = pageMeta({ title: `${c.title} · ${c.free ? 'Formation gratuite' : 'Formation'}`, description: c.summary, path: `/academie/${c.slug}/` });
  return c.draft ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function CoursePage({ params, searchParams }: Props & { searchParams: Promise<{ paiement?: string }> }) {
  const c = getCourse((await params).course);
  if (!c) notFound();
  const access = c.free || await inscrit(c.slug);
  const amount = c.free ? null : await tarif(c);
  const retour = c.free ? undefined : (await searchParams).paiement;
  const mins = totalMinutes(c);
  const upcoming = c.upcoming ?? [];
  const exercises = c.modules.reduce((s, m) => s + m.blocks.filter((b) => ['sort', 'spot', 'rewrite', 'scenario', 'checklist'].includes(b.t)).length, 0);
  const navItems = c.modules.map(({ slug, title, minutes }) => ({ slug, title, minutes }));
  const ld = ldJson({ '@graph': [
    {
      '@type': 'Course', '@id': `${site.url}/academie/${c.slug}/#formation`, url: `${site.url}/academie/${c.slug}/`,
      name: c.title, description: c.summary, inLanguage: 'fr-FR', isAccessibleForFree: c.free,
      provider: { '@type': 'Organization', '@id': orgId, name: site.name, sameAs: `${site.url}/` },
      educationalLevel: c.level, teaches: c.outcomes, timeRequired: `PT${mins}M`, audience: { '@type': 'Audience', audienceType: c.audience },
      hasPart: c.modules.map((m) => ({ '@type': 'LearningResource', name: m.title, description: m.summary, url: `${site.url}/academie/${c.slug}/${m.slug}/`, timeRequired: `PT${m.minutes}M` })),
      offers: !c.free && !amount ? undefined : { '@type': 'Offer', category: c.free ? 'Free' : 'Paid', price: (amount ?? 0) / 100, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${mins}M`, inLanguage: 'fr-FR' },
    },
    breadcrumb([['Académie', '/academie/'], [c.title, `/academie/${c.slug}/`]]),
  ] });

  return (
    <>
      {!c.draft && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />}
      {c.draft && amount && (
        <p className="border-b border-line bg-blue-soft py-3 text-center text-[14px] text-blue-deep">
          Formation accessible par lien direct, hors catalogue.
        </p>
      )}
      <section className="relative overflow-hidden border-b border-line">
        <Glow />
        <div className="wrap enter relative pb-20 pt-16 sm:pb-24 sm:pt-20 grid pl-split">
          <div>
          <Link href="/academie/#formations" className="text-[15px] text-muted transition-colors hover:text-ink">← Académie de l’Institut 1801</Link>
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="chip">{c.level}</span>
            <span className="chip">{c.duration}</span>
            {c.free && <span className="inline-flex h-7 items-center rounded-full bg-blue px-3 text-[13px] font-medium text-white">Gratuit</span>}
          </div>
          <h1 className="t-h1 mt-6 max-w-4xl">{c.title}</h1>
          <p className="t-lead measure mt-7 text-ink-2">{c.summary}</p>
          <div id="inscription" className="scroll-mt-24 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            {access ? <>
              <StartButton course={c.slug} modules={c.modules.map((m) => m.slug)} />
              {c.free && <span className="label">Sans inscription · progression enregistrée sur cet appareil</span>}
            </> : retour === 'retour' ? (
              <div role="status">
                <p>Vérification du paiement en cours. Aucun autre paiement n’est nécessaire.</p>
                <a className="btn-secondary mt-4" href="?paiement=retour">Vérifier mon accès</a>
              </div>
            ) : amount ? (
              <form action="/api/stripe/checkout/" method="post">
                <input type="hidden" name="cours" value={c.slug} />
                <input type="hidden" name="tarif" value={amount} />
                {retour === 'erreur' && <p role="alert" className="mb-3">Paiement indisponible. Vérifiez le tarif et réessayez.</p>}
                {retour === 'annule' && <p className="mb-3">Paiement annulé.</p>}
                <button className="btn-primary" type="submit">
                  {mode() === 'test' ? 'Tester le paiement' : 'Acheter la formation'} · {(amount / 100).toLocaleString('fr-FR')} € TTC
                </button>
                <p className="mt-3 text-sm">{mode() === 'test' ? 'Mode test Stripe · Aucun débit réel' : 'Paiement unique par carte via Stripe · Compte requis'}</p>
              </form>
            ) : <p>Cette formation n’est pas encore ouverte à la vente.</p>}
          </div>
          </div>
          <Planche sujet="livre" />
        </div>
      </section>

      <section className="wrap section-y pl-course">
        <div className="grid gap-16 lg:grid-cols-[1fr_360px]">
          <div>
            <dl className="grid grid-cols-3 border-y border-line">
              {[[`${c.modules.length + upcoming.length}`, 'modules'], [`${mins + upcoming.reduce((s, u) => s + u.minutes, 0)} min`, 'de contenu'], [exercises ? `${exercises}` : `${c.modules.length}`, exercises ? 'exercices pratiques' : 'quiz']].map(([v, l]) => (
                <div key={l} className="border-r border-line py-6 pr-4 last:border-r-0 [&:not(:first-child)]:pl-6">
                  <dt className="sr-only">{l}</dt>
                  <dd><span className="block text-3xl font-semibold tracking-tight">{v}</span><span className="label">{l}</span></dd>
                </div>
              ))}
            </dl>

            <h2 className="t-h2 mt-20">Ce que vous saurez faire</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {c.outcomes.map((o) => (
                <li key={o} className="flex gap-3 rounded-2xl border border-line bg-white p-5 text-base text-ink-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" className="mt-1 shrink-0 text-blue" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {o}
                </li>
              ))}
            </ul>

            <h2 className="t-h2 mt-20">Programme</h2>
            <ol className="mt-8 border-t border-line">
              {c.modules.map((m, i) => (
                <li key={m.slug} className="border-b border-line">
                  <Link href={access ? `/academie/${c.slug}/${m.slug}/` : '#inscription'} className="group grid gap-2 py-7 sm:grid-cols-[56px_1fr_auto] sm:items-baseline">
                    <span className="font-mono text-[13px] text-blue">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="block text-xl font-semibold tracking-tight transition-colors group-hover:text-blue-deep">{m.title}</span>
                      <span className="mt-2 block text-base text-ink-2">{m.summary}</span>
                    </span>
                    <span className="label">{m.code ? `${m.code} · ` : ''}{m.minutes} min</span>
                  </Link>
                </li>
              ))}
              {upcoming.map((u, i) => (
                <li key={u.code} className="grid gap-2 border-b border-line py-7 opacity-60 sm:grid-cols-[56px_1fr_auto] sm:items-baseline">
                  <span className="font-mono text-[13px] text-muted">{String(c.modules.length + i + 1).padStart(2, '0')}</span>
                  <span className="block text-xl font-semibold tracking-tight text-ink-2">{u.title}</span>
                  <span className="label">En préparation · {u.minutes} min</span>
                </li>
              ))}
            </ol>

            <h2 className="t-h2 mt-20">Pour qui ?</h2>
            <p className="t-lead measure mt-6 text-ink-2">{c.audience} Aucun prérequis technique. À la fin, vous obtenez une attestation de réussite, à télécharger en PDF ou en image et vérifiable en ligne.</p>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-line bg-white p-6">
              {access ? <ModuleNav course={c.slug} modules={navItems} upcoming={upcoming} /> : <p>Les modules et l’attestation sont réservés aux personnes inscrites.</p>}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
