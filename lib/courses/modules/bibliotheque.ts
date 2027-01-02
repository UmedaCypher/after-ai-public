import type { Module } from '../types';

/** T13 · Sa bibliothèque de demandes réutilisables. */
export const bibliotheque: Module = {
  slug: 'bibliotheque-de-demandes',
  code: 'T13',
  title: 'Se constituer une bibliothèque de demandes',
  minutes: 10,
  updated: '2026-12-17',
  summary: 'Ne plus repartir de zéro : ranger ses meilleures demandes pour les réutiliser en un copier-coller.',
  objectives: [
    'Repérer les tâches qui reviennent chaque semaine',
    'Transformer une bonne demande en modèle à trous',
    'Ranger et partager ses modèles avec son équipe',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Léa, conseillère dans une mission locale',
      text: 'Léa a fini par trouver la demande parfaite pour préparer un entretien avec un jeune : questions, points de vigilance, pistes d’orientation. Une semaine plus tard, elle ne la retrouve plus et recommence à tâtonner.',
    },
    { t: 'p', text: 'La plupart du temps gagné avec l’IA vient de **quelques tâches qui reviennent**. Une bonne demande sur une tâche récurrente vaut d’être écrite une fois pour toutes, avec des trous à remplir.' },
    { t: 'h', text: 'Transformer une demande en modèle' },
    {
      t: 'views', title: 'De la demande d’un jour au modèle de toujours',
      labels: ['Demande de Léa', 'Modèle à trous'],
      lines: [
        ['Prépare un entretien d’accompagnement.'],
        ['Profil : ', { a: 'Kevin, 19 ans', b: '[âge]' }, ', ', { a: 'veut travailler dans la logistique', b: '[projet]' }, ', ', { a: 'n’a pas le permis', b: '[freins]' }, '.'],
        ['Propose 6 questions ouvertes, 3 points de vigilance et 3 pistes concrètes à explorer. Ton bienveillant, langage simple.'],
      ],
      notes: ['Cette demande marche très bien, une fois, pour une seule personne.', 'Trois trous à remplir, et la demande sert à tous les entretiens. Le savoir-faire (structure, ton, format) n’a pas bougé.'],
      caption: 'Exemple fictif.',
    },
    { t: 'p', text: 'Remarquez que le modèle ne contient **aucun prénom** : on ne garde pas de données personnelles dans une bibliothèque.' },
    { t: 'h', text: 'Où ranger ses modèles' },
    { t: 'list', items: [
      '**Un document partagé** de l’équipe, classé par tâche : le plus simple, et tout le monde en profite.',
      '**Les instructions personnalisées** ou les « projets » de votre assistant : le contexte permanent (votre fonction, votre style) est rappelé automatiquement.',
      '**Un assistant personnalisé** pour les tâches les plus fréquentes : c’est l’objet d’un module dédié.',
    ] },
    { t: 'callout', tone: 'tip', title: 'Le bon format pour chaque modèle', text: 'Un nom clair (« Relance facture cordiale »), la demande à trous, un exemple de bon résultat, et la date de dernière mise à jour.' },
    {
      t: 'checklist',
      title: 'Exercice · Votre bibliothèque en 10 minutes',
      instructions: 'À faire dans votre propre outil et votre propre document.',
      items: [
        'Lister trois tâches que vous faites au moins une fois par semaine.',
        'Pour la première, écrire une demande complète et la tester.',
        'Remplacer ce qui change par des [crochets], sans aucune donnée personnelle.',
        'L’enregistrer dans un document avec un nom clair et la date du jour.',
        'Partager le document avec un collègue qui fait la même tâche.',
      ],
    },
    { t: 'keypoints', items: [
      'Le temps gagné vient surtout de quelques tâches récurrentes.',
      'Un modèle à trous garde la structure, le ton et le format.',
      'Jamais de donnée personnelle dans un modèle.',
      'Une bibliothèque partagée profite à toute l’équipe.',
    ] },
  ],
  quiz: [
    { q: 'Que mettre entre crochets dans un modèle ?', options: ['Le ton et le format', 'Ce qui change à chaque utilisation', 'Les noms des personnes, pour les retrouver'], answer: 1, explain: 'Les crochets marquent les variables ; la structure et le ton restent fixes.' },
    { q: 'Pourquoi ne pas garder de prénom dans un modèle ?', options: ['Parce que c’est plus court', 'Pour ne pas conserver de données personnelles dans un document partagé', 'Parce que l’IA ne comprend pas les prénoms'], answer: 1, explain: 'Une bibliothèque se partage : elle ne doit contenir aucune donnée personnelle.' },
    { q: 'Quelles tâches méritent un modèle ?', options: ['Celles qui reviennent souvent', 'Celles qu’on fait une fois par an', 'Toutes, sans exception'], answer: 0, explain: 'Le gain est maximal sur les tâches récurrentes.' },
  ],
};
