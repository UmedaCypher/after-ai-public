import type { Course } from './types';
import { pick } from './library';

/**
 * Formations assemblées à partir de la bibliothèque de modules (codes F de la feuille de route).
 * `draft: true` : formation accessible par lien direct, non référencée, en attendant l'ouverture du paiement.
 */
export const utiliserAuTravail: Course = {
  slug: 'utiliser-l-ia-au-travail',
  title: 'Utiliser l’IA au travail',
  level: 'Débutant',
  duration: '2 h 10',
  free: false,
  draft: true,
  summary: 'Le socle pour se servir d’un assistant IA chaque semaine, en sécurité : bien demander, vérifier, écrire, résumer.',
  audience: 'Salariés, agents publics et indépendants qui travaillent sur ordinateur, quel que soit leur métier.',
  outcomes: [
    'Rédiger des demandes claires et réutilisables',
    'Vérifier une réponse et repérer une hallucination',
    'Choisir un outil adapté à la confidentialité de ses données',
    'Écrire et résumer plus vite sans perdre en qualité',
  ],
  modules: pick('comprendre', 'forces-et-limites', 'bien-formuler', 'en-securite', 'verifier-une-reponse', 'choisir-son-outil',
    'biais-ethique-responsabilite', 'ecrire-courriels-courriers', 'resumer-analyser-document', 'bibliotheque-de-demandes'),
};

/** F04 · Formation courte « tâche ». */
export const comptesRendus: Course = {
  slug: 'comptes-rendus-de-reunion',
  title: 'Comptes rendus de réunion avec l’IA',
  level: 'Tous niveaux',
  duration: '45 min',
  free: false,
  draft: true,
  summary: 'Préparer, transcrire et rédiger des comptes rendus fidèles le jour même, en respectant les règles.',
  audience: 'Toute personne qui anime ou suit des réunions et doit en rendre compte.',
  outcomes: ['Préparer un ordre du jour minuté', 'Obtenir un compte rendu structuré à partir de notes', 'Savoir quand enregistrer, et quand prendre des notes', 'Vérifier un compte rendu avant envoi'],
  modules: pick('en-securite', 'verifier-une-reponse', 'reunions-comptes-rendus'),
};

/** F18 · L'IA pour les agents du service public. */
export const agentsPublics: Course = {
  slug: 'ia-agents-service-public',
  title: 'L’IA pour les agents du service public',
  level: 'Débutant',
  duration: '2 h 50',
  free: false,
  draft: true,
  summary: 'Courriers, notes, comptes rendus, accueil des usagers : utiliser l’IA dans une collectivité ou une administration, avec les garde-fous du service public.',
  audience: 'Agents des collectivités, intercommunalités et administrations, de tous services.',
  outcomes: [
    'Gagner du temps sur l’écrit administratif, avec relecture adaptée au risque',
    'Répondre aux usagers en langage clair, à partir des sources officielles',
    'Protéger les données des usagers et choisir un outil autorisé',
    'Connaître les règles propres au service public face aux algorithmes',
  ],
  modules: pick('comprendre', 'forces-et-limites', 'bien-formuler', 'en-securite', 'verifier-une-reponse', 'choisir-son-outil',
    'ecrire-courriels-courriers', 'resumer-analyser-document', 'reunions-comptes-rendus', 'repondre-clients-usagers',
    'ia-services-publics', 'agent-public-semaine-outillee'),
};

/** F22 · Accompagner ses publics face à l'IA. */
export const accompagnerPublics: Course = {
  slug: 'accompagner-ses-publics-face-a-l-ia',
  title: 'Accompagner ses publics face à l’IA',
  level: 'Débutant',
  duration: '2 h 15',
  free: false,
  draft: true,
  summary: 'Pour les conseillers emploi et insertion : utiliser l’IA dans son accompagnement et apprendre à ses publics à s’en servir sans danger.',
  audience: 'Conseillers de France Travail, des missions locales, des PLIE, de Cap emploi et des structures d’insertion.',
  outcomes: [
    'Préparer ses entretiens et ateliers plus vite, sans exposer les données des personnes',
    'Lire un métier en tâches pour orienter',
    'Aider à construire des candidatures vraies et valorisées',
    'Animer un atelier « L’IA pour sa recherche d’emploi »',
  ],
  modules: pick('comprendre', 'forces-et-limites', 'bien-formuler', 'en-securite', 'verifier-une-reponse',
    'lire-son-metier-en-taches', 'chercher-emploi-avec-ia', 'preparer-entretien-ia', 'conseiller-emploi-accompagner'),
};

/** F23 · Chercher un emploi avec l'IA. */
export const chercherUnEmploi: Course = {
  slug: 'chercher-un-emploi-avec-l-ia',
  title: 'Chercher un emploi avec l’IA',
  level: 'Débutant',
  duration: '1 h 30',
  free: false,
  draft: true,
  summary: 'Décoder les annonces, adapter son CV sans mentir, préparer ses entretiens avec un recruteur simulé.',
  audience: 'Demandeurs d’emploi, jeunes en recherche et personnes en reconversion, accompagnés ou non.',
  outcomes: [
    'Décoder une offre d’emploi',
    'Adapter son CV avec des faits vrais et précis',
    'S’entraîner à l’entretien avec un retour sur ses réponses',
    'Protéger ses données personnelles',
  ],
  modules: pick('premiers-pas', 'bien-formuler', 'en-securite', 'verifier-une-reponse', 'chercher-emploi-avec-ia', 'preparer-entretien-ia'),
};
