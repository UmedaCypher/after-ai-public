import type { Course } from './types';
import { pick } from './library';

/**
 * F02 · Utiliser l'IA au travail : la formation socle, vendue aux salariés, agents et indépendants,
 * et en licences aux organisations. En préparation : les modules prévus sont listés dans `upcoming`.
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
  modules: pick('comprendre', 'forces-et-limites', 'bien-formuler', 'en-securite', 'verifier-une-reponse'),
  upcoming: [
    { code: 'S7', title: 'Choisir son outil : assistants, versions, confidentialité', minutes: 12 },
    { code: 'S9', title: 'Biais, éthique et responsabilité', minutes: 12 },
    { code: 'T1', title: 'Écrire courriels et courriers', minutes: 15 },
    { code: 'T2', title: 'Résumer et analyser un document long', minutes: 15 },
    { code: 'T13', title: 'Sa bibliothèque de demandes réutilisables', minutes: 10 },
  ],
};
