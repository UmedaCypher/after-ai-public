import type { Module } from '../types';

/** C4 · Préparer un entretien avec l'IA. */
export const entretien: Module = {
  slug: 'preparer-entretien-ia',
  code: 'C4',
  title: 'Préparer un entretien d’embauche avec l’IA',
  minutes: 15,
  updated: '2026-12-17',
  summary: 'Anticiper les questions, s’entraîner à voix haute avec un recruteur simulé, préparer ses propres questions.',
  objectives: [
    'Anticiper les questions probables pour un poste donné',
    'S’entraîner avec un entretien simulé et un retour sur ses réponses',
    'Structurer ses exemples avec une méthode simple',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Inès, 31 ans, en reconversion vers le métier de conseillère clientèle',
      text: 'Inès a décroché un entretien dans une banque après six ans dans la restauration. Elle redoute la question « Pourquoi changer de métier ? » et n’a personne pour s’entraîner.',
    },
    { t: 'p', text: 'L’IA ne passera pas l’entretien à votre place, mais elle est un **partenaire d’entraînement** disponible à toute heure, patient, et sans jugement. Le travail reste le vôtre : préparer de vrais exemples, et les dire à voix haute.' },
    { t: 'h', text: 'Anticiper les questions' },
    { t: 'prompt', title: 'Liste de questions', text: 'Je passe un entretien pour [poste] chez [type d’entreprise].\nMon parcours : [résumé en 3 lignes, sans données personnelles].\nListe les 10 questions les plus probables, dont les 3 plus délicates vu mon parcours, et pour chacune ce que le recruteur cherche à savoir.' },
    { t: 'h', text: 'Structurer ses exemples' },
    { t: 'p', text: '« Je sais gérer les clients difficiles, j’ai l’habitude » ne prouve rien. Pour chaque question, préparez une histoire courte en quatre temps. Demandez à l’IA de vous aider à la resserrer, jamais à l’inventer.' },
    {
      t: 'anatomy', title: 'La réponse d’Inès, en quatre temps',
      segments: [
        { text: 'Un samedi soir,' },
        { text: 'un client mécontent d’une erreur de commande haussait le ton devant la salle.', label: 'La situation', note: 'Une scène, un lieu, un moment. Le recruteur la voit.' },
        { text: 'Il fallait le calmer sans bloquer le service.', label: 'Ce qu’il fallait faire', note: 'L’enjeu, en une phrase. Sans lui, on ne comprend pas ce qui était difficile.' },
        { text: 'Je l’ai écouté sans l’interrompre et je lui ai proposé une solution immédiate.', label: 'Ce que vous avez fait', note: 'Des verbes à la première personne. C’est vous que l’on recrute, pas l’équipe.' },
        { text: 'Il est revenu la semaine suivante.', label: 'Le résultat', note: 'Un fait, pas une qualité. Il prouve mieux que « j’ai le sens du service ».' },
        { text: 'C’est ce sens de la relation que je veux mettre au service des clients d’une banque.' },
      ],
      caption: 'Exemple fictif. Dite à voix haute, cette réponse dure une trentaine de secondes.',
    },
    { t: 'h', text: 'L’entretien simulé' },
    { t: 'prompt', title: 'Recruteur simulé', text: 'Joue le rôle d’un recruteur pour le poste de [poste]. Pose-moi une question à la fois et attends ma réponse.\nAprès chaque réponse, donne-moi un retour en trois points : ce qui était convaincant, ce qui manquait, une reformulation plus percutante.\nCommence par te présenter et me poser la première question.' },
    { t: 'callout', tone: 'tip', title: 'À voix haute', text: 'Répondez à l’oral, avec la dictée vocale de votre téléphone ou de l’assistant. Une réponse bien écrite n’est pas forcément facile à dire : l’entraînement oral est ce qui fait la différence le jour J.' },
    {
      t: 'rewrite',
      title: 'Exercice · « Pourquoi changer de métier ? »',
      instructions: 'Écrivez la réponse d’Inès en quatre ou cinq phrases, en vous appuyant sur son parcours réel.',
      criteria: [
        { label: 'Une raison positive, tournée vers le nouveau métier', keywords: ['envie', 'souhait', 'attir', 'motiv', 'passion', 'intéress', 'veux'] },
        { label: 'Un lien entre l’ancien métier et le nouveau', keywords: ['restauration', 'client', 'relation', 'service', 'expérience'] },
        { label: 'Un exemple concret ou une preuve', keywords: ['exemple', 'fois', 'jour', 'ai géré', 'ai fait', 'résultat'] },
        { label: 'Une démarche déjà engagée (formation, renseignements)', keywords: ['formation', 'formée', 'appris', 'renseign', 'stage', 'préparé'] },
      ],
      model: 'Pendant six ans en restauration, ce que j’ai préféré, c’est la relation avec les clients : comprendre ce qu’ils attendent et trouver une solution, même dans l’urgence. J’ai envie de mettre cette qualité au service de choix plus importants pour eux, comme leurs projets ou leur budget. Pour m’y préparer, j’ai suivi une formation aux bases de la banque de détail. Je sais que j’ai encore à apprendre, mais la relation client, elle, je la pratique tous les jours.',
    },
    { t: 'keypoints', items: [
      'L’IA anticipe les questions et joue le recruteur ; vos exemples restent vrais.',
      'Situation, mission, action, résultat : une structure simple pour chaque exemple.',
      'Entraînez-vous à l’oral, pas seulement à l’écrit.',
      'Préparez aussi vos propres questions pour l’employeur.',
    ] },
  ],
  quiz: [
    { q: 'À quoi sert l’IA pour un entretien ?', options: ['À écrire des réponses à réciter mot pour mot', 'À anticiper les questions et s’entraîner avec un retour', 'À inventer des expériences convaincantes'], answer: 1, explain: 'Elle est un partenaire d’entraînement ; les exemples restent les vôtres.' },
    { q: 'Quelle structure pour raconter une expérience ?', options: ['Situation, mission, action, résultat', 'Introduction, développement, conclusion', 'Diplômes, puis expériences'], answer: 0, explain: 'Quatre temps courts rendent un exemple clair et crédible.' },
    { q: 'Pourquoi s’entraîner à voix haute ?', options: ['Parce que l’IA comprend mieux l’oral', 'Parce qu’une réponse bien écrite n’est pas forcément facile à dire', 'Ce n’est pas utile'], answer: 1, explain: 'Le jour J, c’est l’oral qui compte.' },
  ],
};
