import { etude, sources, pct } from '@/lib/etudes-idf';

const { idf, france, sexe_idf } = etude;
const nbExposesIdf = Math.round((idf.emploi * idf.forte) / 10000) * 10000;
const deps = [...etude.departements].sort((a, b) => b.forte - a.forte);
const terrs = [...etude.territoires].sort((a, b) => b.forte - a.forte);
const regions = [...etude.regions].sort((a, b) => b.forte - a.forte);
const autresMax = regions.filter((r) => r.code !== '11')[0];
const autresMin = regions[regions.length - 1];
const admin = etude.familles_idf.find((f) => f.code === '54')!;
const ptsTxt = (x: number) => `${(x * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} points`;
const millions = (x: number) => (x / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 2 });

export const essentiel = [
  <>En Île-de-France, <strong>{pct(idf.forte)}</strong> des actifs occupés, soit environ {millions(nbExposesIdf)} million de personnes, exercent un métier fortement exposé à l’IA générative. C’est la part la plus élevée des régions françaises (France&nbsp;: {pct(france.forte)}).</>,
  <>D’un département à l’autre, l’écart atteint {ptsTxt(deps[0].forte - deps[deps.length - 1].forte)}&nbsp;: {pct(deps[0].forte)} dans les {deps[0].nom}, {pct(deps[deps.length - 1].forte)} en {deps[deps.length - 1].nom}.</>,
  <>Parmi les territoires étudiés, {terrs[0].nom} ({pct(terrs[0].forte)}) et {terrs[1].nom} ({pct(terrs[1].forte)}) sont les plus exposés, {terrs[terrs.length - 1].nom} ({pct(terrs[terrs.length - 1].forte)}) le moins.</>,
  <>Les femmes sont plus exposées que les hommes&nbsp;: {pct(sexe_idf.femmes.forte)} contre {pct(sexe_idf.hommes.forte)} en Île-de-France.</>,
  <>L’exposition se concentre dans les fonctions administratives, comptables, commerciales et informatiques&nbsp;: {pct(admin.forte, 0)} des employés administratifs d’entreprise exercent un métier fortement exposé.</>,
];

export const recommandations = [
  ['Commencer par les fonctions administratives', 'Secrétariat, accueil, gestion, comptabilité : ce sont les métiers les plus exposés. Ils sont prioritaires pour les actions de formation et d’accompagnement.'],
  ['Regarder la collectivité comme employeur', 'Les employés administratifs de la fonction publique figurent parmi les métiers les plus exposés. Former les agents est une action à portée immédiate, avant même les habitants.'],
  ['Prendre en compte l’écart entre femmes et hommes', 'Les femmes représentent la majorité des actifs fortement exposés de la région. Les dispositifs de formation et de reconversion doivent les atteindre en priorité.'],
  ['Accompagner les TPE et PME du territoire', 'Les petites structures n’ont souvent ni service RH ni direction des systèmes d’information pour organiser ces changements. Sensibilisation, diagnostics courts et retours d’expérience locaux.'],
  ['Ne pas confondre faible exposition et absence d’enjeu', 'Un territoire moins exposé compte davantage de métiers manuels et de services à la personne. L’enjeu y est l’accès aux compétences numériques, pour ne pas creuser l’écart avec les territoires voisins.'],
  ['Mesurer dans la durée', 'Suivre l’évolution des offres d’emploi, des besoins de recrutement et des demandes de formation sur le territoire, et mettre à jour ce diagnostic chaque année.'],
];


export const chiffres = { deps, terrs, regions, autresMax, autresMin, ptsTxt, nbExposesIdf, millions };


/** Les trois notions à ne pas confondre, reprises sur la page de l'étude, les fiches et le rapport. */
export const notions = [
  ['Exposition', 'Ce que l’étude mesure. Une part importante des tâches du métier pourrait, techniquement, être réalisée ou accélérée par l’IA générative actuelle. C’est un potentiel, évalué tâche par tâche.'],
  ['Automatisation effective', 'Ce qui se passe réellement dans les organisations. Elle dépend du coût, de l’organisation du travail, de la réglementation, de la confiance et des choix de l’employeur. Elle n’est pas mesurée ici.'],
  ['Disparition d’emplois', 'Une conséquence possible, ni certaine ni majoritaire. Selon l’OIT, la plupart des emplois exposés devraient être transformés plutôt que remplacés. Cette étude ne prévoit aucune suppression d’emploi.'],
] as const;

/** Définition des niveaux de l'OIT (document de travail n° 140, tableau 5), traduite. */
export const gradients = [
  ['Niveau 4', 'Exposition la plus élevée, homogène : la plupart des tâches du métier sont fortement exposées.'],
  ['Niveau 3', 'Exposition importante : la majorité des tâches est exposée, quelques-unes beaucoup moins.'],
  ['Niveau 2', 'Exposition modérée : un mélange de tâches exposées et non exposées.'],
  ['Niveau 1', 'Exposition faible du métier, mais quelques tâches très exposées.'],
] as const;

export const limites = [
  'Les scores de l’OIT sont mondiaux : ils décrivent les tâches d’un métier, pas la façon dont il s’exerce en Île-de-France.',
  'Le passage des métiers français (PCS 2020) à la nomenclature internationale (ISCO-08) est probabiliste : un métier français peut correspondre à plusieurs métiers internationaux.',
  'L’emploi est mesuré au lieu de résidence (recensement 2022) : on décrit les actifs qui habitent le territoire, pas les emplois qui y sont implantés.',
  'Pour les intercommunalités, le métier détaillé n’est pas diffusé : leur profil est estimé (voir la méthode). Les métiers cités pour elles sont des estimations.',
  'Six métiers internationaux « non classés ailleurs » absents de la base de l’OIT reçoivent la moyenne de leur groupe ; les militaires (moins de 1 % des actifs) sont exclus.',
  'L’IA générative progresse vite : ces résultats décrivent les capacités évaluées en 2025 et seront mis à jour.',
];

export function SourcesList() {
  return (
    <ol className="space-y-2.5 text-[14px] leading-relaxed text-ink-2">
      {sources.map((s, i) => (
        <li key={s.url} className="flex gap-3">
          <span className="font-mono text-[12.5px] text-muted">[{i + 1}]</span>
          <span>{s.libelle}. <a href={s.url} className="break-all text-blue-deep underline decoration-blue/30 underline-offset-2 hover:decoration-blue" rel="noopener">{s.url.replace(/^https?:\/\//, '')}</a></span>
        </li>
      ))}
    </ol>
  );
}

export function Validation() {
  const v = etude.validation;
  return (
    <table className="w-full text-left text-[14px]">
      <caption className="mb-3 text-left text-[13.5px] text-muted">Test de l’estimation : chaque département estimé à partir des seules moyennes régionales, comparé à sa mesure directe (part fortement exposée).</caption>
      <thead className="text-muted"><tr><th className="py-1.5 font-medium">Département</th><th className="py-1.5 text-right font-medium">Mesure</th><th className="py-1.5 text-right font-medium">Estimation</th></tr></thead>
      <tbody>
        {v.departements.map((d) => (
          <tr key={d.code} className="border-t border-line"><td className="py-1.5">{d.nom}</td><td className="py-1.5 text-right font-mono">{pct(d.mesure)}</td><td className="py-1.5 text-right font-mono">{pct(d.estimation)}</td></tr>
        ))}
      </tbody>
    </table>
  );
}
