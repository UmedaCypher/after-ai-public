/**
 * Modèle de contenu de l'Académie.
 *
 * Un module est une brique autonome (10 à 20 min, un objectif, un exercice). Il vit dans la bibliothèque
 * (lib/courses/library.ts) et peut servir dans plusieurs formations. Une formation (Course) est une liste
 * ordonnée de modules. Un module validé une fois est reconnu dans toutes les formations qui le contiennent.
 * Feuille de route : codes S (socle), T (tâches), M (métiers), C (carrière), P (piloter).
 */

/** Blocs de lecture. */
export type ReadBlock =
  | { t: 'p'; text: string }
  | { t: 'h'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'callout'; tone: 'info' | 'tip' | 'warn'; title: string; text: string }
  | { t: 'prompt'; title: string; text: string }
  | { t: 'compare'; bad: { label: string; text: string }; good: { label: string; text: string } }
  | { t: 'cards'; items: { title: string; text: string }[] }
  | { t: 'chat'; messages: { role: 'user' | 'ai'; text: string }[] }
  | { t: 'keypoints'; items: string[] }
  /** Tableau de travail (grille, matrice, relevé). La première colonne sert d'en-tête de ligne. */
  | { t: 'table'; title: string; head: string[]; rows: string[][]; note?: string }
  /** Code ou données à copier : les retours à la ligne et l'indentation sont conservés. */
  | { t: 'code'; title: string; text: string }
  /** Situation réelle qui ouvre un module : qui, quoi, l'enjeu. */
  | { t: 'situation'; who: string; text: string };

/** Médias. Fichiers dans public/academie/ ou sur R2 ; vidéos longues sur Cloudflare Stream (embed). */
export type MediaBlock =
  | {
      t: 'audio';
      title: string;
      /** URL du fichier (mp3 ou m4a). */
      src: string;
      duration?: string;
      /** Transcription, un paragraphe par entrée (obligatoire pour l'accessibilité). */
      transcript: string[];
      /** Voix de synthèse : affiché à l'écoute, par transparence. */
      synthetic?: boolean;
    }
  | {
      t: 'video';
      title: string;
      /** Fichier mp4, ou */
      src?: string;
      /** page d'intégration (Cloudflare Stream, etc.). */
      embed?: string;
      poster?: string;
      /** Sous-titres WebVTT (français). */
      captions?: string;
      duration?: string;
      /** Chapitres : secondes depuis le début. */
      chapters?: { at: number; label: string }[];
      transcript?: string[];
      synthetic?: boolean;
    };

/** Exercices : pratiquer, pas seulement répondre à un QCM. */
export type ExerciseBlock =
  | {
      /** Ranger des cartes dans des colonnes. */
      t: 'sort';
      title: string;
      instructions: string;
      columns: string[];
      items: { text: string; col: number; why: string }[];
    }
  | {
      /** Repérer les passages faux d'un texte (une réponse d'IA, par exemple). */
      t: 'spot';
      title: string;
      instructions: string;
      /** Le texte, découpé en segments ; les segments faux portent l'explication. */
      segments: { text: string; wrong?: string }[];
      /** Ce qu'il fallait faire, une fois les erreurs trouvées. */
      lesson?: string;
    }
  | {
      /** Écrire ou réécrire, puis se comparer à une grille et à un modèle. */
      t: 'rewrite';
      title: string;
      instructions: string;
      start?: string;
      /** Critères de la grille ; les mots-clés permettent de repérer le critère dans le texte écrit. */
      criteria: { label: string; keywords?: string[] }[];
      model: string;
    }
  | {
      /** Mise en situation à embranchements. */
      t: 'scenario';
      title: string;
      start: string;
      steps: Record<string, { text: string; choices?: { label: string; next: string; feedback: string; good?: boolean }[] }>;
    }
  | {
      /** Exercice à faire dans son propre outil, avec une liste de contrôle. */
      t: 'checklist';
      title: string;
      instructions: string;
      items: string[];
    };

export type Block = ReadBlock | MediaBlock | ExerciseBlock;

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Module {
  /** Identifiant unique dans toute l'Académie (sert aussi dans l'URL et la progression). */
  slug: string;
  /** Code de la feuille de route (S1, T3, M10…). */
  code?: string;
  title: string;
  minutes: number;
  summary: string;
  objectives: string[];
  blocks: Block[];
  quiz: QuizQuestion[];
  /** Date de dernière vérification du contenu (AAAA-MM-JJ). */
  updated?: string;
}

/** Module annoncé dans une formation mais pas encore publié. */
export interface PlannedModule {
  code: string;
  title: string;
  minutes: number;
}

export interface Course {
  slug: string;
  title: string;
  level: string;
  duration: string;
  free: boolean;
  summary: string;
  audience: string;
  outcomes: string[];
  modules: Module[];
  /** Modules prévus, pas encore publiés : l'attestation reste fermée tant qu'il en reste. */
  upcoming?: PlannedModule[];
  /** Formation en préparation : pages accessibles par lien direct, non indexées, absentes du catalogue. */
  draft?: boolean;
}
