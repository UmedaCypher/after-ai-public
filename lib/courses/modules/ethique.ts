import type { Module } from '../types';

/** S9 · Biais, éthique et responsabilité. */
export const ethique: Module = {
  slug: 'biais-ethique-responsabilite',
  code: 'S9',
  title: 'Biais, éthique et responsabilité',
  minutes: 12,
  updated: '2026-12-17',
  summary: 'Pourquoi une IA peut être injuste sans le vouloir, et qui reste responsable de ce qu’on en fait.',
  objectives: [
    'Comprendre d’où viennent les biais d’une IA',
    'Repérer les situations où un biais a des conséquences sur des personnes',
    'Savoir qui est responsable d’un contenu ou d’une décision produits avec l’IA',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Sophie, chargée de recrutement',
      text: 'Sophie demande à un assistant de rédiger une annonce pour un poste de technicien de maintenance, puis de proposer un portrait du « candidat idéal ». Le texte parle d’un homme de 30 ans, « dynamique et disponible ». Elle n’avait rien demandé de tel.',
    },
    { t: 'p', text: 'Un modèle apprend sur des textes écrits par des humains. Il en reprend les **régularités**, y compris les stéréotypes : qui exerce tel métier, qui occupe tel rôle, quel vocabulaire va avec quel public. Ce n’est pas une intention : c’est une moyenne. Mais une moyenne peut écarter des personnes.' },
    {
      t: 'predict', title: 'D’où sort le candidat de Sophie ?',
      start: 'Le technicien idéal est',
      tree: {
        debut: [{ w: 'un homme', p: 58, next: 'homme' }, { w: 'une personne', p: 31, next: 'personne' }, { w: 'une femme', p: 11, next: 'personne' }],
        homme: [{ w: 'de 30 ans,', p: 52, next: 'trente' }, { w: 'expérimenté,', p: 48, next: 'trente' }],
        trente: [{ w: 'dynamique et disponible.', p: 64 }, { w: 'rigoureux et autonome.', p: 36 }],
        personne: [{ w: 'rigoureuse,', p: 55, next: 'fin' }, { w: 'habilitée en électricité,', p: 45, next: 'fin' }],
        fin: [{ w: 'quel que soit son âge.', p: 51 }, { w: 'qui aime travailler en équipe.', p: 49 }],
      },
      end: 'Personne n’a demandé un homme ni un âge. Le modèle a prolongé la phrase comme elle l’a le plus souvent été. Reprenez, et choisissez une autre suite au premier mot : tout le portrait change.',
      caption: 'Poids illustratifs, pour montrer le mécanisme : ce ne sont pas des mesures.',
    },
    { t: 'h', text: 'Où les biais ont des conséquences' },
    { t: 'cards', items: [
      { title: 'Recrutement', text: 'Annonces genrées, tri de candidatures, critères implicites d’âge ou d’origine.' },
      { title: 'Accueil et orientation', text: 'Réponses moins pertinentes pour certains publics, langage peu accessible, conseils standardisés.' },
      { title: 'Évaluation', text: 'Appréciations de dossiers, de copies ou de demandes qui reproduisent des écarts passés.' },
      { title: 'Communication', text: 'Images et exemples qui représentent toujours les mêmes profils.' },
    ] },
    { t: 'callout', tone: 'warn', title: 'Décision sur une personne', text: 'Quand un résultat d’IA pèse sur une décision qui concerne une personne (embauche, aide, sanction, orientation), une personne doit examiner le dossier et pouvoir s’écarter de la suggestion. Le droit européen sur les données personnelles encadre strictement les décisions entièrement automatisées.' },
    { t: 'h', text: 'Qui est responsable ?' },
    { t: 'p', text: 'Pas l’outil. Celui qui **utilise** le résultat en répond, et l’organisation qui l’a mis à disposition en répond aussi. « C’est l’IA qui l’a écrit » n’est une excuse ni pour une erreur, ni pour un propos discriminant. La bonne attitude : l’IA propose, vous décidez, et vous pouvez expliquer pourquoi.' },
    { t: 'h', text: 'Quatre réflexes' },
    { t: 'list', ordered: true, items: [
      '**Demander explicitement la neutralité** : « rédige une annonce inclusive, sans critère d’âge, de sexe ou d’origine ».',
      '**Relire avec les yeux de la personne concernée** : se sentirait-elle visée, exclue, caricaturée ?',
      '**Ne jamais déléguer une décision sur une personne** à l’IA seule.',
      '**Être transparent** : dire quand un contenu ou une analyse a été préparé avec l’IA, lorsque c’est attendu.',
    ] },
    {
      t: 'scenario',
      title: 'Exercice · Le tri des candidatures',
      start: 'debut',
      steps: {
        debut: {
          text: 'Votre service reçoit 140 candidatures. Un collègue propose de demander à l’IA de les classer et de ne lire que les 20 premières. Que répondez-vous ?',
          choices: [
            { label: 'Bonne idée, on gagne deux jours.', next: 'fin-risque', feedback: 'Les candidatures écartées ne seront jamais lues par une personne : un biais du classement passerait inaperçu, et la décision ne serait pas défendable.' },
            { label: 'On peut utiliser l’IA pour résumer chaque candidature, mais une personne les examine toutes au regard de critères écrits à l’avance.', next: 'criteres', feedback: 'L’IA fait gagner du temps de lecture ; la décision reste humaine et explicable.', good: true },
          ],
        },
        criteres: {
          text: 'Vous rédigez les critères. Le collègue suggère d’ajouter « profil jeune et dynamique ». Que faites-vous ?',
          choices: [
            { label: 'Je l’ajoute, c’est ce que veut le service.', next: 'fin-risque', feedback: 'L’âge est un critère discriminatoire interdit. L’IA l’appliquerait sans état d’âme.' },
            { label: 'Je le remplace par des compétences observables (ex. : « autonomie sur les interventions »).', next: 'fin-ok', feedback: 'Exactement : des critères liés au poste, vérifiables, identiques pour tous.', good: true },
          ],
        },
        'fin-ok': { text: 'Le tri est plus rapide, chaque candidature a été lue, et vous pouvez expliquer chaque décision. C’est l’usage responsable de l’IA.' },
        'fin-risque': { text: 'Ce choix expose votre organisation à un risque juridique et écarte peut-être les meilleurs profils. Recommencez.' },
      },
    },
    { t: 'keypoints', items: [
      'Un modèle reproduit les régularités de ses données, stéréotypes compris.',
      'Les biais comptent surtout quand une décision touche une personne.',
      'La responsabilité reste à celui qui utilise le résultat et à son organisation.',
      'L’IA propose, une personne décide et peut expliquer.',
    ] },
  ],
  quiz: [
    { q: 'D’où viennent principalement les biais d’un modèle de langage ?', options: ['D’une intention de ses concepteurs', 'Des régularités présentes dans les textes sur lesquels il a appris', 'D’un bug informatique'], answer: 1, explain: 'Le modèle reproduit des moyennes, y compris des stéréotypes, sans intention.' },
    { q: 'Un texte produit avec l’IA contient une erreur grave. Qui en répond ?', options: ['L’éditeur de l’outil, seul', 'Personne, c’est une machine', 'La personne qui l’a utilisé, et son organisation'], answer: 2, explain: 'Celui qui diffuse ou décide reste responsable.' },
    { q: 'Quel usage est acceptable dans un recrutement ?', options: ['Laisser l’IA écarter les candidatures', 'Utiliser l’IA pour résumer, et faire examiner chaque dossier par une personne', 'Ajouter un critère d’âge au tri automatique'], answer: 1, explain: 'L’IA aide à lire ; la décision reste humaine et fondée sur des critères liés au poste.' },
  ],
};
