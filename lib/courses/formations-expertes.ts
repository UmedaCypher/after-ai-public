import type { Course } from './types';
import { course } from './formations';

/** Formations expertes : une automatisation construite de bout en bout (série E), puis le module commun sur l’exploitation. Fiches : lib/catalogue-expertes.ts. */
export const automatiserDemandes = course({
  slug: 'automatiser-demandes-gmail-jira-n8n', title: 'Automatiser les demandes clients avec Gmail, n8n et Jira', level: 'Expert',
  summary: 'Construire un circuit complet qui lit une boîte partagée, classe chaque message, crée le ticket Jira et prépare la réponse, avec une personne sur les cas douteux.',
  audience: 'Responsables de service clients ou de support, chefs de projet, référents numériques, développeurs et indépendants qui montent des automatisations.',
  outcomes: ['Dessiner un circuit par ses états et fixer les droits de chaque compte', 'Installer trois workflows n8n et les adapter à vos outils', 'Contrôler la réponse d’une IA par du code avant d’agir', 'Provoquer neuf pannes et reprendre sans doublon', 'Calculer le coût complet et organiser l’entretien'],
  slugs: ['expert-demandes-architecture', 'expert-demandes-montage', 'expert-demandes-fiabilite', 'expert-exploiter-automatisation'],
});

export const automatiserRapport = course({
  slug: 'automatiser-rapport-excel-powerpoint', title: 'Automatiser un rapport mensuel, d’Excel à PowerPoint avec Claude Code', level: 'Expert',
  summary: 'Passer de plusieurs classeurs Excel à un PowerPoint modifiable, avec des chiffres calculés par un script, un commentaire rédigé par l’IA et vérifié ligne à ligne.',
  audience: 'Contrôleurs de gestion, analystes, directions financières et commerciales, assistants de direction, toute personne qui refait le même rapport chaque mois.',
  outcomes: ['Écrire un contrat de données et refuser un fichier douteux', 'Lancer Claude Code ou Codex depuis un script, avec un format imposé', 'Interdire à l’IA d’écrire un chiffre et vérifier ce qu’elle affirme', 'Remplir un modèle PowerPoint avec un vrai graphique', 'Planifier, livrer dans Drive et clôturer le mois'],
  slugs: ['expert-rapport-donnees', 'expert-rapport-commentaire', 'expert-rapport-livraison', 'expert-exploiter-automatisation'],
});

export const automatiserVisuels = course({
  slug: 'automatiser-production-visuels-adobe', title: 'Automatiser la production de visuels avec Jira, InDesign et Claude', level: 'Expert',
  summary: 'Du ticket de demande aux fichiers livrés : un tableau de production, une fusion InDesign, un contrôle automatique de chaque page et une planche pour valider.',
  audience: 'Graphistes, studios intégrés, responsables de production, équipes marketing qui déclinent souvent les mêmes supports.',
  outcomes: ['Transformer un ticket Jira en tableau de production', 'Bloquer les erreurs de texte, de prix et de photo avant InDesign', 'Choisir entre le panneau de fusion, le connecteur Adobe et l’API', 'Relire automatiquement chaque page exportée', 'Valider un lot sur une planche, puis livrer dans Drive'],
  slugs: ['expert-visuels-brief', 'expert-visuels-indesign', 'expert-visuels-controle', 'expert-exploiter-automatisation'],
});

export const formationsExpertes: Course[] = [automatiserDemandes, automatiserRapport, automatiserVisuels];
