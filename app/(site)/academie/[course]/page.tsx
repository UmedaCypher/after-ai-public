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
import { AccessNotice, AccessRequest } from '@/components/academie/AccessRequest';
import { formations } from '@/lib/catalogue';
import { coursePath } from '@/lib/academie/canonique';

export const dynamicParams = false;
export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

type Props = { params: Promise<{ course: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).course);
  if (!c) return {};
  const meta = pageMeta({ title: `${c.title} · ${c.free ? 'Formation gratuite' : 'Formation'}`, description: c.summary, path: coursePath(c) });
  return c.draft ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function CoursePage({ params }: Props) {
  const c = getCourse((await params).course);
  if (!c) notFound();
  const mins = totalMinutes(c);
  const upcoming = c.upcoming ?? [];
  const price = formations.find((f) => (f.course ?? f.slug) === c.slug)?.price ?? '';
  const exercises = c.modules.reduce((s, m) => s + m.blocks.filter((b) => ['sort', 'spot', 'rewrite', 'scenario', 'checklist'].includes(b.t)).length, 0);
  const navItems = c.modules.map(({ slug, title, minutes }) => ({ slug, title, minutes }));
  const ld = ldJson({ '@graph': [
    {
      '@type': 'Course', '@id': `${site.url}/academie/${c.slug}/#formation`, url: `${site.url}/academie/${c.slug}/`,
      name: c.title, description: c.summary, inLanguage: 'fr-FR', isAccessibleForFree: c.free,
      provider: { '@type': 'Organization', '@id': orgId, name: site.name, sameAs: `${site.url}/` },
      educationalLevel: c.level, teaches: c.outcomes, timeRequired: `PT${mins}M`, audience: { '@type': 'Audience', audienceType: c.audience },
      hasPart: c.modules.map((m) => ({ '@type': 'LearningResource', name: m.title, description: m.summary, url: `${site.url}/academie/${c.slug}/${m.slug}/`, timeRequired: `PT${m.minutes}M` })),
      offers: { '@type': 'Offer', category: c.free ? 'Free' : 'Paid', price: 0, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${mins}M`, inLanguage: 'fr-FR' },
    },
    breadcrumb([['Académie', '/academie/'], [c.title, `/academie/${c.slug}/`]]),
  ] });

  return (
    <>
      {/* Données structurées sur la page de référence seulement : la fiche porte celles des formations payantes. */}
      {!c.draft && coursePath(c) === `/academie/${c.slug}/` && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />}
      {!c.free && <AccessNotice />}
      {c.draft && (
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
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <StartButton course={c.slug} modules={c.modules.map((m) => m.slug)} />
            <span className="label">{c.free ? 'Sans inscription · progression enregistrée sur cet appareil' : `${price} · premier module en accès libre`}</span>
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
                  <Link href={`/academie/${c.slug}/${m.slug}/`} className="group grid gap-2 py-7 sm:grid-cols-[56px_1fr_auto] sm:items-baseline">
                    <span className="font-mono text-[13px] text-blue">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="block text-xl font-semibold tracking-tight transition-colors group-hover:text-blue-deep">{m.title}</span>
                      <span className="mt-2 block text-base text-ink-2">{m.summary}</span>
                    </span>
                    <span className="label">{!c.free && i === 0 ? 'Accès libre · ' : ''}{m.code ? `${m.code} · ` : ''}{m.minutes} min</span>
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
            {!c.free && (
              <div id="acces" className="mb-6 scroll-mt-28 rounded-3xl border border-line bg-white p-6">
                <AccessRequest course={c.slug} title={c.title} price={price} firstModule={c.modules[0].slug} />
              </div>
            )}
            <div className="rounded-3xl border border-line bg-white p-6">
              <ModuleNav course={c.slug} modules={navItems} upcoming={upcoming} />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
