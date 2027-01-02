import type { Course } from './types';
import { course } from './formations';

/** Formations avancées par métier : deux ou trois cas de travail réels (série A), puis les modules transversaux utiles. Fiches : lib/catalogue-metiers.ts. */
export const iaGraphistes = course({
  slug: 'ia-graphistes', title: 'L’IA pour les graphistes : cas avancés', level: 'Avancé',
  summary: 'Décliner une campagne en série, livrer une image générée que l’imprimeur accepte, et garder la main sur la marque.',
  audience: 'Graphistes, directeurs artistiques, maquettistes, en agence, en studio ou indépendants.',
  outcomes: ['Ramener une liste de formats à quelques gabarits', 'Produire des déclinaisons par fusion de données', 'Calculer et tenir la résolution d’une image générée', 'Prévoir les droits et informer le client'],
  slugs: ['graphiste-decliner-une-campagne', 'graphiste-image-generee-fichier-imprimable', 'combiner-plusieurs-outils', 'former-l-ia-a-une-tache'],
});

export const iaPhotographes = course({
  slug: 'ia-photographes', title: 'L’IA pour les photographes : cas avancés', level: 'Avancé',
  summary: 'Trier un reportage sans perdre la bonne image, générer un décor sans toucher au produit, et savoir ce qui est permis.',
  audience: 'Photographes de reportage, de mariage, d’entreprise et de produit, retoucheurs, iconographes.',
  outcomes: ['Mesurer ce qu’un tri assisté écarte à tort', 'Retoucher par scène de lumière', 'Installer un produit réel dans un décor généré', 'Prouver que le produit n’a pas été modifié'],
  slugs: ['photographe-trier-un-reportage', 'photographe-produit-decor-genere', 'former-l-ia-a-une-tache'],
});

export const iaDesignersUx = course({
  slug: 'ia-designers-ux', title: 'L’IA pour les designers UX et UI : cas avancés', level: 'Avancé',
  summary: 'Analyser des entretiens avec une trace jusqu’au verbatim, et prototyper avec son propre design system.',
  audience: 'Designers UX et UI, product designers, chercheurs UX, responsables de design system.',
  outcomes: ['Faire coder des entretiens et contrôler le codage', 'Écrire un constat vérifiable, contre-exemples compris', 'Obtenir un prototype qui réutilise vos composants', 'Contrôler l’accessibilité et les états d’un écran généré'],
  slugs: ['ux-analyser-des-entretiens', 'ux-prototyper-avec-son-design-system', 'connecteurs-brancher-l-ia-sur-ses-outils', 'former-l-ia-a-une-tache'],
});

export const iaMonteurs = course({
  slug: 'ia-monteurs-video', title: 'L’IA pour les monteurs et vidéastes : cas avancés', level: 'Avancé',
  summary: 'Dérusher par la transcription sans trahir les propos, choisir ce qui peut être généré, enchaîner ses outils.',
  audience: 'Monteurs, vidéastes, journalistes reporters d’images, responsables de contenus vidéo.',
  outcomes: ['Construire un ours à partir des transcriptions', 'Repérer une coupe qui change le sens', 'Fixer les limites des images et des voix générées', 'Organiser une chaîne d’outils avec des points de contrôle'],
  slugs: ['monteur-derusher-par-la-transcription', 'combiner-plusieurs-outils', 'former-l-ia-a-une-tache'],
});

export const iaDeveloppeursAvances = course({
  slug: 'ia-developpeurs-cas-avances', title: 'L’IA pour les développeurs : cas avancés', level: 'Avancé',
  summary: 'Refondre un code hérité sans changer un centime, prouver qu’une fonction IA marche, mener l’enquête sur un incident.',
  audience: 'Développeurs en poste, responsables techniques, ingénieurs qualité logicielle.',
  outcomes: ['Figer un comportement par des tests de caractérisation', 'Comparer deux implémentations sur des milliers de cas', 'Construire une évaluation et un seuil de mise en production', 'Conduire une enquête d’incident par élimination'],
  slugs: ['dev-reprendre-un-code-herite', 'dev-evaluer-une-fonction-ia', 'dev-enqueter-sur-un-incident', 'former-l-ia-a-une-tache'],
});

export const iaIngenieurs = course({
  slug: 'ia-ingenieurs', title: 'L’IA pour les ingénieurs : cas avancés', level: 'Avancé',
  summary: 'Du cahier des charges aux exigences, du fichier d’essai au chiffre signé, de la fonction à l’AMDEC.',
  audience: 'Ingénieurs systèmes, mécanique, méthodes, essais et qualité, techniciens de bureau d’études.',
  outcomes: ['Extraire et réécrire des exigences vérifiables', 'Trouver une contradiction par un calcul d’ordre de grandeur', 'Valider un script de dépouillement d’essai', 'Préparer une AMDEC utile et laisser le groupe coter'],
  slugs: ['ingenieur-du-cahier-des-charges-aux-exigences', 'ingenieur-depouiller-un-essai', 'ingenieur-preparer-une-amdec', 'former-l-ia-a-une-tache'],
});

export const iaChercheurs = course({
  slug: 'ia-chercheurs', title: 'L’IA pour les chercheurs : cas avancés', level: 'Avancé',
  summary: 'Trier la littérature et mesurer ce que l’on perd, analyser sans se tromper de n, publier dans les règles.',
  audience: 'Doctorants, chercheurs, enseignants-chercheurs, ingénieurs de recherche, chargés d’études.',
  outcomes: ['Mesurer le rappel d’un tri assisté', 'Identifier l’unité expérimentale de son étude', 'Contrôler une bibliographie en trois niveaux', 'Connaître les règles de l’ICMJE et de l’ANR'],
  slugs: ['chercheur-revue-de-litterature', 'chercheur-analyser-ses-donnees', 'chercheur-ecrire-et-evaluer'],
});

export const formationsMetiers: Course[] = [iaGraphistes, iaPhotographes, iaDesignersUx, iaMonteurs, iaDeveloppeursAvances, iaIngenieurs, iaChercheurs];
