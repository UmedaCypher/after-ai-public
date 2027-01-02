import type { Module } from '../types';

/** C1 · Lire son métier en tâches. Relié au diagnostic du site. */
export const metierEnTaches: Module = {
  slug: 'lire-son-metier-en-taches',
  code: 'C1',
  title: 'Lire son métier en tâches',
  minutes: 15,
  updated: '2026-12-17',
  summary: 'L’IA ne remplace pas des métiers, elle transforme des tâches. Décomposer le sien est le premier pas pour s’y préparer.',
  objectives: [
    'Décomposer un métier en tâches concrètes',
    'Classer chaque tâche : accélérée, transformée ou inchangée',
    'En tirer ses priorités d’apprentissage',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Nathalie, secrétaire médicale depuis 14 ans',
      text: 'Nathalie entend partout que « l’IA va remplacer les secrétaires ». Elle ne sait pas si elle doit s’inquiéter, se former, ou changer de métier. Elle n’a jamais regardé son travail tâche par tâche.',
    },
    { t: 'p', text: 'Les études sérieuses sur l’IA et l’emploi ne raisonnent pas par métier, mais par **tâche**. Un métier est un ensemble de tâches : certaines sont très exposées, d’autres pas du tout. Le même métier peut donc être profondément transformé sans disparaître.' },
    { t: 'h', text: 'Trois catégories' },
    {
      t: 'levels', shape: 'couches', title: 'Un métier, trois sortes de tâches',
      items: [
        { label: 'Accélérée', text: 'L’IA fait une grande partie du travail, vous vérifiez.', sample: 'Rédiger un courrier type, résumer, mettre en forme' },
        { label: 'Transformée', text: 'La tâche demeure mais change de nature : vous pilotez l’outil, contrôlez, tranchez.', sample: 'Préparer un dossier avec une IA, puis le valider' },
        { label: 'Inchangée', text: 'Relation, présence physique, jugement en situation, gestes techniques.', sample: 'Accompagner une personne inquiète, gérer une urgence' },
      ],
      caption: 'Votre métier est fait des trois couches à la fois. C’est leur épaisseur qui change, pas leur nombre.',
    },
    { t: 'p', text: 'Ce que montrent les données : la part du temps occupée par des tâches accélérées progresse dans les métiers de bureau, et la valeur se déplace vers les tâches transformées et inchangées. Ce sont elles qu’il faut renforcer.' },
    {
      t: 'sort',
      title: 'Exercice · La semaine de Nathalie',
      instructions: 'Classez les tâches de Nathalie.',
      columns: ['Accélérée', 'Transformée', 'Inchangée'],
      items: [
        { text: 'Taper les courriers dictés par les médecins', col: 0, why: 'La transcription et la mise en forme sont déjà largement automatisables.' },
        { text: 'Accueillir un patient inquiet au téléphone', col: 2, why: 'Écoute, réassurance, jugement de l’urgence : entièrement humain.' },
        { text: 'Gérer l’agenda et les reports de rendez-vous', col: 1, why: 'Des outils proposent les créneaux ; Nathalie arbitre les priorités et les cas particuliers.' },
        { text: 'Répondre aux questions courantes (horaires, documents à apporter)', col: 0, why: 'Réponses types préparables, à relire.' },
        { text: 'Repérer qu’un patient doit être vu en urgence', col: 2, why: 'Jugement en situation, responsabilité : inchangé, et encore plus précieux.' },
        { text: 'Coder et préparer les dossiers pour la facturation', col: 1, why: 'L’outil propose, Nathalie contrôle les cas litigieux.' },
      ],
    },
    { t: 'callout', tone: 'tip', title: 'Faites-le pour votre métier', text: 'Le diagnostic gratuit « Tester mon métier » du site fait cet exercice sur votre propre semaine de travail, en quelques minutes.' },
    {
      t: 'checklist',
      title: 'Exercice · Vos trois priorités',
      instructions: 'À partir de votre propre semaine.',
      items: [
        'Lister 8 à 10 tâches réelles de votre semaine, avec le temps passé sur chacune.',
        'Classer chaque tâche : accélérée, transformée ou inchangée.',
        'Pour les tâches accélérées : choisir un outil et un modèle de demande.',
        'Pour les tâches transformées : noter la compétence à renforcer (contrôle, arbitrage, pilotage d’outil).',
        'Pour les tâches inchangées : noter comment les valoriser davantage auprès de votre employeur.',
      ],
    },
    { t: 'keypoints', items: [
      'L’IA agit sur des tâches, pas sur des métiers entiers.',
      'Accélérée, transformée, inchangée : trois catégories pour lire son poste.',
      'La valeur se déplace vers le contrôle, le jugement et la relation.',
      'Vos priorités d’apprentissage découlent de votre propre inventaire.',
    ] },
  ],
  quiz: [
    { q: 'Comment les études sérieuses mesurent-elles l’effet de l’IA sur le travail ?', options: ['Métier par métier, en bloc', 'Tâche par tâche', 'Par secteur uniquement'], answer: 1, explain: 'Un métier mêle des tâches très exposées et d’autres qui ne le sont pas.' },
    { q: 'Qu’est-ce qu’une tâche « transformée » ?', options: ['Une tâche supprimée', 'Une tâche qui demeure mais où l’on pilote et contrôle l’outil', 'Une tâche qui ne change pas'], answer: 1, explain: 'La personne reste nécessaire, son rôle change.' },
    { q: 'Vers quoi la valeur se déplace-t-elle ?', options: ['La saisie et la mise en forme', 'Le contrôle, le jugement et la relation', 'La vitesse de frappe'], answer: 1, explain: 'Ce sont les tâches que l’IA accélère le moins.' },
  ],
};
