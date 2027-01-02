import type { Module } from '../types';

/** T1 · Écrire courriels et courriers. */
export const ecrire: Module = {
  slug: 'ecrire-courriels-courriers',
  code: 'T1',
  title: 'Écrire courriels et courriers avec l’IA',
  minutes: 15,
  updated: '2026-12-17',
  summary: 'Du brouillon au message envoyé : donner le contexte, régler le ton, relire comme si vous signiez.',
  objectives: [
    'Obtenir un premier jet utile en une seule demande',
    'Régler le ton : plus ferme, plus chaleureux, plus simple',
    'Répondre à un message difficile sans perdre son calme ni son style',
    'Relire efficacement avant d’envoyer',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Karim, assistant de direction dans une PME',
      text: 'Karim passe chaque matin 45 minutes sur sa messagerie : relances, confirmations, réponses à des réclamations. Les messages sont courts, mais chacun demande de trouver le bon ton. Il veut gagner du temps sans que ses messages sonnent « robot ».',
    },
    { t: 'p', text: 'L’IA écrit vite et proprement. Ce qui lui manque, c’est **ce que vous savez** : qui est le destinataire, ce qui s’est passé avant, ce que vous voulez obtenir. Plus vous donnez ce contexte, moins vous aurez à corriger.' },
    { t: 'h', text: 'La demande type pour un courriel' },
    { t: 'prompt', title: 'Modèle à adapter', text: 'Rédige un courriel à [destinataire et sa relation avec moi].\nContexte : [ce qui s’est passé, en 2 ou 3 phrases].\nObjectif : [ce que j’attends : une réponse, un rendez-vous, un paiement…].\nTon : [cordial, ferme, chaleureux], vouvoiement.\nLongueur : 6 lignes maximum, avec un objet de message.\nNe promets rien que je n’ai pas indiqué.' },
    {
      t: 'build', title: 'Ce que vous savez change le message',
      base: 'Écris un mail de relance pour une facture.',
      parts: [
        { label: 'Les faits', text: 'Facture n° 2026-118 de 1 450 €, envoyée le 4 novembre.' },
        { label: 'La relation', text: 'Client fidèle, qui paie d’habitude à temps.' },
        { label: 'L’objectif', text: 'Obtenir le paiement ; proposer un appel si un problème bloque.' },
        { label: 'Le ton', text: 'Cordial mais clair, vouvoiement, 5 lignes.' },
      ],
      resultLabel: 'Le courriel obtenu',
      result: [
        { part: 3, before: 'Madame, Monsieur, nous nous permettons par la présente de revenir vers vous…', after: 'Bonjour Madame Lenoir,' },
        { part: 0, before: 'Sauf erreur de notre part, une facture demeure impayée à ce jour.', after: 'La facture n° 2026-118 de 1 450 €, envoyée le 4 novembre, n’est pas encore réglée.' },
        { part: 1, before: 'Sans règlement sous 48 h, nous engagerons une procédure de recouvrement.', after: 'Vous réglez toujours dans les délais, je pense donc à un simple oubli.' },
        { part: 2, before: 'Cordialement.', after: 'Si quelque chose bloque, dites-moi quand vous appeler. Bien cordialement, Karim' },
      ],
      caption: 'Exemple fictif. Sans la relation, l’IA menace un client fidèle.',
    },
    { t: 'h', text: 'Régler le ton en une phrase' },
    { t: 'p', text: 'Le premier jet ne vous plaît pas ? Ne réécrivez pas tout : demandez un ajustement précis. « Plus court. » « Moins formel. » « Plus ferme, sans être agressif. » « Retire les formules toutes faites. » « Garde ma formule de politesse habituelle : *Bien cordialement, Karim*. »' },
    { t: 'h', text: 'Le message difficile' },
    { t: 'p', text: 'Face à un message agressif, l’IA est un bon tampon : collez le message reçu (sans les coordonnées de l’expéditeur), dites ce que vous pouvez accepter ou non, et demandez une réponse **factuelle, calme et ferme**. Puis laissez reposer cinq minutes avant d’envoyer.' },
    {
      t: 'rewrite',
      title: 'Exercice · Rédigez la demande',
      instructions: 'Un usager se plaint de ne pas avoir reçu de réponse à sa demande d’inscription depuis trois semaines. Écrivez la demande que vous feriez à l’IA pour préparer la réponse.',
      criteria: [
        { label: 'Donner le contexte (délai, objet de la demande)', keywords: ['semaine', 'inscription', 'délai', 'retard', 'depuis'] },
        { label: 'Fixer l’objectif (s’excuser, informer, proposer une solution)', keywords: ['excuse', 'solution', 'propos', 'inform', 'délai de traitement', 'prochaine étape'] },
        { label: 'Préciser le ton et le vouvoiement', keywords: ['ton', 'vouvoi', 'cordial', 'courtois', 'calme', 'empath'] },
        { label: 'Limiter la longueur', keywords: ['ligne', 'court', 'bref', 'phrases', 'mots'] },
        { label: 'Interdire les promesses non confirmées', keywords: ['promet', 'engage', 'invente', 'pas de date'] },
      ],
      model: 'Rédige la réponse à un usager qui n’a pas eu de nouvelles de sa demande d’inscription depuis trois semaines. Contexte : le service a pris du retard, la demande est complète et sera traitée d’ici la fin de la semaine prochaine. Objectif : présenter des excuses sincères, donner ce délai et indiquer qui contacter en cas de question. Ton courtois et chaleureux, vouvoiement, 6 lignes maximum. Ne promets rien d’autre que ce délai.',
    },
    { t: 'h', text: 'Relire en 30 secondes' },
    { t: 'list', items: [
      '**Les faits** : dates, montants, noms, pièces jointes annoncées.',
      '**Les promesses** : l’IA ajoute volontiers « nous vous rappellerons demain ». L’avez-vous décidé ?',
      '**Le style** : supprimez les formules qui ne vous ressemblent pas.',
      '**La confidentialité** : aucune donnée personnelle n’a été collée dans un outil non autorisé.',
    ] },
    { t: 'keypoints', items: [
      'Contexte, objectif, ton, longueur : quatre éléments suffisent pour un bon premier jet.',
      'Ajustez par petites demandes plutôt que de tout réécrire.',
      'Face à un message difficile, l’IA aide à rester factuel et calme.',
      'Relisez faits, promesses et style : c’est vous qui signez.',
    ] },
  ],
  quiz: [
    { q: 'Qu’est-ce qui manque le plus souvent à l’IA pour écrire un bon courriel ?', options: ['Le vocabulaire', 'Le contexte que vous seul connaissez', 'La grammaire'], answer: 1, explain: 'Le destinataire, l’historique et l’objectif viennent de vous.' },
    { q: 'Le premier jet est trop long et trop formel. Que faites-vous ?', options: ['Je recommence une nouvelle conversation', 'Je demande « plus court et moins formel »', 'Je le réécris entièrement moi-même'], answer: 1, explain: 'Un ajustement ciblé est plus rapide et garde ce qui était bon.' },
    { q: 'Que faut-il vérifier en priorité avant d’envoyer ?', options: ['Les faits et les promesses ajoutées', 'Le nombre de mots', 'La police de caractères'], answer: 0, explain: 'L’IA peut ajouter un engagement que vous n’avez pas pris.' },
  ],
};
