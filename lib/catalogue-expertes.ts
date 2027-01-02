import type { Formation } from './catalogue';

/** Fiches des formations expertes (contenu : lib/courses/formations-expertes.ts). Durée et programme viennent des modules. Prix : hypothèse à valider. */
export const fichesExpertes: Formation[] = [
  {
    slug: 'automatiser-demandes-gmail-jira-n8n', title: 'Automatiser les demandes clients avec Gmail, n8n et Jira', famille: 'expert', status: 'bientot', vague: 1,
    price: '149 € TTC', duration: '', level: 'Expert',
    summary: 'Construire un circuit complet qui lit une boîte partagée, classe chaque message, crée le ticket Jira et prépare la réponse, avec une personne sur les cas douteux.',
    public: 'Responsables de service clients ou de support, chefs de projet, référents numériques, développeurs et indépendants qui montent des automatisations.',
    prerequis: 'Avoir déjà monté un scénario simple dans n8n, Make ou Zapier. Disposer de droits d’administration sur une boîte Gmail partagée et un projet Jira de test.',
    objectifs: ['Dessiner un circuit par ses états et fixer les droits de chaque compte', 'Installer trois workflows n8n et les adapter à vos outils', 'Contrôler la réponse d’une IA par du code avant d’agir', 'Provoquer neuf pannes et reprendre sans doublon', 'Calculer le coût complet et organiser l’entretien'],
    programme: [],
    metiers: [{ slug: 'conseiller-relation-client', label: 'Conseiller relation client' }, { slug: 'chef-de-projet', label: 'Chef de projet' }],
  },
  {
    slug: 'automatiser-rapport-excel-powerpoint', title: 'Automatiser un rapport mensuel, d’Excel à PowerPoint avec Claude Code', famille: 'expert', status: 'bientot', vague: 1,
    price: '149 € TTC', duration: '', level: 'Expert',
    summary: 'Passer de plusieurs classeurs Excel à un PowerPoint modifiable, avec des chiffres calculés par un script, un commentaire rédigé par l’IA et vérifié ligne à ligne.',
    public: 'Contrôleurs de gestion, analystes, directions financières et commerciales, assistants de direction, toute personne qui refait le même rapport chaque mois.',
    prerequis: 'Être à l’aise avec Excel et accepter d’utiliser un terminal. Aucun besoin d’écrire du Python : il faut pouvoir relire une page de script. Claude Code ou Codex installé.',
    objectifs: ['Écrire un contrat de données et refuser un fichier douteux', 'Lancer Claude Code ou Codex depuis un script, avec un format imposé', 'Interdire à l’IA d’écrire un chiffre et vérifier ce qu’elle affirme', 'Remplir un modèle PowerPoint avec un vrai graphique', 'Planifier, livrer dans Drive et clôturer le mois'],
    programme: [],
    metiers: [{ slug: 'comptable', label: 'Comptable' }, { slug: 'analyste-de-donnees', label: 'Analyste de données' }],
  },
  {
    slug: 'automatiser-production-visuels-adobe', title: 'Automatiser la production de visuels avec Jira, InDesign et Claude', famille: 'expert', status: 'bientot', vague: 1,
    price: '149 € TTC', duration: '', level: 'Expert',
    summary: 'Du ticket de demande aux fichiers livrés : un tableau de production, une fusion InDesign, un contrôle automatique de chaque page et une planche pour valider.',
    public: 'Graphistes, studios intégrés, responsables de production, équipes marketing qui déclinent souvent les mêmes supports.',
    prerequis: 'Maîtriser InDesign et disposer d’un abonnement qui le comprend. Accepter de lancer des scripts fournis dans un terminal. Le connecteur Adobe et l’API sont facultatifs.',
    objectifs: ['Transformer un ticket Jira en tableau de production', 'Bloquer les erreurs de texte, de prix et de photo avant InDesign', 'Choisir entre le panneau de fusion, le connecteur Adobe et l’API', 'Relire automatiquement chaque page exportée', 'Valider un lot sur une planche, puis livrer dans Drive'],
    programme: [],
    metiers: [{ slug: 'charge-marketing', label: 'Chargé de marketing' }, { slug: 'charge-de-communication', label: 'Chargé de communication' }],
  },
];
