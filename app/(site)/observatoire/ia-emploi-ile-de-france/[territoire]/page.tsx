import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { breadcrumb, ldJson, pageMeta } from '@/lib/seo';
import { etude, getTerritoire, pct, pts, nb, rang, ETUDE_PATH, fichePdf } from '@/lib/etudes-idf';
import { CtaBand, SectionHead } from '@/components/ui';
import { Glow } from '@/components/Glow';
import { PillarLabel } from '@/components/PillarMark';
import { Barres } from '@/components/etude-idf/Barres';
import { notions } from '@/components/etude-idf/Blocs';

export const dynamicParams = false;
export function generateStaticParams() {
  return etude.territoires.map((t) => ({ territoire: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ territoire: string }> }): Promise<Metadata> {
  const t = getTerritoire((await params).territoire);
  if (!t) return {};
  return pageMeta({
    title: `IA et emploi : fiche ${t.nom}`,
    description: `${t.nom} face à l’IA générative : part des actifs dans des métiers fortement exposés, comparaison avec l’Île-de-France, métiers concernés et méthode.`,
    path: `${ETUDE_PATH}${t.slug}/`,
  });
}

export default async function FicheTerritoire({ params }: { params: Promise<{ territoire: string }> }) {
  const t = getTerritoire((await params).territoire);
  if (!t) notFound();
  const { idf, france } = etude;
  const deps = etude.departements.filter((d) => t.departements.includes(d.code) && t.slug !== 'paris');
  const r = rang(t.slug);
  const estime = t.mesure === 'estimation';
  const nbExp = Math.round((t.emploi * t.forte) / 100) * 100;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(breadcrumb([['Observatoire', '/observatoire/'], [etude.titre, ETUDE_PATH], [t.nom, `${ETUDE_PATH}${t.slug}/`]])) }} />
      <section className="relative overflow-hidden border-b border-line">
        <Glow />
        <div className="wrap relative pb-16 pt-20 sm:pb-24 sm:pt-28">
          <div className="enter">
            <PillarLabel slug="observatoire" n="01" label={`Fiche territoire · ${etude.titre}`} />
            <h1 className="t-h1 mt-6 max-w-5xl">{t.nom} <span className="text-steel-500">face à l’IA générative.</span></h1>
            <p className="t-lead measure mt-7 text-ink-2">{t.type}{t.communes > 1 ? `, ${t.communes} communes` : ''}, {nb(t.population)} habitants. Ce que l’indice d’exposition de l’OIT dit des métiers exercés par ses actifs.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href={fichePdf(t.slug)} className="btn-primary" download>Télécharger la fiche (PDF)</a>
              <Link href={ETUDE_PATH} className="btn-secondary">L’étude complète</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="label-mono">Le chiffre{estime ? ' · estimation' : ''}</p>
            <p className="mt-6 text-[clamp(4rem,3rem+4vw,6.5rem)] font-semibold leading-none tracking-tight text-blue-deep">{pct(t.forte)}</p>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-2">des actifs occupés qui résident à {t.slug === 'paris' ? 'Paris' : t.nom} exercent un métier fortement exposé à l’IA générative, soit environ {nb(nbExp)} personnes.</p>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 text-[15px]">
              <div><dt className="text-muted">Écart à l’Île-de-France</dt><dd className="mt-1 font-mono text-lg font-medium">{pts(t.forte - idf.forte)}</dd></div>
              <div><dt className="text-muted">Écart à la France</dt><dd className="mt-1 font-mono text-lg font-medium">{pts(t.forte - france.forte)}</dd></div>
              <div><dt className="text-muted">Rang parmi les 7 territoires étudiés</dt><dd className="mt-1 font-mono text-lg font-medium">{r}<sup>{r === 1 ? 'er' : 'e'}</sup></dd></div>
              <div><dt className="text-muted">Au moins une exposition</dt><dd className="mt-1 font-mono text-lg font-medium">{pct(t.exposes)}</dd></div>
            </dl>
          </div>
          <div>
            <SectionHead label="Comparaison" title="Au regard de ses voisins." />
            <div className="mt-10">
              <Barres reperes={false} label={`Part fortement exposée : ${t.nom} et comparaisons`} lignes={[
                { nom: t.nom, valeur: t.forte, accent: true },
                ...deps.map((d) => ({ nom: d.nom, valeur: d.forte })),
                { nom: 'Île-de-France', valeur: idf.forte },
                { nom: 'France', valeur: france.forte },
              ]} />
            </div>
            <p className="mt-6 text-[14px] leading-relaxed text-muted">{estime
              ? `Estimation à partir de la composition des actifs par catégorie sociale et secteur d’activité, commune par commune (couverture : ${pct(t.couverture, 0)} de la population).`
              : 'Mesure directe à partir du métier détaillé déclaré au recensement 2022.'}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="self-start"><SectionHead label="Les métiers" title={<>Les métiers exposés <span className="text-steel-500">qui pèsent le plus.</span></>} /></div>
          <div>
            <table className="w-full text-left text-[14.5px]">
              <thead className="text-muted"><tr><th className="py-2 font-medium">Métier (nomenclature INSEE)</th><th className="py-2 text-right font-medium">Actifs fortement exposés{estime ? ' (estim.)' : ''}</th></tr></thead>
              <tbody>
                {t.metiers.map((m) => (
                  <tr key={m.code} className="border-t border-line align-top"><td className="py-2.5 pr-4">{m.libelle}</td><td className="whitespace-nowrap py-2.5 text-right font-mono">≈ {nb(Math.round((m.emploi * m.forte) / 100) * 100)}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-[13px] text-muted">{estime ? 'Pour une intercommunalité, ces effectifs sont estimés à partir du profil de son département : ils donnent un ordre de grandeur, pas un comptage.' : ''}</p>
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <SectionHead label="Lecture" title="Ce que ce chiffre dit, et ce qu’il ne dit pas." />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {notions.map(([n, x], i) => (
            <div key={n} className={`border-l-2 pl-6 ${i === 0 ? 'border-blue' : 'border-line-strong'}`}>
              <h3 className="text-lg font-semibold tracking-tight">{n}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{x}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-3xl text-[15px] leading-relaxed text-ink-2">Méthode, sources et limites&nbsp;: <Link href={`${ETUDE_PATH}#methode`} className="link">voir l’étude complète</Link>. Indice de l’OIT (2025, adaptation non approuvée par l’OIT), recensement de la population 2022 et table de correspondance de l’INSEE.</p>
      </section>

      <CtaBand tone="blue" title={<>Aller plus loin pour {t.nom}.</>}
        text="Le diagnostic territorial ajoute les emplois implantés sur le territoire, les besoins de recrutement des entreprises, les compétences à développer et un plan d’action. Livré en rapport écrit."
        href="/contact/?sujet=etude" label="Demander un diagnostic" secondaryHref={ETUDE_PATH} secondaryLabel="L’étude Île-de-France" />
    </>
  );
}
