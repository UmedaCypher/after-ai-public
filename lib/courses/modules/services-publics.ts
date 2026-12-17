import type { Module } from '../types';

/** P8 · L'IA dans les services publics : usages et garde-fous. */
export const servicesPublics: Module = {
  slug: 'ia-services-publics',
  code: 'P8',
  title: 'L’IA dans les services publics : usages et garde-fous',
  minutes: 15,
  updated: '2026-12-17',
  summary: 'Où l’IA aide vraiment les administrations, et les règles propres au service public : égalité, transparence, décision humaine.',
  objectives: [
    'Repérer les usages utiles et peu risqués dans une collectivité ou une administration',
    'Connaître les principes propres au service public face aux algorithmes',
    'Savoir quand un projet d’IA demande une analyse approfondie',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Un vice-président d’intercommunalité',
      text: 'Un éditeur propose un outil qui « pré-instruit » les demandes d’aide aux associations et attribue une note à chaque dossier. Le gain de temps annoncé est de 40 %. L’élu se demande s’il peut signer.',
    },
    { t: 'p', text: 'Le service public utilise l’IA pour les mêmes raisons que les entreprises : gagner du temps sur l’écrit, mieux informer, mieux orienter. Mais il obéit à des principes que le privé n’a pas : **égalité de traitement**, **continuité**, **transparence** des décisions. Ces principes ne disparaissent pas parce qu’un outil fait une partie du travail.' },
    { t: 'h', text: 'Des usages utiles et maîtrisables' },
    { t: 'cards', items: [
      { title: 'Écrit administratif', text: 'Courriers, notes, délibérations à partir d’un modèle, comptes rendus : avec relecture systématique.' },
      { title: 'Langage clair', text: 'Rendre compréhensibles un courrier, une fiche, un formulaire, pour tous les publics.' },
      { title: 'Recherche documentaire', text: 'Retrouver une information dans les textes et procédures internes, avec citation de la source.' },
      { title: 'Accueil et orientation', text: 'Aider l’agent à trouver la bonne démarche ; l’usager garde un interlocuteur humain.' },
    ] },
    { t: 'h', text: 'Les règles propres au public' },
    { t: 'list', items: [
      '**Transparence des décisions algorithmiques** : une décision individuelle prise sur le fondement d’un traitement algorithmique doit le mentionner explicitement, et les règles du traitement doivent être communiquées à la personne qui le demande (code des relations entre le public et l’administration, article L311-3-1).',
      '**Décision humaine** : le droit européen des données personnelles encadre strictement les décisions entièrement automatisées qui affectent une personne. Un agent doit pouvoir examiner et s’écarter de la suggestion.',
      '**Systèmes à haut risque** : le règlement européen sur l’IA classe à haut risque les systèmes qui évaluent l’accès à des prestations et services publics essentiels. Ils sont soumis à des obligations renforcées.',
      '**Données** : celles des usagers ne vont que dans des outils autorisés, hébergés et contractualisés conformément aux règles de la collectivité.',
    ] },
    { t: 'callout', tone: 'info', title: 'L’État s’équipe aussi', text: 'L’État déploie ses propres outils d’IA pour les agents et a présenté en juin 2026 un plan dédié, « Notre IA ». Avant d’acheter, renseignez-vous sur ce qui existe déjà et sur les achats groupés possibles.' },
    {
      t: 'scenario',
      title: 'Exercice · L’outil de pré-instruction',
      start: 'debut',
      steps: {
        debut: {
          text: 'L’éditeur insiste : l’outil note chaque demande d’aide et propose « accord » ou « refus ». Les agents valideraient en un clic. Que décidez-vous ?',
          choices: [
            { label: 'On signe : les agents gardent le dernier mot.', next: 'fin-risque', feedback: 'Un clic de validation sur une proposition n’est pas un examen réel. Et la mention du traitement algorithmique serait due à chaque demandeur.' },
            { label: 'On demande d’abord une analyse : données utilisées, critères, explicabilité, contrôle humain réel, conformité.', next: 'analyse', feedback: 'C’est le bon réflexe pour un système qui touche l’accès à une aide.', good: true },
          ],
        },
        analyse: {
          text: 'L’analyse montre que l’outil sait très bien vérifier la complétude des dossiers, mais que sa note repose sur des critères que l’éditeur ne détaille pas. Que retenez-vous ?',
          choices: [
            { label: 'On utilise l’outil seulement pour vérifier la complétude et résumer les dossiers ; la note est désactivée.', next: 'fin-ok', feedback: 'Vous gardez le gain de temps sur la partie sans enjeu de décision.', good: true },
            { label: 'On garde la note, elle est utile pour aller vite.', next: 'fin-risque', feedback: 'Une note inexplicable sur l’attribution d’une aide n’est ni transparente ni défendable.' },
          ],
        },
        'fin-ok': { text: 'Les agents gagnent du temps sur les dossiers incomplets et la lecture ; la décision reste humaine, motivée et explicable. Vous pouvez la défendre devant un demandeur comme devant un juge.' },
        'fin-risque': { text: 'Ce choix expose la collectivité à des contestations et à un manquement aux principes de transparence. Recommencez.' },
      },
    },
    { t: 'keypoints', items: [
      'Les usages d’écrit, de langage clair et de recherche documentaire sont utiles et maîtrisables.',
      'Une décision individuelle fondée sur un algorithme doit être transparente et explicable.',
      'Un agent doit pouvoir réellement examiner et s’écarter d’une suggestion.',
      'Un outil qui évalue l’accès à une aide demande une analyse approfondie avant achat.',
    ] },
  ],
  quiz: [
    { q: 'Quel usage de l’IA est le moins risqué pour une collectivité ?', options: ['Noter automatiquement les demandes d’aide', 'Réécrire un courrier en langage clair, avec relecture', 'Décider seule de l’ordre de traitement des dossiers sociaux'], answer: 1, explain: 'La reformulation relue ne décide de rien pour personne.' },
    { q: 'Une décision individuelle est prise à l’aide d’un algorithme. Qu’impose le droit français ?', options: ['Rien de particulier', 'Une mention explicite, et la communication des règles à la personne qui le demande', 'L’interdiction pure et simple'], answer: 1, explain: 'C’est l’article L311-3-1 du code des relations entre le public et l’administration.' },
    { q: 'Que signifie un contrôle humain réel ?', options: ['Un clic de validation sur chaque proposition', 'Un agent qui examine le dossier et peut s’écarter de la suggestion', 'Un rapport annuel sur l’outil'], answer: 1, explain: 'Valider sans examiner n’est pas un contrôle.' },
  ],
};
