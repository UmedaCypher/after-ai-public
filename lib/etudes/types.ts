/**
 * Modèle d'une étude du pôle Territoires.
 *
 * Une étude est enregistrée comme des données (blocs, chiffres, sources), jamais comme un fichier :
 * la page de lecture, le PDF (impression A4) et le diaporama PPTX sont trois rendus des mêmes données.
 * Toutes les études suivent la même trame en huit blocs ; seuls le portrait, les zooms et la capacité
 * d'adaptation changent vraiment d'un gabarit à l'autre.
 */

export type Gabarit = 'diagnostic-territorial' | 'filiere' | 'metiers-competences' | 'agents-publics';

export const gabaritLabel: Record<Gabarit, string> = {
  'diagnostic-territorial': 'Diagnostic territorial',
  filiere: 'Étude filière',
  'metiers-competences': 'Étude métiers et compétences',
  'agents-publics': 'Étude agents publics',
};

/** Clé d'une source de la bibliographie de l'étude ; chaque chiffre en cite au moins une. */
export type SourceRef = string;

export interface Source { id: SourceRef; titre: string; editeur: string; annee: number; url?: string }

export interface Chiffre { valeur: string; libelle: string; source: SourceRef[] }

/** Trois niveaux d'exposition, inspirés des gradients de l'OIT (2025). */
export type Niveau = 'transforme' | 'augmente' | 'peu-expose';

export const niveauLabel: Record<Niveau, string> = {
  transforme: 'Fortement transformés',
  augmente: 'Augmentés par l’IA',
  'peu-expose': 'Peu exposés',
};

export interface LigneMetier { metier: string; emplois: number; niveau: Niveau; tendance: string }

export interface Zoom {
  titre: string;
  emplois: number;
  niveau: Niveau;
  constat: string;
  taches: { change: string[]; reste: string[] };
  competences: string[];
  passerelles: string[];
}

export interface Action { titre: string; detail: string; pilote: string; delai: string; cout: string; priorite: 1 | 2 | 3 }

export interface Scenario { nom: string; hypothese: string; transformes2030: number; augmentes2030: number }

export interface Etude {
  slug: string;
  gabarit: Gabarit;
  titre: string;
  sousTitre: string;
  commanditaire: string;
  perimetre: { nom: string; type: string; code?: string; population: number; emplois: number };
  date: string;      // AAAA-MM-JJ
  version: string;
  /** true tant que les chiffres sont fictifs : un bandeau l'indique sur chaque page. */
  exemple?: boolean;

  synthese: { chiffres: Chiffre[]; messages: string[]; recommandations: string[] };
  contexte: { paragraphes: string[]; chiffres: Chiffre[] };
  portrait: {
    texte: string;
    secteurs: { nom: string; emplois: number }[];
    indicateurs: Chiffre[];
    source: SourceRef[];
  };
  exposition: {
    texte: string;
    repartition: Record<Niveau, number>; // nombre d'emplois
    metiers: LigneMetier[];
    source: SourceRef[];
  };
  zooms: Zoom[];
  adaptation: { publics: { nom: string; constat: string }[]; acteurs: string[]; texte: string };
  scenarios: { texte: string; liste: Scenario[] };
  plan: { texte: string; actions: Action[] };
  methode: string[];
  limites: string[];
  sources: Source[];
}
