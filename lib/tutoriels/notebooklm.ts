import type { Tutoriel } from './types';

export const notebooklm: Tutoriel = {
  slug: 'notebooklm', outil: 'NotebookLM (Gemini Notebook)', editeur: 'Google', famille: 'assistants',
  titre: 'Interroger un long rapport et retrouver le passage exact',
  seoTitle: 'Tutoriel NotebookLM, ou Gemini Notebook',
  seoDescription: 'NotebookLM s’appelle désormais Gemini Notebook. Chargez un long rapport, posez vos questions, remontez au passage exact et préparez une fiche.',
  resume: 'À la fin, un rapport de cent pages devient un carnet que vous questionnez, avec le passage d’origine à un clic.',
  minutes: 20,
  acces: 'Compte Google',
  besoin: ['Un compte Google', 'Un rapport public en PDF que vous devez vraiment lire. Le fichier ne doit pas être protégé contre la copie.', 'Sans abonnement : 100 carnets et 50 sources par carnet'],
  etapes: [
    { titre: 'Créer le carnet', blocks: [
      { t: 'p', text: 'Google a renommé NotebookLM en **Gemini Notebook**. Le principe reste le même : l’outil répond à partir des documents que vous lui donnez.' },
      { t: 'list', ordered: true, items: [
        'Ouvrez **notebook.google.com** et connectez-vous.',
        'Choisissez **Créer un notebook** (*Create new notebook*).',
        'Dans la fenêtre qui s’ouvre, importez votre PDF. Une source peut compter 500 000 mots ou peser 200 Mo.',
      ] },
      { t: 'callout', tone: 'tip', title: 'Un carnet par question', text: 'Les carnets ne communiquent pas entre eux. Rassemblez dans un même carnet les documents à croiser, et seulement ceux-là.' },
    ] },
    { titre: 'Cartographier avant de lire', blocks: [
      { t: 'prompt', title: 'Première demande', text: 'Dresse le plan de ce document en dix lignes au plus. Pour chaque partie : la question traitée, la conclusion, et la page ou le passage où la trouver.' },
      { t: 'p', text: 'Cliquez sur les numéros placés dans la réponse : le passage source s’ouvre à côté. Prenez cette habitude dès maintenant, c’est tout l’intérêt de l’outil.' },
    ] },
    { titre: 'Poser les questions qui comptent', blocks: [
      { t: 'p', text: 'Une question vague ramène des passages vagues. Demandez une information, un périmètre et la limite.' },
      { t: 'compare', bad: { label: 'Trop vague', text: '« Que dit le rapport sur l’emploi ? »' }, good: { label: 'Exploitable', text: '« Quels métiers le rapport juge-t-il les plus exposés, sur quelle période et avec quelle méthode ? Donne aussi les réserves des auteurs. »' } },
      { t: 'prompt', title: 'Trois questions qui marchent sur presque tous les rapports', text: '1. Quels sont les cinq chiffres qui portent la conclusion ? Pour chacun : l’année, le périmètre et la source citée par les auteurs.\n2. Quelles limites les auteurs reconnaissent-ils eux-mêmes ?\n3. Qu’est-ce qui est affirmé sans donnée à l’appui ?' },
    ] },
    { titre: 'Vérifier trois passages', blocks: [
      { t: 'p', text: 'Ouvrez les citations des trois chiffres que vous comptez réutiliser, et lisez **le paragraphe entier**, pas seulement la phrase surlignée. Les erreurs viennent souvent du contexte : une prévision prise pour un constat, un chiffre mondial attribué à la France.' },
      { t: 'checklist', title: 'Avant de reprendre un chiffre', instructions: 'Pour chacun des trois.', items: ['J’ai lu le paragraphe complet', 'Je sais de quelle année et de quel territoire il s’agit', 'Je sais si c’est une mesure, une estimation ou une prévision'] },
    ] },
    { titre: 'Produire un support', blocks: [
      { t: 'p', text: 'Le panneau **Studio** transforme les sources en fiche, carte mentale, questions de révision, diaporama ou résumé audio. Commencez par un **rapport** : c’est le format le plus facile à vérifier.' },
      { t: 'prompt', title: 'Consigne pour le rapport', text: 'Fiche d’une page pour une personne qui n’a pas lu le document. Trois constats chiffrés, deux limites, une question à poser aux auteurs. Français simple, pas de superlatif.' },
      { t: 'callout', tone: 'info', title: 'Le résumé audio sert à découvrir, pas à citer', text: 'Il simplifie et ne montre pas ses sources pendant l’écoute. Avant de reprendre une information entendue, retrouvez-la dans le carnet.' },
    ] },
  ],
  donnees: [
    'Google indique que le contenu des carnets ne sert pas directement à entraîner ses modèles, **sauf si vous envoyez un avis** (pouce levé ou baissé). L’avis et son contenu peuvent alors être relus par une personne et conservés jusqu’à trois ans. Les comptes scolaires Workspace for Education ne sont pas concernés.',
    'N’envoyez donc jamais d’avis depuis un carnet qui contient un document sensible.',
    'En partageant un carnet, vous donnez aussi accès aux sources, même si vous n’ouvrez que la conversation.',
  ],
  blocages: [
    { q: 'Le PDF est refusé.', a: 'Il est sans doute protégé contre la copie, ou c’est une image scannée. Cherchez la version web du rapport, ou une version dont le texte se sélectionne.' },
    { q: 'L’outil répond qu’il ne sait pas.', a: 'C’est le comportement voulu quand la réponse n’est pas dans les sources. Vérifiez que la source est cochée, puis reformulez avec les mots du document.' },
    { q: 'La citation renvoie au document entier.', a: 'Cela arrive avec des sources très courtes. Regroupez-les dans un seul document plus long.' },
  ],
  suite: ['recherche-et-veille', 'verifier-une-reponse'],
  sources: [
    { label: 'Google, créer un carnet', url: 'https://support.google.com/notebooklm/answer/16206563?hl=en' },
    { label: 'Google, limites par offre', url: 'https://support.google.com/notebooklm/answer/16213268?hl=en' },
    { label: 'Google, confidentialité', url: 'https://support.google.com/gemininotebook/answer/17004255?hl=en' },
    { label: 'Google, questions fréquentes', url: 'https://support.google.com/gemininotebook/answer/16269187?hl=en' },
  ],
  controle: 'Fonctions, limites et conditions relevées dans l’aide de Google.',
  updated: '2027-01-02',
};
