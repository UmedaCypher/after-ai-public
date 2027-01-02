import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { site } from '@/lib/site';
import { breadcrumb, ldJson, orgId, pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formations, getFamille, getFormation, sourceEtude } from '@/lib/catalogue';
import { contenus } from '@/lib/catalogue-contenu';
import { getCourse, totalMinutes } from '@/lib/courses';
import { AccessRequest } from '@/components/academie/AccessRequest';
import { Glow } from '@/components/Glow';
import { FormationList, FormationStatus } from '@/components/catalogue';
import { NewsletterForm } from '@/components/NewsletterForm';

export const dynamicParams = false;
export function generateStaticParams() {
  return formations.filter((f) => !f.href).map((f) => ({ slug: f.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = getFormation((await params).slug);
  const c = f && contenus[f.slug];
  return f ? pageMeta({ title: c?.seoTitle ?? f.title, description: c?.seoDescription ?? f.summary, path: `/academie/formations/${f.slug}/` }) : {};
}

export default async function FormationPage({ params }: Props) {
  const f = getFormation((await params).slug);
  if (!f || f.href) notFound();
  const famille = getFamille(f.famille);
  const course = f.status === 'disponible' ? getCourse(f.course ?? f.slug) : undefined;
  const [reponse, ...questions] = contenus[f.slug]?.questions ?? [];
  const cas = (contenus[f.slug]?.cas ?? []).flatMap((slug) => {
    const m = course?.modules.find((x) => x.slug === slug);
    const s = m?.blocks.find((b) => b.t === 'situation');
    return m && s?.t === 'situation' ? [{ slug, module: m.title, who: s.who, text: s.text }] : [];
  });
  const prix = Number(f.price.match(/^(\d+) €/)?.[1]);
  const voisines = formations.filter((x) => x.famille === f.famille && x.slug !== f.slug).slice(0, 3);
  const facts: [string, string][] = [['Durée', f.duration], ['Niveau', f.level], ['Format', 'En ligne, à votre rythme'], ['Prix', f.price]];
  const url = `${site.url}/academie/formations/${f.slug}/`;
  const ld = ldJson({ '@graph': [
    {
      '@type': 'Course', '@id': `${url}#formation`, url, name: f.title, description: f.summary, inLanguage: 'fr-FR',
      provider: { '@type': 'Organization', '@id': orgId, name: site.name, sameAs: `${site.url}/` },
      educationalLevel: f.level, teaches: f.objectifs, coursePrerequisites: f.prerequis, audience: { '@type': 'Audience', audienceType: f.public },
      ...(course ? { timeRequired: `PT${totalMinutes(course)}M`, hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: `PT${totalMinutes(course)}M`, inLanguage: 'fr-FR' } } : {}),
      ...(course && prix ? { offers: { '@type': 'Offer', category: 'Paid', price: prix, priceCurrency: 'EUR', url } } : {}),
      syllabusSections: f.programme.map((s) => ({ '@type': 'Syllabus', name: s.t, description: s.x })),
    },
    ...(reponse ? [{ '@type': 'FAQPage', '@id': `${url}#questions`, mainEntity: [reponse, ...questions].map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) }] : []),
    breadcrumb([['Académie', '/academie/'], [f.title, `/academie/formations/${f.slug}/`]]),
  ] });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <section className="relative overflow-hidden border-b border-line">
        <Glow />
        <div className="wrap enter relative pb-20 pt-16 sm:pb-24 sm:pt-20 grid pl-split">
          <div>
          <Link href={`/academie/#${f.famille}`} className="text-[15px] text-muted transition-colors hover:text-ink">← Académie · {famille.label}</Link>
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <FormationStatus f={f} />
            <span className="chip">{f.duration}</span>
            <span className="chip">{f.level}</span>
          </div>
          <h1 className="t-h1 mt-6 max-w-4xl">{f.title}</h1>
          <p className="t-lead measure mt-7 text-ink-2">{f.summary}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            {course ? (
              <>
                <a href="#inscription" className="btn-primary">Demander l’accès</a>
                <Link href={`/academie/${course.slug}/${course.modules[0].slug}/`} className="btn-secondary">Essayer le premier module</Link>
              </>
            ) : (
              <>
                <a href="#inscription" className="btn-primary">Être informé des inscriptions</a>
                <Link href={f.guide?.href ?? '/academie/l-ia-par-ou-commencer/'} className="btn-secondary">{f.guide?.label ?? 'Commencer par le parcours gratuit'}</Link>
              </>
            )}
          </div>
          </div>
          <Planche sujet="livre" />
        </div>
      </section>

      <section className="wrap section-y pl-course">
        <div className="grid gap-16 lg:grid-cols-[1fr_360px]">
          <div>
            {reponse && (
              <div className="mb-20">
                <h2 className="t-h2 max-w-3xl">{reponse.q}</h2>
                <p className="t-lead measure mt-6 text-ink-2">{reponse.a}</p>
              </div>
            )}
            <h2 className="t-h2">Pour qui ?</h2>
            <p className="t-lead measure mt-6 text-ink-2">{f.public}</p>
            <p className="mt-4 text-[15px] text-ink-2"><span className="font-semibold text-ink">Prérequis :</span> {f.prerequis}</p>

            <h2 className="t-h2 mt-20">Objectifs</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {f.objectifs.map((o) => (
                <li key={o} className="flex gap-3 rounded-2xl border border-line bg-white p-5 text-base text-ink-2">
                  <svg width="16" height="16" viewBox="0 0 16 16" className="mt-1 shrink-0 text-blue" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {o}
                </li>
              ))}
            </ul>

            <h2 className="t-h2 mt-20">Programme</h2>
            <ol className="mt-8 border-t border-line">
              {f.programme.map((m, i) => (
                <li key={m.t} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[56px_1fr] sm:items-baseline">
                  <span className="font-mono text-[13px] text-blue">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight">{m.t}</span>
                    <span className="mt-2 block text-base text-ink-2">{m.x}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted">{course ? 'Formation en ligne, à votre rythme.' : 'Programme indicatif, susceptible d’évoluer.'} Une attestation de réussite, vérifiable en ligne, est délivrée à la fin. Cette formation n’est pas certifiante ni éligible au CPF à ce jour.</p>

            {cas.length > 0 && (
              <>
                <h2 className="t-h2 mt-20">{cas.length > 1 ? 'Les situations de départ' : 'La situation de départ'}</h2>
                <p className="measure mt-5 text-base text-ink-2">Un module part d’un problème de travail, puis vous fait chercher la solution. Les personnages et les données sont fictifs.</p>
                <div className="mt-8 divide-y divide-line border-y border-line">
                  {cas.map((x) => (
                    <div key={x.slug} className="py-8">
                      <h3 className="text-xl font-semibold tracking-tight">{x.module}</h3>
                      <p className="mt-2 text-[15px] text-muted">{x.who}</p>
                      <p className="measure mt-4 text-base leading-relaxed text-ink-2">{x.text}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {questions.length > 0 && (
              <>
                <h2 className="t-h2 mt-20">Questions fréquentes</h2>
                <dl className="mt-8 divide-y divide-line border-y border-line">
                  {questions.map((x) => (
                    <div key={x.q} className="py-7">
                      <dt className="text-xl font-semibold tracking-tight">{x.q}</dt>
                      <dd className="measure mt-3 text-base leading-relaxed text-ink-2">{x.a}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            {f.pourquoi && (
              <div className="mt-20 rounded-3xl border border-line bg-ground-alt p-8">
                <p className="label-mono">Pourquoi cette formation</p>
                <p className="mt-4 text-lg leading-relaxed text-ink">{f.pourquoi}</p>
                <p className="mt-4 text-sm text-muted">Source : <a href={sourceEtude.url} className="link" rel="noopener" target="_blank">{sourceEtude.org}, « {sourceEtude.title} », {sourceEtude.date}</a>. Données des États-Unis.</p>
              </div>
            )}

            {f.metiers && (
              <p className="mt-10 text-[15px] text-ink-2">
                Fiche{f.metiers.length > 1 ? 's' : ''} métier : {f.metiers.map((m, i) => (
                  <span key={m.slug}>{i > 0 && ', '}<Link href={`/carriere/metiers/${m.slug}/`} className="link">{m.label}</Link></span>
                ))}
              </p>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div id="inscription" className="scroll-mt-28 rounded-3xl border border-line bg-white p-6">
              <dl className="divide-y divide-line">
                {facts.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                    <dt className="label">{k}</dt>
                    <dd className="text-right text-[15px] font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              {course ? (
                <div className="mt-6 border-t border-line pt-6"><AccessRequest course={course.slug} title={course.title} price={f.price} firstModule={course.modules[0].slug} /></div>
              ) : (
                <>
                  <p className="mt-6 text-[15px] font-semibold">Inscriptions</p>
                  <p className="mt-1 text-sm text-ink-2">Laissez votre e-mail : nous vous écrivons à l’ouverture des inscriptions, rien d’autre.</p>
                  <div className="mt-4"><NewsletterForm source={`academie-${f.slug}`} topic="les informations d’inscription à cette formation" /></div>
                </>
              )}
              <p className="mt-6 border-t border-line pt-4 text-sm text-ink-2">Pour une équipe : <Link href="/business/" className="link">formation collective</Link></p>
            </div>
          </aside>
        </div>
      </section>

      {voisines.length > 0 && (
        <section className="wrap pb-24">
          <h2 className="text-2xl font-semibold tracking-tight">Dans la même famille</h2>
          <div className="mt-4"><FormationList items={voisines} headingLevel="h3" /></div>
        </section>
      )}
    </>
  );
}
