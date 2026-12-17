/**
 * Étude n° 1 de l'Observatoire : « IA et emploi en Île-de-France ».
 * Les chiffres viennent de data.json, produit par scripts/etude-idf/ (voir son README) :
 * aucun chiffre de cette étude ne doit être saisi à la main.
 */
import data from './data.json';

export interface Bloc { emploi: number; score: number; forte: number; exposes: number }
export interface Metier { code: string; libelle: string; emploi: number; forte: number }
export interface Departement extends Bloc { code: string; nom: string; femmes: number; hommes: number; metiers: Metier[]; mesure: 'directe' }
export interface Territoire extends Bloc {
  slug: string; nom: string; type: string; communes: number; population: number; couverture: number;
  mesure: 'directe' | 'estimation'; metiers: Metier[]; departements: string[];
}

export const etude = data as unknown as {
  titre: string; millesime: string;
  france: Bloc; idf: Bloc;
  sexe_idf: { hommes: Bloc; femmes: Bloc }; sexe_france: { hommes: Bloc; femmes: Bloc };
  regions: (Bloc & { code: string; nom: string })[];
  departements: Departement[];
  territoires: Territoire[];
  metiers_idf: Metier[];
  familles_idf: (Metier & { part_des_exposes: number })[];
  validation: { ecart_max: number; departements: { code: string; nom: string; mesure: number; estimation: number }[] };
  carte: {
    largeur: number; hauteur: number; cadre: [number, number, number, number];
    departements: { code: string; d: string; cx: number; cy: number }[];
    territoires: { slug: string; d: string; cx: number; cy: number }[];
  };
};

export const ETUDE_PATH = '/observatoire/ia-emploi-ile-de-france/';
export const RAPPORT_PDF = '/rapports/institut1801-ia-emploi-ile-de-france.pdf';
export const fichePdf = (slug: string) => `/rapports/institut1801-fiche-${slug}.pdf`;

/** 0,199 → « 19,9 % » */
export const pct = (x: number, digits = 1) => `${(x * 100).toLocaleString('fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits })} %`;
/** Effectifs arrondis : 1 077 200 → « 1 077 200 » ; avec `approx`, « ≈ 79 200 » */
export const nb = (x: number) => x.toLocaleString('fr-FR');
/** Écart en points : 0,021 → « +2,1 pts » */
export const pts = (x: number) => `${x >= 0 ? '+' : '−'}${Math.abs(x * 100).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} pt${Math.abs(x * 100) >= 2 ? 's' : ''}`;

export const getTerritoire = (slug: string) => etude.territoires.find((t) => t.slug === slug);

/** Libellés INSEE en minuscules initiales pour les phrases (« secrétaires, employés de la bureautique »). */
export const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Rang d'un territoire étudié (1 = le plus exposé) parmi les 7. */
export function rang(slug: string) {
  const sorted = [...etude.territoires].sort((a, b) => b.forte - a.forte);
  return sorted.findIndex((t) => t.slug === slug) + 1;
}

/** Échelle séquentielle bleue (une teinte, clair → foncé) pour la carte : 5 classes. */
export const RAMP = ['#d3dfff', '#a8c0ff', '#7499ff', '#3f6ff0', '#1d47c4'];
export function classe(x: number, min = 0.16, max = 0.24) {
  const i = Math.floor(((x - min) / (max - min)) * RAMP.length);
  return Math.max(0, Math.min(RAMP.length - 1, i));
}
export const BORNES = [0.16, 0.176, 0.192, 0.208, 0.224, 0.24];

export const sources = [
  { libelle: 'OIT, Gmyrek P. et al., « Generative AI and Jobs: A Refined Global Index of Occupational Exposure », document de travail n° 140, mai 2025 (CC BY 4.0)', url: 'https://doi.org/10.54394/HETP0387' },
  { libelle: 'OIT, communiqué « One in four jobs at risk of being transformed by GenAI », 20 mai 2025', url: 'https://www.ilo.org/resource/news/one-four-jobs-risk-being-transformed-genai-new-ilo%E2%80%93nask-global-index-shows' },
  { libelle: 'Scores par tâche et par métier (ISCO-08), dépôt de données des auteurs', url: 'https://github.com/pgmyrek/2025_GenAI_scores_ISCO08' },
  { libelle: 'INSEE, matrice de passage PCS 2020 → ISCO-08 (Enquête Emploi 2021-2023), décembre 2024', url: 'https://www.insee.fr/fr/information/8292892' },
  { libelle: 'INSEE, recensement de la population 2022, fichier détail « Individus localisés à la région » (métier détaillé)', url: 'https://www.insee.fr/fr/statistiques/8590183' },
  { libelle: 'INSEE, recensement de la population 2022, fichier détail « Individus localisés au canton-ou-ville »', url: 'https://www.insee.fr/fr/statistiques/8647104' },
  { libelle: 'INSEE, composition des EPT et EPCI au 1er janvier 2024 ; populations légales 2022', url: 'https://www.insee.fr/fr/information/2510634' },
  { libelle: 'IGN, Admin Express (contours communaux), via le projet france-geojson (Licence ouverte)', url: 'https://github.com/gregoiredavid/france-geojson' },
];

/** Libellés courts des catégories socioprofessionnelles (PCS 2020, niveau 2) pour les graphiques. */
export const CS_COURT: Record<string, string> = {
  '31': 'Professions libérales', '33': 'Cadres de la fonction publique', '35': 'Information, arts et spectacles',
  '37': 'Cadres administratifs et commerciaux d’entreprise', '38': 'Ingénieurs et cadres techniques d’entreprise',
  '45': 'Prof. intermédiaires de la fonction publique', '46': 'Prof. intermédiaires administratives et commerciales',
  '52': 'Employés de la fonction publique', '54': 'Employés administratifs d’entreprise',
};
