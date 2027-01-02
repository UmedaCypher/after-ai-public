import type { Module } from '../types';

/** S7 · Choisir son outil : assistants, versions, confidentialité. Module lié aux outils : revue trimestrielle. */
export const choisirSonOutil: Module = {
  slug: 'choisir-son-outil',
  code: 'S7',
  title: 'Choisir son outil : assistants, versions et confidentialité',
  minutes: 12,
  updated: '2026-12-17',
  summary: 'Grand public, professionnel ou outil interne : lequel utiliser selon la tâche et la sensibilité des données.',
  objectives: [
    'Situer les grands assistants du marché et leurs différences utiles',
    'Distinguer version grand public, version professionnelle et outil interne',
    'Choisir l’outil selon la sensibilité des données, en trois questions',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Julien, gestionnaire dans un service RH',
      text: 'Julien utilise la version gratuite d’un assistant sur son téléphone pour reformuler ses courriels. Un jour, il y colle un tableau d’absences avec les noms des agents pour en tirer une synthèse. Le résultat est parfait. Mais où sont parties ces données ?',
    },
    { t: 'p', text: 'Les assistants se ressemblent de plus en plus : tous rédigent, résument et analysent des documents. Ce qui les distingue vraiment pour un usage professionnel, c’est **où vont vos données** et **qui les contrôle**. Le choix de l’outil se fait d’abord sur ce critère, ensuite sur la qualité des réponses.' },
    { t: 'h', text: 'Les principaux assistants' },
    { t: 'cards', items: [
      { title: 'ChatGPT (OpenAI)', text: 'Le plus répandu. Versions gratuite, payante individuelle, et offres pour les entreprises.' },
      { title: 'Claude (Anthropic)', text: 'Réputé pour la rédaction et l’analyse de longs documents. Offres individuelles et professionnelles.' },
      { title: 'Gemini (Google) et Copilot (Microsoft)', text: 'Intégrés aux suites bureautiques : messagerie, traitement de texte, tableur. Pratiques si votre organisation les utilise déjà.' },
      { title: 'Le Chat (Mistral AI)', text: 'Éditeur français. Argument souvent mis en avant par les acheteurs publics et les entreprises soucieuses de souveraineté.' },
    ] },
    { t: 'callout', tone: 'info', title: 'Les offres changent vite', text: 'Noms, prix et fonctions évoluent tous les quelques mois. Retenez la logique de choix ci-dessous plutôt qu’un classement : il serait périmé avant la fin de l’année.' },
    { t: 'h', text: 'Trois niveaux de confidentialité' },
    {
      t: 'levels', shape: 'pyramide', title: 'Plus le document est sensible, plus on monte',
      items: [
        { label: 'Outil interne', text: 'Hébergé ou choisi par l’organisation pour les données les plus sensibles. Côté public, l’État déploie ses propres outils pour les agents (plan « Notre IA », juin 2026) : demandez à votre service numérique lesquels sont autorisés.', sample: 'Exemple : un dossier social, une pièce médicale' },
        { label: 'Version professionnelle', text: 'Souscrite par votre employeur : contrat, engagement de non-réutilisation des données pour l’entraînement, administration centralisée. Le bon niveau pour la plupart des documents de travail, dans le respect de la charte interne.', sample: 'Exemple : une note interne, un projet de devis' },
        { label: 'Version grand public', text: 'Gratuite ou individuelle. Selon les réglages, vos conversations peuvent être conservées et servir à améliorer les modèles. Réservée aux contenus sans donnée personnelle ni information confidentielle.', sample: 'Exemple : reformuler un texte déjà publié' },
      ],
      caption: 'Le tableau d’absences de Julien, avec les noms des agents, n’avait rien à faire tout en bas.',
    },
    { t: 'h', text: 'Trois questions avant de coller un texte' },
    { t: 'list', items: [
      '**Contient-il des données personnelles** (noms, coordonnées, santé, situation sociale) ? Si oui, anonymisez ou passez à un outil autorisé.',
      '**Est-il confidentiel** (contrat, chiffres non publiés, projet, délibération à venir) ? Si oui, outil professionnel ou interne seulement.',
      '**Mon organisation a-t-elle une règle ?** La charte interne prime sur vos préférences.',
    ] },
    {
      t: 'sort',
      title: 'Exercice · Quel outil pour quelle tâche ?',
      instructions: 'Pour chaque tâche, choisissez le niveau d’outil minimum acceptable.',
      columns: ['Grand public', 'Professionnel ou interne'],
      items: [
        { text: 'Trouver des idées de titres pour la lettre d’information', col: 0, why: 'Aucune donnée sensible : un outil grand public convient.' },
        { text: 'Synthétiser un tableau d’absences nominatif', col: 1, why: 'Données personnelles de collègues : outil autorisé par l’employeur, ou anonymisation complète.' },
        { text: 'Reformuler un courriel générique d’invitation', col: 0, why: 'Rien de confidentiel dans le texte.' },
        { text: 'Résumer un projet de contrat avec un fournisseur', col: 1, why: 'Document confidentiel : outil professionnel sous contrat.' },
        { text: 'Préparer la réponse à la demande d’un usager, avec son dossier', col: 1, why: 'Le dossier contient des données personnelles.' },
        { text: 'Comprendre une notion de comptabilité publique', col: 0, why: 'Une question de connaissance générale, sans donnée.' },
      ],
    },
    { t: 'keypoints', items: [
      'On choisit un outil d’abord selon le sort des données, ensuite selon la qualité des réponses.',
      'Grand public : rien de personnel ni de confidentiel.',
      'Professionnel ou interne : documents de travail, dans le respect de la charte.',
      'Les offres changent vite : retenez la méthode, pas le classement.',
    ] },
  ],
  quiz: [
    { q: 'Quel est le premier critère pour choisir un assistant au travail ?', options: ['La qualité du style', 'Le sort des données que vous lui confiez', 'Le nombre de fonctions'], answer: 1, explain: 'La qualité compte, mais un outil inadapté aux données expose votre organisation et les personnes concernées.' },
    { q: 'Vous devez résumer un dossier contenant des noms d’usagers. Que faites-vous ?', options: ['J’utilise mon compte gratuit personnel', 'J’utilise l’outil autorisé par mon organisation, ou j’anonymise d’abord', 'Je demande à un collègue de le faire avec son compte'], answer: 1, explain: 'Les données personnelles ne vont que dans un outil autorisé, ou après anonymisation.' },
    { q: 'Que garantit en général une version professionnelle souscrite par l’employeur ?', options: ['Des réponses toujours exactes', 'Un cadre contractuel sur la réutilisation des données', 'Un accès sans aucune règle'], answer: 1, explain: 'Elle encadre l’usage des données ; elle ne rend pas les réponses infaillibles.' },
  ],
};
