import type { Module } from '../types';

/** M11 · Conseiller emploi et insertion : accompagner ses publics avec l'IA. Cas complet. */
export const conseillerEmploi: Module = {
  slug: 'conseiller-emploi-accompagner',
  code: 'M11',
  title: 'Conseiller emploi et insertion : accompagner ses publics avec l’IA',
  minutes: 20,
  updated: '2026-12-17',
  summary: 'Utiliser l’IA pour mieux préparer ses accompagnements, et apprendre à ses publics à s’en servir sans se mettre en danger.',
  objectives: [
    'Gagner du temps de préparation et de rédaction sans exposer les données des personnes accompagnées',
    'Transmettre à ses publics les bons réflexes : vérifier, ne rien inventer, protéger ses données',
    'Repérer les situations où l’IA creuse les écarts au lieu de les réduire',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Samir, conseiller dans une mission locale',
      text: 'Samir suit une soixantaine de jeunes. Plusieurs arrivent avec des CV et des lettres « faits par ChatGPT », parfois avec des diplômes qu’ils n’ont pas. D’autres n’ont jamais utilisé ces outils et n’osent pas. Samir veut aider les deux groupes, et alléger sa propre charge administrative.',
    },
    { t: 'h', text: 'Pour vous : préparer et rédiger' },
    { t: 'cards', items: [
      { title: 'Préparer un entretien', text: 'Questions ouvertes, points de vigilance, pistes à explorer, à partir d’un profil anonymisé.' },
      { title: 'Explorer des métiers', text: 'Fiches de métiers proches, passerelles, compétences transférables : à recouper avec les sources officielles (fiches ROME, Observatoire).' },
      { title: 'Rédiger', text: 'Synthèses d’entretien, courriers aux partenaires, bilans : à partir de vos notes, sans données identifiantes dans un outil non autorisé.' },
      { title: 'Animer un atelier', text: 'Déroulé, exercices, supports adaptés au niveau du groupe.' },
    ] },
    { t: 'callout', tone: 'warn', title: 'Les données des personnes accompagnées', text: 'Situation familiale, santé, justice, ressources : ce sont des données sensibles. Elles ne vont jamais dans un outil grand public. Utilisez l’outil autorisé par votre structure, ou des profils anonymisés.' },
    {
      t: 'views', title: 'Ce que Samir sait, ce que l’outil reçoit',
      labels: ['Notes de Samir', 'Profil transmis'],
      lines: [
        [{ a: 'Kévin Morel, né le 12 mars 2007', b: 'Jeune de 19 ans' }, ', ', { a: 'hébergé chez sa tante à Roubaix', b: 'zone urbaine' }, '.'],
        ['Projet : logistique. Pas de permis.'],
        [{ a: 'Suivi pour une dépression, audience au tribunal le mois prochain.', b: '' }],
        ['Demande : cinq questions ouvertes pour préparer notre prochain entretien.'],
      ],
      notes: ['Tout est utile à Samir pour accompagner. Presque rien n’est nécessaire pour préparer des questions.', 'L’outil a ce qu’il faut pour aider : l’âge, le projet, le frein principal. La santé et la justice n’ont pas quitté le bureau.'],
      caption: 'Personne fictive.',
    },
    { t: 'h', text: 'Pour vos publics : les bons réflexes' },
    { t: 'p', text: 'Vos publics utilisent déjà l’IA, ou vont le faire. Votre rôle n’est pas de l’interdire, mais d’apprendre trois réflexes, à transmettre en atelier :' },
    { t: 'list', ordered: true, items: [
      '**Rien d’inventé** : un CV ne contient que des expériences et des diplômes réels. L’IA les présente, elle ne les crée pas.',
      '**Vérifier** : une information sur une aide, un droit ou une formation se confirme sur le site officiel ou auprès du conseiller.',
      '**Protéger ses données** : ni adresse, ni numéro de sécurité sociale, ni situation personnelle dans un assistant.',
    ] },
    { t: 'h', text: 'Le risque d’écart' },
    { t: 'p', text: 'Ceux qui maîtrisent déjà l’écrit tirent le plus de profit de l’IA ; ceux qui en sont éloignés risquent d’être doublement pénalisés : candidatures standardisées repérées par les recruteurs, ou absence d’usage. Un atelier court et pratique, en petit groupe, réduit cet écart.' },
    {
      t: 'scenario',
      title: 'Exercice · Le CV « fait par ChatGPT »',
      start: 'debut',
      steps: {
        debut: {
          text: 'Lucas, 20 ans, vous montre fièrement son nouveau CV. Il mentionne « BTS Commerce international » et « anglais courant ». Vous savez qu’il a un CAP et qu’il parle peu anglais. Que faites-vous ?',
          choices: [
            { label: 'Je lui dis que c’est interdit d’utiliser l’IA.', next: 'fin-pauvre', feedback: 'Lucas utilisera l’outil quand même, sans vos conseils. Le problème n’est pas l’outil, c’est l’invention.' },
            { label: 'Je lui demande de m’expliquer chaque ligne, puis on corrige ensemble les éléments faux.', next: 'correction', feedback: 'Il comprend lui-même l’écart, sans être humilié.', good: true },
          ],
        },
        correction: {
          text: 'Lucas comprend, mais craint qu’un CV « honnête » soit moins bon. Que proposez-vous ?',
          choices: [
            { label: 'On garde l’anglais, c’est moins grave qu’un diplôme.', next: 'fin-pauvre', feedback: 'La première question en anglais en entretien suffira à le mettre en difficulté.' },
            { label: 'On utilise l’IA ensemble pour valoriser ses vraies expériences, avec des faits précis.', next: 'fin-ok', feedback: 'Il repart avec un CV vrai, plus fort, et une méthode qu’il réutilisera seul.', good: true },
          ],
        },
        'fin-ok': { text: 'Lucas a un CV dont il peut parler sans crainte, et il sait désormais demander à l’IA de « signaler les manques au lieu de les combler ». C’est exactement l’autonomie visée.' },
        'fin-pauvre': { text: 'Le problème reste entier et Lucas risque une mauvaise expérience en entretien. Recommencez.' },
      },
    },
    {
      t: 'checklist',
      title: 'Exercice · Votre atelier « L’IA pour sa recherche d’emploi »',
      instructions: 'Préparez un atelier d’une heure pour 6 à 8 personnes.',
      items: [
        'Demander à l’IA un déroulé d’atelier d’une heure adapté à votre public.',
        'Prévoir une démonstration en direct : décoder une vraie annonce.',
        'Préparer un exercice « repérez ce qu’il faut retirer » sur un CV fictif.',
        'Rédiger une fiche mémo des trois réflexes à remettre aux participants.',
        'Prévoir une alternative pour les personnes sans smartphone ni ordinateur.',
      ],
    },
    { t: 'keypoints', items: [
      'L’IA vous fait gagner du temps de préparation et de rédaction, avec des profils anonymisés.',
      'Pour vos publics : rien d’inventé, tout vérifier, protéger ses données.',
      'Interdire ne marche pas ; accompagner l’usage, si.',
      'Un atelier court réduit l’écart entre ceux qui maîtrisent l’outil et les autres.',
    ] },
  ],
  quiz: [
    { q: 'Comment préparer un entretien avec l’IA sans risque pour la personne accompagnée ?', options: ['En collant son dossier complet', 'Avec un profil anonymisé, ou l’outil autorisé par la structure', 'En utilisant son compte personnel gratuit'], answer: 1, explain: 'Les données des personnes accompagnées sont souvent sensibles.' },
    { q: 'Un jeune arrive avec un CV qui contient un diplôme inventé par l’IA. Quelle attitude ?', options: ['Interdire l’IA', 'Corriger avec lui et lui apprendre à valoriser ses vraies expériences', 'Laisser faire'], answer: 1, explain: 'Accompagner l’usage rend la personne autonome et protège sa candidature.' },
    { q: 'Quel est le risque principal de l’IA pour les publics éloignés de l’écrit ?', options: ['Aucun', 'Un écart qui se creuse avec ceux qui la maîtrisent', 'Une baisse des offres d’emploi'], answer: 1, explain: 'D’où l’importance d’ateliers pratiques et accessibles.' },
  ],
};
