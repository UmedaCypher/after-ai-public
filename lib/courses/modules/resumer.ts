import type { Module } from '../types';

/** T2 · Résumer et analyser un document long. */
export const resumer: Module = {
  slug: 'resumer-analyser-document',
  code: 'T2',
  title: 'Résumer et analyser un document long',
  minutes: 15,
  updated: '2026-12-17',
  summary: 'Rapport, décret, appel d’offres, compte rendu : obtenir l’essentiel en minutes, sans perdre ce qui compte.',
  objectives: [
    'Demander un résumé adapté à son besoin, pas un résumé générique',
    'Interroger un document : questions précises, extraction, comparaison',
    'Contrôler un résumé par sondage',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Hélène, directrice générale des services d’une commune de 8 000 habitants',
      text: 'Un rapport de 60 pages sur la mobilité rurale arrive le jeudi soir. Le conseil municipal en parle le lundi. Hélène doit savoir ce qu’il change pour sa commune, pas tout ce qu’il contient.',
    },
    { t: 'p', text: 'Un assistant lit un long document en quelques secondes. Le risque n’est pas qu’il le lise mal, c’est qu’il le **résume pour personne** : un résumé moyen, qui ne répond pas à votre question. La règle : dites qui lit le résumé et pour quoi faire.' },
    { t: 'h', text: 'Trois façons d’utiliser un document' },
    { t: 'cards', items: [
      { title: 'Résumer pour un lecteur', text: '« Résume ce rapport en 10 lignes pour des élus d’une commune rurale, en insistant sur ce qui les concerne directement. »' },
      { title: 'Interroger', text: '« Que dit ce document sur le financement des transports à la demande ? Cite les passages exacts avec leur page. »' },
      { title: 'Extraire et comparer', text: '« Liste toutes les dates limites mentionnées, dans un tableau. » « Quelles différences entre la version 1 et la version 2 de ce règlement ? »' },
    ] },
    { t: 'prompt', title: 'Demande type', text: 'Voici un document : [joindre le fichier].\nJe suis [votre fonction] et je dois [décider, présenter, répondre…].\n1. Résume-le en 10 lignes pour [lecteur].\n2. Liste les 5 points qui me concernent le plus, avec le numéro de page.\n3. Indique ce que le document ne dit pas et que je devrais vérifier ailleurs.' },
    { t: 'callout', tone: 'tip', title: 'Exiger les pages', text: 'Demander les numéros de page ou les citations exactes rend chaque affirmation vérifiable en dix secondes. C’est le meilleur garde-fou contre un résumé qui invente ou déforme.' },
    { t: 'h', text: 'Contrôler par sondage' },
    {
      t: 'flow', title: 'Trois points suffisent pour savoir si l’on peut s’y fier',
      nodes: [
        { label: 'Rapport', icon: 'document' }, { label: 'Résumé', icon: 'ia' }, { label: 'Sondage', icon: 'humain', kind: 'humain' }, { label: 'Note', icon: 'envoi' },
      ],
      loop: { from: 2, to: 1, label: 'Reprendre la section' },
      steps: [
        { at: 0, text: 'Soixante pages. Vous ne les relirez pas, et c’est normal.' },
        { at: 1, text: 'Dix lignes pour les élus, avec un numéro de page derrière chaque affirmation.' },
        { at: 2, text: 'Vérifiez **trois points** dans le document, en priorité les chiffres et les obligations.', sample: 'p. 12 : juste · p. 31 : juste · p. 44 : « pourra », pas « devra »' },
        { at: 1, text: 'Un seul est faux : reprenez la section concernée, en citant le passage exact.' },
        { at: 2, text: 'Nouveau contrôle. Si les trois sont justes, la confiance est raisonnable.', gate: 'Les trois sont justes' },
        { at: 3, text: 'La note part, avec les pages : n’importe quel élu peut vérifier à son tour.' },
      ],
      caption: 'Exemple fictif. Dix secondes par vérification quand les pages sont indiquées.',
    },
    {
      t: 'spot',
      title: 'Exercice · Contrôlez le résumé',
      instructions: 'Extrait du document : « Le dispositif est ouvert aux communes de moins de 10 000 habitants. Les dossiers sont à déposer avant le 31 mars. L’aide couvre jusqu’à 50 % des dépenses, dans la limite de 80 000 €. » Voici le résumé produit par l’IA. Touchez les phrases qui ne correspondent pas au document.',
      segments: [
        { text: 'Le dispositif concerne les communes de moins de 10 000 habitants.' },
        { text: 'Les dossiers doivent être déposés avant le 31 mai.', wrong: 'Le document dit 31 mars. Une date déformée dans un résumé peut faire manquer une échéance.' },
        { text: 'L’aide couvre jusqu’à 50 % des dépenses.' },
        { text: 'Le montant n’est pas plafonné.', wrong: 'Faux : l’aide est plafonnée à 80 000 €. Une précision omise est devenue une affirmation contraire.' },
        { text: 'Les intercommunalités sont prioritaires.', wrong: 'Le document n’en dit rien : l’IA a ajouté une information plausible mais absente.' },
      ],
      lesson: 'Dates, montants et conditions sont les trois points à contrôler en priorité. Demander les citations exactes aurait permis de voir ces écarts immédiatement.',
    },
    { t: 'keypoints', items: [
      'Un résumé utile est écrit pour un lecteur et un objectif précis.',
      'On peut aussi interroger, extraire et comparer un document.',
      'Exigez des pages ou des citations exactes : chaque point devient vérifiable.',
      'Contrôlez au moins trois points, en priorité dates, montants et obligations.',
    ] },
  ],
  quiz: [
    { q: 'Quelle demande donne le résumé le plus utile ?', options: ['« Résume ce document »', '« Résume ce document en 10 lignes pour des élus, en insistant sur ce qui concerne leur commune »', '« Fais un résumé très détaillé »'], answer: 1, explain: 'Le lecteur et l’objectif orientent le résumé vers ce qui compte.' },
    { q: 'Pourquoi demander les numéros de page ?', options: ['Pour faire plus sérieux', 'Pour pouvoir vérifier chaque point rapidement', 'Parce que l’IA lit mieux ainsi'], answer: 1, explain: 'Une référence précise rend la vérification immédiate.' },
    { q: 'Quels points contrôler en priorité dans un résumé ?', options: ['Le style', 'Les dates, montants et obligations', 'Le nombre de paragraphes'], answer: 1, explain: 'Ce sont les erreurs qui ont des conséquences concrètes.' },
  ],
};
