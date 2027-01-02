import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { breadcrumb, ldJson, orgId, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMetier, getMetiers } from '@/lib/content';
import { formationsDuMetier } from '@/lib/catalogue';
import { FormationList } from '@/components/catalogue';
import { CtaBand, ExposureBadge } from '@/components/ui';
import { GridBg } from '@/components/GridBg';

export const dynamicParams = false;
export function generateStaticParams() {
  return getMetiers().map((m) => ({ slug: m.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMetier((await params).slug);
  return m ? pageMeta({ title: `${m.title} et l’IA`, description: m.summary, path: `/carriere/metiers/${m.slug}/` }) : {};
}

export default async function FicheMetier({ params }: Props) {
  const d = getMetier((await params).slug);
  if (!d) notFound();
  const formations = formationsDuMetier(d.slug);
  const blocks = [
    { title: "Tâches que l'IA transforme", items: d.exposed, dot: 'bg-blue' },
    { title: 'Tâches qui restent humaines', items: d.preserved, dot: 'bg-ink' },
    { title: 'Compétences à développer', items: d.skills, dot: 'bg-blue' },
    { title: 'Passerelles possibles', items: d.bridges, dot: 'bg-ink' },
  ];
  const url = `${site.url}/carriere/metiers/${d.slug}/`;
  const ld = ldJson({ '@graph': [
    {
      '@type': 'WebPage', '@id': `${url}#page`, url, name: `${d.title} et l’IA`, description: d.summary, inLanguage: 'fr-FR',
      isPartOf: { '@id': `${site.url}/#site` }, publisher: { '@id': orgId },
      about: { '@type': 'Occupation', name: d.title, ...(d.aliases?.length ? { alternateName: d.aliases } : {}), skills: d.skills.join(', '), occupationalCategory: d.family },
    },
    breadcrumb([['Diagnostic métier', '/carriere/diagnostic/'], [d.title, `/carriere/metiers/${d.slug}/`]]),
  ] });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <section className="relative overflow-hidden border-b border-line">
        <GridBg fade="right" anchor="right" cells={[[1, 0], [0, 2], [3, 1]]} />
        <div className="wrap section-y relative sm:py-16 grid pl-split">
          <div>
          <Link href="/carriere/diagnostic/#fiches" className="text-sm text-ink-2 hover:text-ink">← Toutes les fiches métier</Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-sm text-ink-2">{d.family}</span>
            <ExposureBadge level={d.exposure} />
          </div>
          <h1 className="mt-4 t-h1">{d.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{d.summary}</p>
          </div>
          <Planche sujet="metier" />
        </div>
      </section>

      <section className="wrap section-y pl-work">
        <div className="grid gap-5 md:grid-cols-2">
          {blocks.map((b, i) => (
            <div key={b.title} className="card !p-7">
              <svg className="pl-symbol" viewBox="0 0 56 40" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d={['M4 28H14Q24 28 30 18T52 8M4 34H14Q24 34 30 24T52 14','M6 20H50M16 10V30M28 4V36M40 11V29','M8 28L28 5L48 28ZM18 28L28 16L38 28','M5 30L22 13L32 23L50 5M37 5H50V18'][i]} />
              </svg>
              <h2 className="text-xl">{b.title}</h2>
              <ul className="mt-5 space-y-3">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3 text-ink-2"><span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${b.dot}`} />{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-2">Fiche éditoriale indicative, rédigée par l’Institut 1801 à partir de l&apos;état des outils fin 2026. Elle sera mise à jour régulièrement.</p>
      </section>

      {formations.length > 0 && (
        <section className="wrap pb-24">
          <h2 className="t-h2">Se former à l’IA dans ce métier</h2>
          <div className="mt-6"><FormationList items={formations} headingLevel="h3" /></div>
        </section>
      )}

      <CtaBand
        title="Prêt à prendre l'IA en main ?"
        text="Le parcours d'initiation de l'Académie vous montre, en une heure, comment utiliser l'IA sur les tâches de votre métier."
        href="/academie/"
        label="Commencer gratuitement"
        secondaryHref="/carriere/reconversion/"
        secondaryLabel="Envisager une reconversion"
      />
    </>
  );
}
