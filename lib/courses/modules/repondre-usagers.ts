import type { Module } from '../types';

/** T9 · Répondre aux clients et aux usagers. */
export const repondreUsagers: Module = {
  slug: 'repondre-clients-usagers',
  code: 'T9',
  title: 'Répondre aux clients et aux usagers',
  minutes: 15,
  updated: '2026-12-17',
  summary: 'Des réponses claires, justes et humaines plus vite : modèles, langage simple, et ce qu’il ne faut jamais déléguer.',
  objectives: [
    'Construire des réponses types fiables à partir de vos règles',
    'Réécrire une réponse administrative en langage clair',
    'Savoir quand une réponse doit rester entièrement humaine',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Fatou, agente d’accueil dans une maison France Services',
      text: 'Fatou reçoit chaque jour des dizaines de questions écrites : pièces à fournir, délais, démarches en ligne. Les réponses existent, dispersées dans des fiches. Certains usagers ne comprennent pas les termes administratifs.',
    },
    { t: 'p', text: 'L’IA est très bonne pour **reformuler** et **adapter** une réponse. Elle est dangereuse quand elle **invente** une règle : un délai, une pièce justificative, une condition d’éligibilité. La méthode : vous lui donnez la règle, elle l’écrit bien.' },
    { t: 'h', text: 'Toujours partir de votre source' },
    { t: 'prompt', title: 'Réponse à partir d’une fiche', text: 'Voici la fiche officielle sur [démarche] : [coller la fiche ou le passage].\nVoici la question de l’usager (anonymisée) : [coller].\nRédige une réponse en langage clair, 8 lignes maximum, vouvoiement.\nUtilise uniquement les informations de la fiche. Si la fiche ne répond pas, dis-le et propose d’orienter la personne.' },
    { t: 'h', text: 'Le langage clair' },
    {
      t: 'views', title: 'La même réponse, en langage clair',
      labels: ['Administratif', 'Langage clair'],
      lines: [
        [{ a: 'Nous accusons réception de votre demande.', b: 'Nous avons bien reçu votre demande.' }],
        [{ a: 'Celle-ci ne pourra être instruite qu’à réception de', b: 'Pour la traiter, il nous manque encore' }, ' ', { a: 'l’ensemble des pièces justificatives visées à l’article 3 du règlement.', b: 'votre justificatif de domicile de moins de trois mois.' }],
        [{ a: '', b: 'Vous pouvez l’envoyer en réponse à ce message.' }],
      ],
      notes: ['Tout est exact, et l’usager ne sait toujours pas quoi faire.', 'La pièce est nommée, le geste à faire aussi. C’est Fatou qui a précisé laquelle manquait : l’IA n’avait pas à le deviner.'],
      caption: 'Exemple fictif.',
    },
    { t: 'p', text: 'Demandez : « Réécris ce texte pour qu’il soit compris par une personne qui lit difficilement le français : phrases courtes, mots courants, une information par phrase. » Vérifiez ensuite que rien n’a été perdu ni ajouté.' },
    { t: 'callout', tone: 'warn', title: 'Ce qui reste humain', text: 'Une réponse qui annonce un refus, une situation de détresse, une réclamation grave ou une décision sur les droits d’une personne doit être relue et assumée par une personne, quand elle n’est pas écrite entièrement à la main.' },
    {
      t: 'sort',
      title: 'Exercice · L’IA peut-elle préparer la réponse ?',
      instructions: 'Rangez chaque demande reçue.',
      columns: ['Brouillon IA puis relecture', 'Réponse entièrement humaine'],
      items: [
        { text: '« Quels sont vos horaires pendant les vacances ? »', col: 0, why: 'Information générale, à partir de vos horaires officiels.' },
        { text: '« Je n’arrive plus à payer mon loyer, je ne sais plus quoi faire. »', col: 1, why: 'Situation de détresse : écoute et orientation par une personne.' },
        { text: '« Quelles pièces pour renouveler une carte d’identité ? »', col: 0, why: 'Réponse à partir de la fiche officielle, en langage clair.' },
        { text: 'Notification d’un refus d’aide', col: 1, why: 'Décision sur les droits d’une personne : elle doit être assumée et expliquée par un agent.' },
        { text: '« Pouvez-vous m’expliquer ce courrier des impôts ? »', col: 0, why: 'L’IA aide à reformuler en langage clair ; l’agent vérifie l’explication.' },
      ],
    },
    { t: 'keypoints', items: [
      'Donnez la règle à l’IA ; ne lui demandez pas de la deviner.',
      'Exigez « uniquement les informations de la fiche ».',
      'Le langage clair est l’un des meilleurs usages : vérifiez que rien n’est perdu.',
      'Refus, détresse, réclamation grave : une personne écrit ou assume la réponse.',
    ] },
  ],
  quiz: [
    { q: 'Quelle est la principale source d’erreur quand l’IA répond à un usager ?', options: ['Les fautes d’orthographe', 'Une règle, un délai ou une pièce inventés', 'Une réponse trop polie'], answer: 1, explain: 'D’où la méthode : partir de la fiche officielle et l’imposer comme seule source.' },
    { q: 'Que faire si la fiche ne couvre pas la question ?', options: ['Laisser l’IA compléter', 'Le dire et orienter la personne', 'Ne pas répondre'], answer: 1, explain: 'Mieux vaut orienter que risquer une information fausse.' },
    { q: 'Quelle réponse doit rester humaine ?', options: ['Les horaires d’ouverture', 'La liste des pièces d’une démarche', 'L’annonce d’un refus d’aide'], answer: 2, explain: 'Une décision sur les droits d’une personne s’assume et s’explique par un agent.' },
  ],
};
