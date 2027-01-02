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
  summary: 'Dérusher par la transcription sans trahir les propos, sous-titrer pour être lu, enchaîner ses outils.',
  audience: 'Monteurs, vidéastes, journalistes reporters d’images, responsables de contenus vidéo.',
  outcomes: ['Construire un ours à partir des transcriptions', 'Repérer une coupe qui change le sens', 'Contrôler la vitesse de lecture de tous les sous-titres', 'Fixer les limites des images et des voix générées', 'Organiser une chaîne d’outils avec des points de contrôle'],
  slugs: ['monteur-derusher-par-la-transcription', 'monteur-sous-titrer-pour-etre-lu', 'combiner-plusieurs-outils', 'former-l-ia-a-une-tache'],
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

export const iaAnalystesDonnees = course({
  slug: 'ia-analystes-donnees', title: 'L’IA pour les analystes de données : cas avancés', level: 'Avancé',
  summary: 'Expliquer une variation par le calcul, et démasquer la requête qui s’exécute mais donne un chiffre faux.',
  audience: 'Analystes de données, contrôleurs de gestion, chargés d’études, responsables de tableaux de bord.',
  outcomes: ['Séparer effet de structure et effet de taux', 'Détecter une jointure qui multiplie les lignes', 'Ajouter à une requête des contrôles qui peuvent échouer', 'Rédiger une note qui sépare le calculé du probable'],
  slugs: ['analyste-expliquer-une-variation', 'analyste-verifier-une-requete-generee', 'former-l-ia-a-une-tache'],
});

export const iaArchitectureTravaux = course({
  slug: 'ia-architecture-travaux', title: 'L’IA pour l’architecture et les travaux : cas avancés', level: 'Avancé',
  summary: 'Tester un gabarit contre un règlement d’urbanisme, et comparer des devis qui ne chiffrent pas la même chose.',
  audience: 'Architectes, maîtres d’œuvre, économistes de la construction, conducteurs de travaux.',
  outcomes: ['Extraire des règles d’urbanisme avec leur article', 'Confronter un gabarit à toutes les règles à la fois', 'Ramener des offres au même périmètre', 'Rédiger un constat de chantier utilisable'],
  slugs: ['architecte-du-reglement-au-gabarit', 'conducteur-de-travaux-comparer-des-devis', 'former-l-ia-a-une-tache'],
});

export const iaJournalistes = course({
  slug: 'ia-journalistes', title: 'L’IA pour les journalistes : cas avancés', level: 'Avancé',
  summary: 'Trouver l’information dans 1 400 pages et la prouver, vérifier une image quand elle peut être générée.',
  audience: 'Journalistes, documentalistes, chargés de veille, équipes de vérification.',
  outcomes: ['Interroger un lot de documents en exigeant la page', 'Protéger une source avant de choisir un outil', 'Vérifier origine, lieu, date et intégrité d’une image', 'Formuler un résultat incertain'],
  slugs: ['journaliste-enqueter-dans-des-documents', 'journaliste-verifier-une-image', 'former-l-ia-a-une-tache'],
});

export const iaTraducteurs = course({
  slug: 'ia-traducteurs', title: 'L’IA pour les traducteurs : cas avancés', level: 'Avancé',
  summary: 'Post-éditer un texte fluide sans rater l’erreur grave, et tenir une terminologie sur 80 000 mots.',
  audience: 'Traducteurs, réviseurs, terminologues, responsables de projets de localisation.',
  outcomes: ['Trouver les erreurs de sens que la fluidité dissimule', 'Classer les erreurs par type et par gravité', 'Construire un glossaire avec ses exceptions', 'Argumenter un devis de post-édition'],
  slugs: ['traducteur-post-editer-sans-rater-l-erreur', 'traducteur-tenir-la-terminologie', 'former-l-ia-a-une-tache'],
});

export const iaFormateurs = course({
  slug: 'ia-formateurs', title: 'L’IA pour les formateurs : cas avancés', level: 'Avancé',
  summary: 'Concevoir à partir du geste attendu, entraîner avec un client simulé, mesurer la fiabilité d’une correction par IA.',
  audience: 'Formateurs, enseignants, responsables pédagogiques, organismes de formation.',
  outcomes: ['Écrire des objectifs que l’on peut observer', 'Créer un interlocuteur simulé qui résiste', 'Mesurer l’accord entre deux corrections', 'Concevoir des épreuves qui montrent le raisonnement'],
  slugs: ['formateur-concevoir-a-partir-du-geste', 'formateur-corriger-avec-une-ia', 'former-l-ia-a-une-tache'],
});

export const formationsMetiers: Course[] = [iaGraphistes, iaPhotographes, iaDesignersUx, iaMonteurs, iaDeveloppeursAvances, iaIngenieurs, iaChercheurs,
  iaAnalystesDonnees, iaArchitectureTravaux, iaJournalistes, iaTraducteurs, iaFormateurs];
