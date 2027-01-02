import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { breadcrumb, ldJson, orgId, pageMeta } from '@/lib/seo';
import { publishedCourses } from '@/lib/courses';
import { coursePath, modulePath, openModulePaths } from '@/lib/academie/canonique';
import { getTutoriel, tutoPath, tutoriels } from '@/lib/tutoriels';
import { Inline } from '@/components/course/Inline';
import { EtapeFaite, Sommaire } from '@/components/tutoriels/Etapes';
import { TutoBlocks } from '@/components/tutoriels/TutoBlocks';
import { TutoList } from '@/components/tutoriels/TutoList';

export const dynamicParams = false;
export const generateStaticParams = () => tutoriels.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTutoriel((await params).slug);
  return t ? pageMeta({ title: t.seoTitle, description: t.seoDescription, path: tutoPath(t.slug) }) : {};
}

/** Un module lisible par tous mène au module ; un module réservé mène à la page de sa formation. */
function lienModule(slug: string) {
  const c = publishedCourses.find((x) => x.modules.some((m) => m.slug === slug));
  const m = c?.modules.find((x) => x.slug === slug);
  if (!c || !m) throw new Error(`Tutoriel : module inconnu « ${slug} »`);
  const ouvert = openModulePaths().includes(modulePath(slug));
  return { titre: m.title, texte: m.summary, formation: ouvert ? undefined : c.title, href: ouvert ? modulePath(slug) : coursePath(c) };
}

const h2 = 'text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] leading-tight';
const Puces = ({ items }: { items: string[] }) => (
  <ul className="mt-5 space-y-3 text-[1.0625rem] leading-[1.7] text-ink-2">
    {items.map((x) => <li key={x} className="flex gap-4"><span className="mt-[12px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" /><span><Inline text={x} /></span></li>)}
  </ul>
);

export default async function TutorielPage({ params }: Props) {
  const t = getTutoriel((await params).slug);
  if (!t) notFound();
  const url = `${site.url}${tutoPath(t.slug)}`;
  const rang = tutoriels.indexOf(t);
  const suivants = [1, 2].map((d) => tutoriels[(rang + d) % tutoriels.length]);
  const date = new Date(t.updated).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const ld = ldJson({ '@graph': [
    {
      '@type': ['TechArticle', 'LearningResource'], '@id': `${url}#tutoriel`, url, headline: t.titre, name: t.titre, description: t.seoDescription, inLanguage: 'fr-FR',
      learningResourceType: 'Tutoriel', isAccessibleForFree: true, timeRequired: `PT${t.minutes}M`, dateModified: t.updated, about: t.outil,
      author: { '@id': orgId }, publisher: { '@type': 'Organization', '@id': orgId, name: site.name },
    },
    { '@type': 'FAQPage', '@id': `${url}#questions`, mainEntity: t.blocages.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
    breadcrumb([['Académie', '/academie/'], ['Tutoriels', '/academie/tutoriels/'], [t.outil, tutoPath(t.slug)]]),
  ] });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <div className="wrap pl-module pb-20 pt-10 sm:pt-14">
        <div className="grid gap-12 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-20">
          <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <Sommaire slug={t.slug} titres={t.etapes.map((e) => e.titre)} />
          </aside>

          <article className="min-w-0 max-w-[720px]">
            <Link href="/academie/tutoriels/" className="text-[15px] text-muted transition-colors hover:text-ink">← Tutoriels</Link>
            <h1 className="mt-6 text-[clamp(2.1rem,1.5rem+2.4vw,3.4rem)] leading-[1.07]">{t.titre}</h1>
            <p className="t-lead mt-6 text-ink-2">{t.resume}</p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-ink-2"><span className="font-semibold text-ink">{t.outil}</span><span>{t.minutes} min</span><span>À jour au {date}</span></p>

            <section className="mt-12">
              <h2 className={h2}>Ce qu’il vous faut</h2>
              <Puces items={t.besoin} />
            </section>

            {t.etapes.map((e, i) => (
              <section key={e.titre} id={`etape-${i + 1}`} className="mt-16 scroll-mt-28 border-t border-line pt-12">
                <h2 className={`flex items-baseline gap-4 ${h2}`}><span className="shrink-0 text-blue tabular-nums"><span className="sr-only">Étape </span>{i + 1}</span>{e.titre}</h2>
                <TutoBlocks blocks={e.blocks} />
                <EtapeFaite slug={t.slug} n={i + 1} titre={e.titre} />
              </section>
            ))}

            <section id="donnees" className="mt-16 scroll-mt-28 border-t border-line pt-12">
              <h2 className={h2}>Vos données</h2>
              <Puces items={t.donnees} />
            </section>

            <section className="mt-16">
              <h2 className={h2}>Si ça bloque</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {t.blocages.map((x) => (
                  <div key={x.q} className="py-6">
                    <dt className="text-lg font-semibold tracking-tight">{x.q}</dt>
                    <dd className="mt-2 text-base leading-relaxed text-ink-2">{x.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-16">
              <h2 className={h2}>Pour aller plus loin</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {t.suite.map(lienModule).map((m) => (
                  <li key={m.titre} className="py-6">
                    <Link href={m.href} className="text-lg font-semibold tracking-tight text-ink transition-colors hover:text-blue-deep">{m.titre}</Link>
                    <p className="mt-2 text-base leading-relaxed text-ink-2">{m.texte}</p>
                    {m.formation && <p className="mt-2 text-[14.5px] text-muted">Module de la formation « {m.formation} »</p>}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-16 text-[15px] leading-relaxed text-ink-2">
              <h2 className="text-lg font-semibold">Sources et contrôle</h2>
              <p className="mt-3">{t.controle}</p>
              <ul className="mt-4 space-y-2">
                {t.sources.map((s) => <li key={s.url}><a href={s.url} className="link" target="_blank" rel="noopener">{s.label}</a></li>)}
              </ul>
              <p className="mt-4 text-muted">L’Institut 1801 est indépendant des éditeurs cités. Leurs noms et marques leur appartiennent.</p>
            </section>
          </article>
        </div>
      </div>

      <section className="wrap pb-24">
        <h2 className="text-2xl font-semibold tracking-tight">Autres tutoriels</h2>
        <div className="mt-4"><TutoList items={suivants} /></div>
      </section>
    </>
  );
}
