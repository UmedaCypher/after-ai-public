import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumb, ldJson, orgId, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { etude, pct, nb, ETUDE_PATH, RAPPORT_PDF, CS_COURT } from '@/lib/etudes-idf';
import { CtaBand, SectionHead } from '@/components/ui';
import { Glow } from '@/components/Glow';
import { PillarLabel } from '@/components/PillarMark';
import { CarteIdf } from '@/components/etude-idf/CarteIdf';
import { Barres } from '@/components/etude-idf/Barres';
import { SourcesList, Validation, gradients, limites, notions, essentiel, recommandations, chiffres } from '@/components/etude-idf/Blocs';

export const metadata: Metadata = pageMeta({
  title: 'IA et emploi en Île-de-France : l’étude',
  description: 'Quels territoires franciliens sont les plus exposés à l’IA générative ? Carte, chiffres par département et intercommunalité, métiers concernés et méthode.',
  path: ETUDE_PATH,
});

const { idf, france, sexe_idf, sexe_france } = etude;
const { deps, terrs, regions, autresMax, autresMin, ptsTxt } = chiffres;
const fe = sexe_idf.femmes, ho = sexe_idf.hommes;
const partFemmesExposes = (fe.emploi * fe.forte) / (fe.emploi * fe.forte + ho.emploi * ho.forte);
const partFemmesEmploi = fe.emploi / (fe.emploi + ho.emploi);

export default function EtudeIdf() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson({
        '@graph': [
          { '@type': 'Report', name: etude.titre, headline: 'IA et emploi en Île-de-France : quels territoires sont les plus exposés ?', inLanguage: 'fr-FR',
            datePublished: '2026-12-18', author: { '@id': orgId }, publisher: { '@id': orgId }, url: `${site.url}${ETUDE_PATH}`,
            isBasedOn: ['https://doi.org/10.54394/HETP0387', 'https://www.insee.fr/fr/statistiques/8590183'] },
          breadcrumb([['Observatoire', '/observatoire/'], [etude.titre, ETUDE_PATH]]),
        ],
      }) }} />

      <section className="relative overflow-hidden border-b border-line">
        <Glow />
        <div className="wrap relative pb-16 pt-20 sm:pb-24 sm:pt-28">
          <div className="enter">
            <PillarLabel slug="observatoire" n="01" label={`Étude n° 1 · ${etude.millesime}`} />
            <h1 className="t-h1 mt-6 max-w-5xl">IA et emploi en Île-de-France. <span className="text-steel-500">Quels territoires sont les plus exposés&nbsp;?</span></h1>
            <p className="t-lead measure mt-7 text-ink-2">Une analyse des métiers exercés par les Franciliens, croisée avec l’indice d’exposition à l’IA générative de l’Organisation internationale du travail. Huit départements, sept territoires, une méthode publiée.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#carte" className="btn-primary">Voir la carte</a>
              <a href={RAPPORT_PDF} className="btn-secondary" download>Télécharger le rapport (PDF)</a>
            </div>
          </div>
          <dl className="enter mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line [animation-delay:150ms] sm:grid-cols-3">
            {[
              [pct(idf.forte), 'des actifs occupés franciliens exercent un métier fortement exposé'],
              [pct(france.forte), 'en France, pour comparaison'],
              [pct(sexe_idf.femmes.forte), `des femmes actives en Île-de-France, contre ${pct(sexe_idf.hommes.forte)} des hommes`],
            ].map(([v, l]) => (
              <div key={l} className="bg-white p-7">
                <dt className="sr-only">{l}</dt>
                <dd className="text-[clamp(2.25rem,1.6rem+2vw,3.25rem)] font-semibold leading-none tracking-tight">{v}</dd>
                <dd className="mt-3 text-[15px] leading-snug text-ink-2">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section-y">
        <SectionHead label="L’essentiel" title="Cinq résultats." />
        <ol className="mt-12 border-t border-line">
          {essentiel.map((e, i) => (
            <li key={i} className="flex gap-6 border-b border-line py-6">
              <span className="font-mono text-[13px] text-blue">0{i + 1}</span>
              <p className="max-w-3xl text-[clamp(1.05rem,0.95rem+0.4vw,1.25rem)] leading-relaxed text-ink">{e}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-ink-2"><strong className="font-semibold text-ink">À lire avant tout chiffre :</strong> être exposé ne veut pas dire être menacé. L’étude mesure un potentiel technique sur les tâches, pas des suppressions d’emplois. <a href="#notions" className="link">Les trois notions à distinguer</a>.</p>
      </section>

      <section id="carte" className="scroll-mt-24 border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead label="La carte" title={<>Départements et territoires étudiés. <span className="text-steel-500">Survolez ou choisissez un territoire.</span></>} />
          <div className="mt-12"><CarteIdf /></div>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHead label="Les territoires étudiés" title={`Sept territoires, un écart de ${ptsTxt(terrs[0].forte - terrs[terrs.length - 1].forte)}.`} />
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-2">Paris est mesurée directement ; les six intercommunalités sont estimées (voir la méthode). Repères en pointillés&nbsp;: France et Île-de-France.</p>
            <div className="mt-10">
              <Barres label="Part des actifs occupés fortement exposés, par territoire" lignes={terrs.map((t) => ({ nom: t.nom, valeur: t.forte, note: t.mesure === 'estimation' ? 'estimation' : undefined }))} />
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {etude.territoires.map((t) => <li key={t.slug}><Link href={`${ETUDE_PATH}${t.slug}/`} className="inline-block rounded-full border border-line px-3.5 py-1.5 text-[13.5px] text-ink-2 hover:border-ink hover:text-ink">Fiche {t.nom}</Link></li>)}
            </ul>
          </div>
          <div>
            <SectionHead label="Les départements" title="Des Hauts-de-Seine à la Seine-Saint-Denis." />
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-2">Mesure directe à partir du métier détaillé déclaré au recensement 2022, au lieu de résidence.</p>
            <div className="mt-10">
              <Barres label="Part des actifs occupés fortement exposés, par département" lignes={deps.map((d) => ({ nom: d.nom, valeur: d.forte }))} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead label="Les métiers" title={<>Où se concentre l’exposition. <span className="text-steel-500">Bureau, gestion, informatique.</span></>} />
          <div className="mt-12 grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Les douze métiers qui comptent le plus d’actifs fortement exposés</h3>
              <table className="mt-5 w-full text-left text-[14px]">
                <thead className="text-muted"><tr><th className="py-2 font-medium">Métier (nomenclature INSEE)</th><th className="py-2 text-right font-medium">Actifs en IDF</th><th className="py-2 text-right font-medium">Part fortement exposée</th></tr></thead>
                <tbody>
                  {etude.metiers_idf.map((m) => (
                    <tr key={m.code} className="border-t border-line align-top">
                      <td className="py-2.5 pr-4">{m.libelle}</td>
                      <td className="py-2.5 text-right font-mono">{nb(m.emploi)}</td>
                      <td className="py-2.5 text-right font-mono">{pct(m.forte, 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-[13px] text-muted">« Part fortement exposée » : part du métier qui correspond, dans la nomenclature internationale, à des métiers classés aux niveaux 3 ou 4 par l’OIT.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Par grande catégorie socioprofessionnelle</h3>
              <div className="mt-8">
                <Barres reperes={false} max={0.75} label="Part fortement exposée par catégorie socioprofessionnelle, Île-de-France"
                  lignes={[...etude.familles_idf].sort((a, b) => b.forte - a.forte).map((f) => ({ nom: CS_COURT[f.code] ?? f.libelle, valeur: f.forte }))} />
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-ink-2">Trois catégories, les cadres administratifs et commerciaux, les employés administratifs et les professions intermédiaires des entreprises, réunissent {pct(etude.familles_idf.slice(0, 3).reduce((s, f) => s + f.part_des_exposes, 0), 0)} des actifs fortement exposés de la région.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHead label="Femmes et hommes" title="Un écart marqué, comme ailleurs." />
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-2">Les femmes représentent {pct(partFemmesExposes, 0)} des actifs fortement exposés de la région, alors qu’elles sont {pct(partFemmesEmploi, 0)} des actifs occupés. L’OIT fait le même constat à l’échelle mondiale.</p>
            <div className="mt-10">
              <Barres reperes={false} max={0.25} label="Part fortement exposée selon le sexe" lignes={[
                { nom: 'Femmes, Île-de-France', valeur: sexe_idf.femmes.forte, accent: true },
                { nom: 'Hommes, Île-de-France', valeur: sexe_idf.hommes.forte },
                { nom: 'Femmes, France', valeur: sexe_france.femmes.forte },
                { nom: 'Hommes, France', valeur: sexe_france.hommes.forte },
              ]} />
            </div>
          </div>
          <div>
            <SectionHead label="Les régions" title="L’Île-de-France à part." />
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-2">Hors Île-de-France, les régions métropolitaines se tiennent entre {pct(autresMin.forte)} ({autresMin.nom}) et {pct(autresMax.forte)} ({autresMax.nom}).</p>
            <div className="mt-10">
              <Barres reperes={false} max={0.25} label="Part fortement exposée par région" lignes={regions.map((r) => ({ nom: r.nom, valeur: r.forte, accent: r.code === '11' }))} />
            </div>
          </div>
        </div>
      </section>

      <section id="notions" className="scroll-mt-24 border-y border-line bg-ground-dark text-white">
        <div className="wrap section-y">
          <p className="label-mono !text-steel-300">Trois notions à ne pas confondre</p>
          <h2 className="t-h2 mt-5 max-w-3xl text-white">Exposé ne veut pas dire menacé.</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {notions.map(([t, x], i) => (
              <div key={t} className={`border-l-2 pl-6 ${i === 0 ? 'border-blue' : 'border-white/25'}`}>
                <h3 className="text-xl font-semibold tracking-tight text-white">{t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-steel-300">{x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <SectionHead label="Recommandations" title={<>Pour les décideurs locaux. <span className="text-steel-500">Six pistes d’action.</span></>} />
        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {recommandations.map(([t, x], i) => (
            <div key={t}>
              <p className="font-mono text-[13px] text-blue">0{i + 1}</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{t}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="methode" className="scroll-mt-24 border-t border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead label="Méthode" title="Comment ces chiffres sont calculés." />
          <div className="mt-12 grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-5 text-[15.5px] leading-relaxed text-ink-2">
              <p><strong className="text-ink">1. L’exposition des métiers.</strong> L’OIT a évalué, pour chacun des 427 métiers de la nomenclature internationale ISCO-08, les tâches qui le composent (3 265 au total) : pourraient-elles être réalisées par l’IA générative actuelle&nbsp;? Chaque métier est classé selon la moyenne et la dispersion de ses scores.</p>
              <p><strong className="text-ink">2. Le passage aux métiers français.</strong> L’INSEE publie une table de correspondance probabiliste entre les 311 professions de la nomenclature française (PCS 2020) et ISCO-08, établie à partir de l’enquête Emploi. Chaque profession française reçoit ainsi un score moyen et une part classée en forte exposition.</p>
              <p><strong className="text-ink">3. Les actifs du territoire.</strong> Le recensement 2022 donne le métier de chaque actif occupé, avec son département de résidence. En les pondérant, on obtient la part des actifs du territoire qui exercent un métier fortement exposé.</p>
              <p><strong className="text-ink">4. Les intercommunalités.</strong> Le métier détaillé n’est pas diffusé sous le département. Pour Est Ensemble, Plaine Commune, Grand-Orly Seine Bièvre, Cergy-Pontoise, Saint-Quentin-en-Yvelines et Grand Paris Sud, on part de la composition de leurs actifs par catégorie sociale et par secteur d’activité, connue commune par commune, et on applique l’exposition moyenne observée pour ces mêmes profils dans leur département. Testée sur les départements, cette estimation s’écarte de {(etude.validation.ecart_max * 100).toLocaleString('fr-FR')} point au plus de la mesure directe. Les communes non découpées en quartiers IRIS (les plus petites) ne sont pas prises en compte&nbsp;: la couverture de population est indiquée sur chaque fiche.</p>
              <p><strong className="text-ink">Indicateurs.</strong> « Fortement exposé » : métier classé aux niveaux 3 ou 4 de l’OIT. « Au moins une exposition » : niveaux 1 à 4. Pour la France, ce second indicateur atteint {pct(france.exposes)}, proche des 34&nbsp;% estimés par l’OIT pour les pays à revenu élevé.</p>
              <h3 className="pt-4 text-lg font-semibold tracking-tight text-ink">Les quatre niveaux de l’OIT</h3>
              <dl className="space-y-2">
                {gradients.map(([n, d]) => <div key={n} className="flex gap-4"><dt className="w-20 shrink-0 font-mono text-[13px] text-blue-deep">{n}</dt><dd>{d}</dd></div>)}
              </dl>
              <h3 className="pt-4 text-lg font-semibold tracking-tight text-ink">Limites</h3>
              <ul className="list-disc space-y-2 pl-5">{limites.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
            <div className="space-y-12">
              <Validation />
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Sources</h3>
                <div className="mt-4"><SourcesList /></div>
              </div>
              <p className="text-[13.5px] leading-relaxed text-muted">Adaptation de travaux de l’OIT. Cette adaptation n’a pas été préparée, revue ni approuvée par l’OIT, qui décline toute responsabilité quant à son contenu. Les scripts de calcul sont publiés avec le code du site.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand tone="blue" title={<>Une étude pour votre territoire.</>}
        text="Diagnostic territorial approfondi : métiers des habitants et des entreprises implantées, besoins de recrutement, compétences à développer, plan d’action. Livré en rapport écrit."
        href="/contact/?sujet=etude" label="Demander un diagnostic" secondaryHref={RAPPORT_PDF} secondaryLabel="Télécharger le rapport" />
    </>
  );
}
