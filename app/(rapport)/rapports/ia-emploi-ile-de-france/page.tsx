import { etude, pct, nb, CS_COURT, sources } from '@/lib/etudes-idf';
import { site } from '@/lib/site';
import { Barres } from '@/components/etude-idf/Barres';
import { CarteSvg, Entete, Feuille, FicheCorps, NotionsCompactes } from '@/components/etude-idf/Rapport';
import { chiffres, essentiel, gradients, limites, recommandations } from '@/components/etude-idf/Blocs';

/** Rapport complet, A4. Le PDF public est généré à partir de cette page (scripts/etude-idf/3_pdf.mjs). */
export default function RapportIdf() {
  const { idf, france, sexe_idf, sexe_france } = etude;
  const { deps, terrs, regions, ptsTxt, nbExposesIdf, millions } = chiffres;
  let n = 1;
  return (
    <main>
      <section className="feuille couverture text-white">
        <div className="absolute -right-24 top-16 w-[150mm] opacity-90">
          <svg viewBox={`${etude.carte.cadre[0] - 20} ${etude.carte.cadre[1] - 10} ${etude.carte.cadre[2] + 40} ${etude.carte.cadre[3] + 20}`} className="h-auto w-full" aria-hidden="true">
            {etude.carte.departements.map((g) => <path key={g.code} d={g.d} fill="#0a0c10" stroke="#262d3a" strokeWidth={1} />)}
            {etude.carte.territoires.map((g) => <path key={g.slug} d={g.d} fill="#2f6bff" fillOpacity={0.35 + (etude.territoires.find((t) => t.slug === g.slug)!.forte - 0.15) * 6} stroke="#0a0c10" strokeWidth={1} />)}
          </svg>
        </div>
        <div className="relative flex h-full flex-col justify-between p-[17mm]">
          <p className="font-mono text-[9pt] text-steel-300">{site.name} · Observatoire · Étude n° 1</p>
          <div>
            <p className="font-mono text-[9pt] text-[#86a8ff]">{etude.millesime}</p>
            <h1 className="mt-4 max-w-[160mm] text-white text-[40pt] font-semibold leading-[1.02] tracking-tight">IA et emploi en Île-de-France</h1>
            <p className="mt-5 max-w-[140mm] text-[15pt] leading-snug text-steel-300">Quels territoires sont les plus exposés à l’IA générative&nbsp;? Huit départements, sept territoires, une méthode publiée.</p>
          </div>
          <p className="max-w-[150mm] text-[8.5pt] leading-relaxed text-steel-500">Données&nbsp;: indice d’exposition à l’IA générative de l’OIT (2025), recensement de la population 2022 et table de correspondance des métiers de l’INSEE. Adaptation de travaux de l’OIT, non revue ni approuvée par l’OIT. {site.url.replace('https://', '')}</p>
        </div>
      </section>

      <Feuille n={++n}>
        <Entete kicker="Synthèse pour les décideurs" titre="Cinq résultats." />
        <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {[[pct(idf.forte), 'des actifs occupés franciliens dans un métier fortement exposé'], [pct(france.forte), 'en France'], [`≈ ${millions(nbExposesIdf)} M`, 'de Franciliens concernés']].map(([v, l]) => (
            <div key={l} className="bg-white p-4"><p className="text-[24pt] font-semibold leading-none tracking-tight">{v}</p><p className="mt-2 text-[9pt] leading-snug text-ink-2">{l}</p></div>
          ))}
        </div>
        <ol className="mt-6 border-t border-line">
          {essentiel.map((e, i) => (
            <li key={i} className="flex gap-4 border-b border-line py-3.5"><span className="font-mono text-[8.5pt] text-blue">0{i + 1}</span><p className="text-[10.5pt] leading-relaxed">{e}</p></li>
          ))}
        </ol>
        <div className="mt-6 rounded-xl bg-ground-alt p-5 text-[9.5pt] leading-relaxed text-ink-2">
          <p><strong className="text-ink">À lire avant tout chiffre.</strong> Être exposé ne veut pas dire être menacé. L’étude mesure un potentiel technique, tâche par tâche, et non des suppressions d’emplois. Selon l’OIT, la transformation des emplois, plutôt que leur remplacement, est l’issue la plus probable.</p>
        </div>
      </Feuille>

      <Feuille n={++n}>
        <Entete kicker="Lire l’étude" titre="Exposition, automatisation, disparition&nbsp;: trois notions distinctes." />
        <div className="mt-8"><NotionsCompactes /></div>
        <h3 className="mt-10">Ce que signifie « fortement exposé »</h3>
        <p className="mt-2 text-[10pt] leading-relaxed text-ink-2">L’Organisation internationale du travail a évalué les 3&nbsp;265 tâches des 427 métiers de la nomenclature internationale ISCO-08&nbsp;: chaque tâche reçoit un score de 0 (l’IA générative ne peut pas la réaliser) à 1 (elle pourrait la réaliser entièrement). Selon la moyenne et la dispersion de ces scores, chaque métier est classé à l’un des niveaux suivants. Dans cette étude, « fortement exposé » désigne les niveaux 3 et 4 ; « au moins une exposition », les niveaux 1 à 4.</p>
        <dl className="mt-5 space-y-2.5 text-[10pt]">
          {gradients.map(([k, d]) => <div key={k} className="flex gap-4"><dt className="w-20 shrink-0 font-mono text-[9pt] text-blue-deep">{k}</dt><dd className="text-ink-2">{d}</dd></div>)}
        </dl>
        <p className="mt-5 text-[10pt] leading-relaxed text-ink-2">Les autres métiers sont classés en exposition minimale ou nulle. Pour la France, la part des actifs exerçant un métier des niveaux 1 à 4 atteint {pct(france.exposes)}, proche des 34&nbsp;% que l’OIT estime pour les pays à revenu élevé.</p>
      </Feuille>

      <Feuille n={++n}>
        <Entete kicker="L’Île-de-France en France" titre="L’Île-de-France à part." chapo={<>La région concentre les fonctions administratives, financières, commerciales et informatiques des entreprises et de l’État&nbsp;: les métiers les plus exposés y sont plus nombreux qu’ailleurs.</>} />
        <div className="mt-6 text-[9.5pt]"><Barres reperes={false} max={0.25} label="Part fortement exposée par région" lignes={regions.map((r) => ({ nom: r.nom, valeur: r.forte, accent: r.code === '11' }))} /></div>
        <h3 className="mt-9">Femmes et hommes</h3>
        <p className="mt-2 text-[10pt] leading-relaxed text-ink-2">En Île-de-France comme en France, les femmes exercent plus souvent un métier fortement exposé. L’OIT fait le même constat à l’échelle mondiale.</p>
        <div className="mt-4 text-[9.5pt]"><Barres reperes={false} max={0.25} label="Part fortement exposée selon le sexe" lignes={[
          { nom: 'Femmes, Île-de-France', valeur: sexe_idf.femmes.forte, accent: true }, { nom: 'Hommes, Île-de-France', valeur: sexe_idf.hommes.forte },
          { nom: 'Femmes, France', valeur: sexe_france.femmes.forte }, { nom: 'Hommes, France', valeur: sexe_france.hommes.forte },
        ]} /></div>
      </Feuille>

      <Feuille n={++n}>
        <Entete kicker="Les départements" titre={`Un écart de ${ptsTxt(deps[0].forte - deps[deps.length - 1].forte)}.`} chapo="Mesure directe, à partir du métier détaillé déclaré par chaque actif au recensement 2022, au lieu de résidence." />
        <CarteSvg vue="departements" className="mx-auto mt-4 h-auto w-[140mm]" />
        <div className="mt-4 text-[9.5pt]"><Barres label="Part fortement exposée par département" lignes={deps.map((d) => ({ nom: d.nom, valeur: d.forte }))} /></div>
      </Feuille>

      <Feuille n={++n}>
        <Entete kicker="Les territoires étudiés" titre={`Sept territoires, ${ptsTxt(terrs[0].forte - terrs[terrs.length - 1].forte)} d’écart.`} chapo="Paris est mesurée directement. Les six intercommunalités sont estimées à partir de la composition de leurs actifs par catégorie sociale et secteur d’activité (voir la méthode)." />
        <CarteSvg vue="territoires" className="mx-auto mt-2 h-auto w-[150mm]" />
        <div className="mt-2 text-[9.5pt]"><Barres label="Part fortement exposée par territoire" lignes={terrs.map((t) => ({ nom: t.nom, valeur: t.forte }))} /></div>
      </Feuille>

      <Feuille n={++n}>
        <Entete kicker="Les métiers" titre="Bureau, gestion, informatique." chapo="Les douze métiers qui comptent le plus d’actifs fortement exposés en Île-de-France." />
        <table className="mt-5 w-full text-left text-[9pt]">
          <thead className="text-muted"><tr><th className="py-1 font-medium">Métier (nomenclature INSEE)</th><th className="py-1 text-right font-medium">Actifs</th><th className="py-1 text-right font-medium">Part forte</th></tr></thead>
          <tbody>{etude.metiers_idf.map((m) => (
            <tr key={m.code} className="border-t border-line align-top"><td className="py-1.5 pr-3">{m.libelle}</td><td className="py-1.5 text-right font-mono">{nb(m.emploi)}</td><td className="py-1.5 text-right font-mono">{pct(m.forte, 0)}</td></tr>
          ))}</tbody>
        </table>
        <h3 className="mt-7">Par grande catégorie socioprofessionnelle</h3>
        <div className="mt-3 text-[9pt]"><Barres reperes={false} max={0.75} label="Part fortement exposée par catégorie" lignes={[...etude.familles_idf].sort((a, b) => b.forte - a.forte).map((f) => ({ nom: CS_COURT[f.code] ?? f.libelle, valeur: f.forte }))} /></div>
        <p className="mt-3 text-[8.5pt] text-muted">« Part forte » : part du métier qui correspond, dans la nomenclature internationale, à des métiers classés aux niveaux 3 ou 4 par l’OIT.</p>
      </Feuille>

      {[...etude.territoires].map((t) => (
        <Feuille key={t.slug} n={++n}><FicheCorps t={t} /></Feuille>
      ))}

      <Feuille n={++n}>
        <Entete kicker="Recommandations" titre="Six pistes d’action pour les décideurs locaux." />
        <div className="mt-8 grid grid-cols-2 gap-x-9 gap-y-7">
          {recommandations.map(([t, x], i) => (
            <div key={t}><p className="font-mono text-[8.5pt] text-blue">0{i + 1}</p><h3 className="mt-1.5">{t}</h3><p className="mt-1.5 text-[9.5pt] leading-relaxed text-ink-2">{x}</p></div>
          ))}
        </div>
        <div className="mt-auto rounded-xl bg-ground-alt p-5 text-[9.5pt] leading-relaxed text-ink-2">
          <p><strong className="text-ink">Aller plus loin.</strong> Le diagnostic territorial de l’{site.name} ajoute les emplois implantés sur le territoire, les besoins de recrutement des entreprises, les compétences à développer et un plan d’action chiffré. Contact&nbsp;: {site.url.replace('https://', '')}/contact</p>
        </div>
      </Feuille>

      <Feuille n={++n}>
        <Entete kicker="Méthode" titre="Comment les chiffres sont calculés." />
        <div className="mt-6 space-y-3.5 text-[9.5pt] leading-relaxed text-ink-2">
          <p><strong className="text-ink">1. L’exposition des métiers.</strong> Scores de l’OIT (document de travail n° 140, 2025) pour les 427 métiers ISCO-08 à quatre chiffres. Six codes « non classés ailleurs » absents de la base reçoivent la moyenne de leur groupe à trois chiffres&nbsp;; les militaires (moins de 1&nbsp;% des actifs) sont exclus.</p>
          <p><strong className="text-ink">2. Le passage aux métiers français.</strong> Matrice probabiliste de l’INSEE entre les 311 professions PCS 2020 et ISCO-08 (enquête Emploi 2021-2023). Pour chaque profession&nbsp;: score moyen pondéré et part de la profession correspondant à des métiers des niveaux 3 ou 4.</p>
          <p><strong className="text-ink">3. Les actifs.</strong> Recensement de la population 2022, fichier détail « Individus localisés à la région »&nbsp;: actifs occupés, métier détaillé, département de résidence, pondérés. Tous les départements franciliens y sont identifiés.</p>
          <p><strong className="text-ink">4. Les intercommunalités.</strong> Le métier détaillé n’étant pas diffusé sous le département, on utilise le fichier « Individus localisés au canton-ou-ville » (commune de résidence, groupe socioprofessionnel, secteur d’activité en 17 postes). Pour chaque croisement département × groupe × secteur, on calcule l’exposition moyenne dans le premier fichier, puis on l’applique aux effectifs de chaque commune du territoire. Les communes non découpées en IRIS (les plus petites) ne sont pas identifiées et sont exclues&nbsp;: la couverture est indiquée sur chaque fiche. Composition des territoires au 1<sup>er</sup> janvier 2024.</p>
          <p><strong className="text-ink">5. Test.</strong> Chaque département a été estimé par la même méthode à partir des seules moyennes régionales, puis comparé à sa mesure directe&nbsp;: l’écart maximal est de {(etude.validation.ecart_max * 100).toLocaleString('fr-FR')} point.</p>
        </div>
        <table className="mt-5 w-full text-left text-[9pt]">
          <thead className="text-muted"><tr><th className="py-1 font-medium">Département</th><th className="py-1 text-right font-medium">Mesure</th><th className="py-1 text-right font-medium">Estimation</th></tr></thead>
          <tbody>{etude.validation.departements.map((d) => <tr key={d.code} className="border-t border-line"><td className="py-1">{d.nom}</td><td className="py-1 text-right font-mono">{pct(d.mesure)}</td><td className="py-1 text-right font-mono">{pct(d.estimation)}</td></tr>)}</tbody>
        </table>
      </Feuille>

      <Feuille n={++n}>
        <Entete kicker="Limites et sources" titre="Ce que l’étude ne dit pas." />
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[9.5pt] leading-relaxed text-ink-2">{limites.map((l) => <li key={l}>{l}</li>)}</ul>
        <h3 className="mt-8">Sources</h3>
        <ol className="mt-3 space-y-2 text-[8.5pt] leading-relaxed text-ink-2">
          {sources.map((s, i) => <li key={s.url} className="flex gap-3"><span className="font-mono text-muted">[{i + 1}]</span><span>{s.libelle}. <span className="break-all text-blue-deep">{s.url.replace(/^https?:\/\//, '')}</span></span></li>)}
        </ol>
        <p className="mt-auto text-[8pt] leading-relaxed text-muted">Adaptation de travaux de l’Organisation internationale du travail (OIT), sous licence CC BY 4.0. Cette adaptation n’a pas été préparée, revue ni approuvée par l’OIT et ne doit pas être considérée comme une adaptation officielle ; l’OIT décline toute responsabilité quant à son contenu. Données de l’INSEE et de l’IGN sous Licence ouverte. © {site.name}, {etude.millesime.toLowerCase()}. Reproduction autorisée avec mention de la source.</p>
      </Feuille>
    </main>
  );
}
