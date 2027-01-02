import type { Module } from '../types';

/** M10 · Agent public : accueil des usagers, courriers, actes. Cas complet. */
export const agentPublic: Module = {
  slug: 'agent-public-semaine-outillee',
  code: 'M10',
  title: 'Agent public : une semaine outillée',
  minutes: 20,
  updated: '2026-12-17',
  summary: 'Une semaine de travail d’un agent territorial, tâche par tâche : ce que l’IA accélère, ce qu’elle ne touche pas, et comment.',
  objectives: [
    'Repérer dans son propre poste les tâches où l’IA fait gagner du temps',
    'Enchaîner les bons usages sur un cas réaliste',
    'Construire son plan personnel pour les quatre prochaines semaines',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Thomas, gestionnaire administratif dans une commune de 15 000 habitants',
      text: 'Thomas gère l’état civil, les courriers de la direction générale et la préparation de certaines délibérations. Sa commune vient d’autoriser un assistant IA professionnel. Voici sa semaine, et ce qu’il en fait.',
    },
    {
      t: 'flow', title: 'La semaine de Thomas',
      nodes: [
        { label: 'Lundi', icon: 'message' }, { label: 'Mardi', icon: 'document' }, { label: 'Mercredi', icon: 'humain', kind: 'humain' },
        { label: 'Jeudi', icon: 'plan' }, { label: 'Vendredi', icon: 'tableur' },
      ],
      steps: [
        { at: 0, text: '**Le courrier.** Douze courriers à préparer. Thomas part de sa bibliothèque de modèles et donne à chaque fois le contexte et la règle applicable. Il relit tout, et corrige deux promesses ajoutées par l’IA.', sample: 'Gain : environ une heure' },
        { at: 1, text: '**La note pour les élus.** Un rapport régional de 40 pages sur l’emploi local. Thomas demande un résumé de 10 lignes, les cinq points qui concernent la commune avec les pages, et ce que le rapport ne dit pas. Il vérifie les trois chiffres repris dans la note.', sample: 'Gain : une demi-journée' },
        { at: 2, text: '**L’accueil.** Un usager ne comprend pas un courrier de la caisse d’allocations familiales. Thomas n’a pas le droit de coller le courrier nominatif dans l’outil : il anonymise le passage concerné, demande une explication en langage clair et la vérifie avant de la transmettre de vive voix.', sample: 'Ce que l’IA ne fait pas : l’écoute, la vérification, l’orientation' },
        { at: 3, text: '**La délibération.** À partir du texte de l’an dernier et des nouveaux montants, l’IA propose un projet. Thomas compare les deux versions, vérifie les visas et les références sur Légifrance, et fait valider par sa hiérarchie.', sample: 'Gain : une heure, et un risque d’erreur de recopie en moins' },
        { at: 4, text: '**La réunion d’équipe.** Des notes rapides deviennent un compte rendu avec un tableau des actions, envoyé avant midi. Les actions sans responsable apparaissent « à préciser » : on les attribue le lundi suivant.' },
      ],
      caption: 'Chaque jour, l’IA prépare et Thomas vérifie. Le mercredi, c’est lui qui fait l’essentiel.',
    },
    {
      t: 'sort',
      title: 'Exercice · Votre semaine',
      instructions: 'Voici des tâches courantes d’un agent. Pour chacune, quel effet de l’IA ?',
      columns: ['Fortement accélérée', 'Aidée, avec prudence', 'Pas concernée'],
      items: [
        { text: 'Rédiger un accusé de réception', col: 0, why: 'Tâche répétitive et peu risquée : modèle et relecture.' },
        { text: 'Préparer une délibération', col: 1, why: 'L’IA propose un texte ; références et montants se vérifient, la validation est hiérarchique.' },
        { text: 'Célébrer un mariage', col: 2, why: 'Acte d’état civil et moment humain : l’IA n’a rien à y faire.' },
        { text: 'Résumer un rapport pour les élus', col: 0, why: 'Gain important, à condition de vérifier les chiffres repris.' },
        { text: 'Recevoir un usager en difficulté', col: 2, why: 'L’écoute et l’accompagnement restent entièrement humains.' },
        { text: 'Expliquer un courrier administratif à un usager', col: 1, why: 'Reformulation utile, après anonymisation, explication vérifiée.' },
      ],
    },
    {
      t: 'checklist',
      title: 'Exercice · Votre plan sur quatre semaines',
      instructions: 'Notez-le dans votre bibliothèque de demandes.',
      items: [
        'Choisir deux tâches « fortement accélérées » de votre propre poste.',
        'Vérifier auprès de votre service numérique quel outil est autorisé.',
        'Écrire un modèle de demande pour chacune des deux tâches.',
        'Les utiliser pendant deux semaines et noter le temps gagné.',
        'Partager le résultat avec votre responsable et un collègue.',
      ],
    },
    { t: 'keypoints', items: [
      'Le gain se concentre sur l’écrit : courriers, notes, comptes rendus, projets de texte.',
      'Chaque usage garde une vérification humaine adaptée au risque.',
      'L’accueil et les moments humains ne se délèguent pas.',
      'Commencez par deux tâches, mesurez, partagez.',
    ] },
  ],
  quiz: [
    { q: 'Un usager vous montre un courrier nominatif qu’il ne comprend pas. Que faites-vous ?', options: ['Je photographie le courrier pour l’IA', 'J’anonymise le passage, je demande une explication en langage clair et je la vérifie', 'Je refuse de l’aider'], answer: 1, explain: 'On aide la personne sans exposer ses données.' },
    { q: 'L’IA propose un projet de délibération. Que vérifier en priorité ?', options: ['La mise en page', 'Les visas, références juridiques et montants', 'Le nombre de pages'], answer: 1, explain: 'Ce sont les éléments qui engagent juridiquement la collectivité.' },
    { q: 'Comment commencer à intégrer l’IA dans son poste ?', options: ['Sur toutes les tâches à la fois', 'Sur deux tâches répétitives, en mesurant le gain', 'Sur les tâches les plus sensibles d’abord'], answer: 1, explain: 'Peu de tâches, bien choisies et mesurées : c’est ainsi que l’usage s’installe.' },
  ],
};
