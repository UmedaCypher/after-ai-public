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
  | { t: 'callout'; tone: 'info' | 'tip' | 'warn'; title: string; text: string; /** Liens sous le texte, vers d'autres pages du site. */ liens?: { label: string; href: string }[] }
  | { t: 'prompt'; title: string; text: string }
  | { t: 'compare'; bad: { label: string; text: string }; good: { label: string; text: string } }
  | { t: 'cards'; items: { title: string; text: string; /** Vignette animée au-dessus du titre (components/course/visuels/Vignette.tsx). */ illus?: VignetteName }[] }
  /** `mark` : passage du message à surligner, ce que la relance a changé. Doit figurer tel quel dans `text`. */
  | { t: 'chat'; messages: { role: 'user' | 'ai'; text: string; mark?: string[] }[] }
  | { t: 'keypoints'; items: string[] }
  /** Tableau de travail (grille, matrice, relevé). La première colonne sert d'en-tête de ligne. */
  | { t: 'table'; title: string; head: string[]; rows: string[][]; note?: string }
  /** Code ou données à copier : les retours à la ligne et l'indentation sont conservés. */
  | { t: 'code'; title: string; text: string }
  /** Capture ou document produit par le montage du module. Fichier dans public/academie/. `alt` décrit ce qu'il montre ; `minWidth` : largeur sous laquelle l'image défile au lieu de rapetisser. */
  | { t: 'image'; src: string; alt: string; caption: string; width: number; height: number; minWidth?: number }
  /** Situation réelle qui ouvre un module : qui, quoi, l'enjeu. */
  | { t: 'situation'; who: string; text: string; /** Scène animée au-dessus du texte (components/course/visuels/Scene.tsx). */ scene?: SceneName };

export type VignetteName =
  | 'modele' | 'assistant' | 'prompt' | 'invente' | 'contexte' // vocabulaire et limites
  | 'date' | 'jugement'
  | 'rediger' | 'resumer' | 'reformuler' | 'traduire' | 'idees' | 'expliquer'; // usages

export type SceneName = 'formulaires' | 'agent-paiement' | 'source-introuvable' | 'erreur-multipliee';

export type FlowIcon =
  | 'formulaire' | 'tableur' | 'ia' | 'humain' | 'envoi' | 'objectif' | 'plan' | 'action' | 'oeil' | 'document'
  | 'horloge' | 'agenda' | 'connecteur' | 'boucle' | 'skill' | 'image' | 'cube' | 'dossier' | 'message' | 'valide';

/**
 * Visuels qui expliquent : chacun montre un mécanisme et se manipule. Mode d'emploi : docs/visuels-formations.md.
 * `caption` dit en une phrase ce qu'il faut en retenir ; il est lu par « Écouter ce module ».
 */
export type VisualBlock =
  | {
      /** Circuit d'étapes parcouru pas à pas : automatisation, agent, méthode, boucle d'amélioration. 3 à 6 nœuds. */
      t: 'flow';
      title: string;
      caption?: string;
      /** `label` : deux mots au plus. `kind: 'humain'` distingue les étapes où une personne intervient. */
      nodes: { label: string; icon: FlowIcon; kind?: 'humain' }[];
      /**
       * Le parcours, dans l'ordre. `at` : indice du nœud ; on peut repasser par un nœud pour montrer une boucle.
       * `sample` : ce qui circule à ce moment. `gate` : le circuit s'arrête et attend que le lecteur clique.
       */
      steps: { at: number; text: string; sample?: string; gate?: string }[];
      /** Retour en arrière dessiné sous le circuit (from > to). */
      loop?: { from: number; to: number; label: string };
    }
  | {
      /** Une phrase se construit mot après mot ; le lecteur peut choisir une autre suite. Poids illustratifs. */
      t: 'predict';
      title: string;
      caption: string;
      start: string;
      /** Graphe des suites ; on part de 'debut'. Sans `next`, la phrase est finie. */
      tree: Record<string, { w: string; p: number; next?: string }[]>;
      end: string;
    }
  | {
      /** Une demande s'enrichit, le résultat change en face. */
      t: 'build';
      title: string;
      caption: string;
      base: string;
      parts: { label: string; text: string }[];
      resultLabel: string;
      /** Dessin qui se compose à la place du texte (il suit les parties dans l'ordre). */
      art?: 'affiche';
      /** `part` : indice de la partie qui transforme la ligne. */
      result: { part: number; before: string; after: string }[];
    }
  | {
      /** Un même document vu de deux façons (personne / agent, original / anonymisé). */
      t: 'views';
      title: string;
      caption: string;
      labels: [string, string];
      notes: [string, string];
      /** Un segment { a, b } change d'une vue à l'autre ; `a` vide = visible seulement dans la seconde. */
      lines: (string | { a: string; b: string })[][];
    }
  | {
      /** Un texte annoté, passage par passage. */
      t: 'anatomy';
      title: string;
      caption: string;
      segments: { text: string; label?: string; note?: string }[];
    }
  | {
      /** Des échéances datées. La position d'aujourd'hui est calculée dans le navigateur : rien à mettre à jour. */
      t: 'timeline';
      title: string;
      caption: string;
      /** `date` au format AAAA-MM-JJ, `when` tel qu'on l'affiche (« 2 août 2026 »). */
      events: { date: string; when: string; label: string; text: string }[];
    }
  | {
      /** Deux axes, quatre cases, des exemples à toucher. */
      t: 'matrix';
      title: string;
      caption: string;
      x: string;
      y: string;
      /** Cases : haut gauche, haut droite, bas gauche, bas droite. */
      zones: [string, string, string, string];
      /** x et y de 0 à 100. Sans coordonnées, le point est écarté avant même d'être placé. */
      points: { label: string; x?: number; y?: number; text: string }[];
      /** Libellé du filtre qui écarte les points sans coordonnées. */
      filter?: string;
    }
  | {
      /** Paliers empilés, du plus étroit au plus large (pyramide) ou couches d'égale largeur. */
      t: 'levels';
      title: string;
      caption: string;
      shape: 'pyramide' | 'couches';
      items: { label: string; text: string; sample?: string }[];
    }
  | {
      /** Un pourcentage publié, montré en points sur cent. Groupes emboîtés, du plus large au plus étroit. */
      t: 'share';
      title: string;
      caption: string;
      groups: { value: number; label: string; text: string }[];
      rest: string;
    }
  | {
      /** Quelques valeurs comparées, avec un seuil éventuel. */
      t: 'bars';
      title: string;
      caption: string;
      max: number;
      line?: { value: number; label: string };
      items: { label: string; value: number; display: string; text: string }[];
    }
  | {
      /** Un petit tableau : chaque formule allume les cellules qu'elle utilise et affiche son résultat. */
      t: 'sheet';
      title: string;
      caption: string;
      rows: string[][];
      formulas: { label: string; formula: string; cells: string[]; at: string; result: string; text: string }[];
    };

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
      /** Étiquette au-dessus du texte. Par défaut : « Réponse de l'assistant ». */
      label?: string;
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

export type Block = ReadBlock | VisualBlock | MediaBlock | ExerciseBlock;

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
