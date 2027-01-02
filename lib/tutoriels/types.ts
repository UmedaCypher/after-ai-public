import type { Block } from '@/lib/courses/types';

/**
 * Tutoriels gratuits de l'Académie : un outil, un résultat à refaire chez soi.
 * Ils vivent hors du catalogue (lib/catalogue.ts) : ni prix, ni demande d'accès, ni attestation.
 * Un tutoriel s'arrête au premier usage utile d'UN outil ; les montages à plusieurs outils sont des formations.
 */
export type TutoBlock =
  | Block
  /** Capture d'écran réelle de l'outil, rangée dans public/tutoriels/. */
  | { t: 'capture'; src: string; alt: string; caption: string; width: number; height: number }
  /** Fichier d'entraînement à télécharger (données fictives). */
  | { t: 'fichier'; href: string; nom: string; text: string };

export interface Etape { titre: string; blocks: TutoBlock[] }

export type FamilleTuto = 'assistants' | 'automatiser' | 'agents' | 'local';

export interface Tutoriel {
  slug: string;
  outil: string;
  editeur: string;
  famille: FamilleTuto;
  /** Titre de la page : le résultat obtenu, pas le nom de l'outil seul. */
  titre: string;
  /** 44 caractères au plus (le site ajoute « · Institut 1801 »). */
  seoTitle: string;
  seoDescription: string;
  resume: string;
  minutes: number;
  /** Une phrase courte, affichée dans la liste : ce qu'il faut avoir. */
  acces: string;
  besoin: string[];
  etapes: Etape[];
  /** Ce que deviennent vos données, d'après les documents de l'éditeur. */
  donnees: string[];
  blocages: { q: string; a: string }[];
  /** Modules de l'Académie pour aller plus loin (slugs de la bibliothèque). */
  suite: string[];
  sources: { label: string; url: string }[];
  /** Comment le contenu a été contrôlé, affiché tel quel. */
  controle: string;
  updated: string;
}
