import type { Module } from '../types';

/** C3 · Chercher un emploi avec l'IA : CV, lettre, annonces. */
export const chercherEmploi: Module = {
  slug: 'chercher-emploi-avec-ia',
  code: 'C3',
  title: 'Chercher un emploi avec l’IA : CV, lettre et annonces',
  minutes: 20,
  updated: '2026-12-17',
  summary: 'Comprendre une annonce, adapter son CV sans mentir, écrire une lettre qui ne sonne pas « IA ».',
  objectives: [
    'Décoder une offre d’emploi et repérer ce que l’employeur cherche vraiment',
    'Adapter son CV à une offre, avec des faits vrais',
    'Écrire une lettre personnelle à partir d’un premier jet',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Yanis, 24 ans, cariste, en recherche d’emploi',
      text: 'Yanis envoie le même CV à toutes les annonces. Il a lu qu’on pouvait « faire son CV avec ChatGPT ». Il a essayé : le résultat parle de « leadership transversal » et de « gestion de projets stratégiques ». Ce n’est pas lui.',
    },
    { t: 'p', text: 'L’IA est un excellent assistant de candidature, à une condition : **elle ne doit rien inventer**. Un recruteur repère vite un CV gonflé, et l’entretien révèle toujours l’écart. Le bon usage : partir de vos expériences réelles, et laisser l’IA les présenter au mieux.' },
    { t: 'h', text: 'Étape 1 : décoder l’annonce' },
    { t: 'prompt', title: 'Analyser une offre', text: 'Voici une offre d’emploi : [coller l’annonce].\n1. Quelles sont les 5 compétences ou qualités les plus importantes pour l’employeur ?\n2. Lesquelles sont indispensables, lesquelles sont un plus ?\n3. Quels mots-clés reprendre dans ma candidature ?' },
    { t: 'h', text: 'Étape 2 : adapter le CV' },
    { t: 'prompt', title: 'Adapter son CV', text: 'Voici mon CV : [coller, sans adresse ni téléphone].\nVoici les compétences attendues : [résultat de l’étape 1].\nPropose une version adaptée : reformule mes expériences pour mettre en avant ce qui correspond à l’offre.\nN’invente aucune expérience, aucun diplôme, aucun chiffre. Si une compétence attendue n’apparaît pas dans mon parcours, signale-la au lieu de l’ajouter.' },
    {
      t: 'views', title: 'Le CV de Yanis, deux versions',
      labels: ['Version gonflée', 'Version fidèle'],
      lines: [
        [{ a: 'Responsable des flux logistiques', b: 'Cariste' }, ', 2 ans'],
        [{ a: 'Pilotage stratégique des flux et optimisation des process', b: 'Chargement et déchargement de 40 camions par jour avec chariot élévateur (CACES 1, 3 et 5)' }],
        [{ a: 'Culture de l’excellence et de la sécurité', b: 'Zéro accident en 2 ans' }],
        [{ a: 'Management transversal des équipes', b: 'Formation de deux nouveaux collègues' }],
      ],
      notes: ['Aucune de ces lignes ne se vérifie, et Yanis ne saurait pas en parler cinq minutes.', 'Un chiffre, un permis, un fait par ligne. C’est plus court, et le recruteur a déjà trois questions à poser.'],
      caption: 'Exemple fictif. Les deux versions décrivent le même travail.',
    },
    { t: 'h', text: 'Étape 3 : une lettre qui vous ressemble' },
    { t: 'p', text: 'Les lettres générées se ressemblent toutes, et les recruteurs le voient. Donnez à l’IA **une anecdote vraie** et **une raison réelle** de vouloir ce poste, puis demandez un texte court, simple, sans formule toute faite. Relisez-le à voix haute : s’il ne sonne pas comme vous, simplifiez.' },
    {
      t: 'spot',
      title: 'Exercice · Repérez ce qu’il faut retirer',
      instructions: 'Yanis a demandé à l’IA d’améliorer son CV. Touchez les lignes qui posent problème.',
      segments: [
        { text: 'Cariste, entrepôt de distribution, 2022-2025.' },
        { text: 'Titulaire du CACES 1, 3 et 5.' },
        { text: 'Titulaire d’un BTS Gestion des transports et logistique.', wrong: 'Yanis n’a pas ce diplôme : l’IA l’a ajouté parce qu’il « irait bien » avec le profil. Un diplôme inventé est une fausse déclaration.' },
        { text: 'Formation de deux nouveaux collègues aux règles de sécurité.' },
        { text: 'Maîtrise avancée des ERP SAP et Oracle.', wrong: 'Yanis a utilisé un terminal de scan, pas ces logiciels. Une compétence exagérée sera démasquée à la première question en entretien.' },
        { text: 'Leadership transversal et vision stratégique.', wrong: 'Formule creuse et hors sujet pour ce poste : elle affaiblit le CV au lieu de le renforcer.' },
      ],
      lesson: 'Un CV adapté met en valeur des faits vrais et précis. Demandez toujours à l’IA de signaler les manques plutôt que de les combler.',
    },
    { t: 'callout', tone: 'warn', title: 'Vos données', text: 'Retirez adresse, téléphone et numéro de sécurité sociale avant de coller votre CV dans un outil. Vous les remettrez dans la version finale.' },
    { t: 'keypoints', items: [
      'L’IA décode les annonces et présente vos expériences, elle n’en invente pas.',
      'Exigez qu’elle signale les compétences manquantes au lieu de les ajouter.',
      'Des faits précis et chiffrés valent mieux que des formules.',
      'Une bonne lettre part d’une anecdote vraie et se relit à voix haute.',
    ] },
  ],
  quiz: [
    { q: 'L’IA ajoute à votre CV un diplôme que vous n’avez pas. Que faites-vous ?', options: ['Je le garde, personne ne vérifiera', 'Je le retire : c’est une fausse déclaration', 'Je le remplace par un autre diplôme'], answer: 1, explain: 'Un CV ne contient que des faits vrais. Les écarts se paient en entretien ou après l’embauche.' },
    { q: 'Quelle formulation est la plus convaincante ?', options: ['« Gestion stratégique des flux »', '« Chargement de 40 camions par jour, zéro accident en 2 ans »', '« Personne motivée et dynamique »'], answer: 1, explain: 'Un fait précis et vérifiable parle davantage qu’une formule.' },
    { q: 'Que retirer avant de coller son CV dans un assistant ?', options: ['Ses expériences', 'Son adresse, son téléphone et ses numéros personnels', 'Ses diplômes'], answer: 1, explain: 'On ne confie pas ses coordonnées à un outil sans nécessité.' },
  ],
};
