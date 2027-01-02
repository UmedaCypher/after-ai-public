import type { Module } from '../types';

/** T3 · Réunions : préparer, transcrire, compte rendu. */
export const reunions: Module = {
  slug: 'reunions-comptes-rendus',
  code: 'T3',
  title: 'Réunions : préparer, transcrire, rédiger le compte rendu',
  minutes: 15,
  updated: '2026-12-17',
  summary: 'Un ordre du jour en deux minutes, un compte rendu fidèle le jour même, et les règles pour enregistrer sans risque.',
  objectives: [
    'Préparer un ordre du jour et des questions avec l’IA',
    'Passer de notes brutes ou d’une transcription à un compte rendu structuré',
    'Connaître les règles avant d’enregistrer ou de transcrire une réunion',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Marc, chef de service dans un conseil départemental',
      text: 'Marc anime six réunions par semaine. Les comptes rendus partent avec trois jours de retard, quand ils partent. Personne ne sait plus qui devait faire quoi.',
    },
    { t: 'p', text: 'Le compte rendu est l’une des tâches où l’IA fait gagner le plus de temps : elle structure très bien des notes en désordre. Mais elle ne sait que ce que vous lui donnez, et une réunion contient souvent des informations sensibles.' },
    { t: 'h', text: 'Avant : préparer' },
    { t: 'prompt', title: 'Ordre du jour', text: 'Je prépare une réunion de [durée] avec [participants et rôles].\nObjectif : [décision à prendre ou information à partager].\nPropose un ordre du jour minuté, les questions à trancher pour chaque point, et les documents à envoyer avant.' },
    { t: 'h', text: 'Pendant : enregistrer ou noter ?' },
    { t: 'callout', tone: 'warn', title: 'Avant d’enregistrer ou de transcrire', text: 'Informez tous les participants et recueillez leur accord. Utilisez uniquement un outil autorisé par votre organisation : une réunion contient des voix et souvent des données personnelles. Pour une réunion sensible (RH, situation individuelle, négociation), prenez plutôt des notes.' },
    { t: 'p', text: 'Des notes en style télégraphique suffisent très bien : « point budget : +12 k demandé par Sylvie, refus, revoir en mars ». L’IA s’occupe de la mise en forme.' },
    { t: 'h', text: 'Après : le compte rendu' },
    { t: 'prompt', title: 'Compte rendu', text: 'Voici mes notes de réunion : [coller].\nRédige un compte rendu en quatre parties : participants, décisions prises, actions (qui, quoi, pour quand) dans un tableau, points en suspens.\nN’ajoute aucune information absente des notes. Si une action n’a pas de responsable ou d’échéance, écris « à préciser ».' },
    {
      t: 'views', title: 'Des notes de Marc au compte rendu',
      labels: ['Ses notes', 'Le compte rendu'],
      lines: [
        [{ a: 'budget : +12 k demandé par Sylvie, refus, revoir en mars', b: 'Décision : la demande de 12 000 € supplémentaires est refusée. Le point sera réexaminé en mars.' }],
        [{ a: 'véhicule en panne, Paul voit garage vendredi', b: 'Action : faire réparer le véhicule. Responsable : Paul. Échéance : vendredi.' }],
        [{ a: 'affiche accueil à refaire !!', b: 'Action : refaire l’affiche d’accueil. Responsable : à préciser. Échéance : à préciser.' }],
      ],
      notes: ['Trois lignes griffonnées pendant la réunion. Cela suffit.', 'Personne n’a dit qui refait l’affiche, et le compte rendu le montre. Sans la dernière consigne, l’IA aurait comblé le trou avec un nom et une date plausibles, partis dans la boîte de tout le monde.'],
      caption: 'Exemple fictif. L’IA a mis en forme, elle n’a rien ajouté.',
    },
    {
      t: 'sort',
      title: 'Exercice · Enregistrer ou pas ?',
      instructions: 'Pour chaque réunion, choisissez la pratique adaptée.',
      columns: ['Transcription possible, avec accord', 'Notes seulement'],
      items: [
        { text: 'Réunion de lancement d’un projet de voirie', col: 0, why: 'Pas de donnée sensible : avec l’accord des participants et un outil autorisé, la transcription aide.' },
        { text: 'Entretien annuel d’un agent', col: 1, why: 'Situation individuelle et données RH : des notes, partagées avec la personne.' },
        { text: 'Commission d’attribution d’aides sociales', col: 1, why: 'Données personnelles sensibles sur des usagers : pas de transcription par un outil d’IA.' },
        { text: 'Point d’équipe hebdomadaire sur le planning', col: 0, why: 'Contenu opérationnel, rien de sensible.' },
        { text: 'Négociation avec un fournisseur', col: 1, why: 'Informations commerciales confidentielles : notes internes.' },
      ],
    },
    { t: 'keypoints', items: [
      'L’IA prépare l’ordre du jour et structure les notes en compte rendu.',
      'Enregistrer ou transcrire : accord des participants et outil autorisé, sinon des notes.',
      'Exigez « aucune information absente des notes » et « à préciser » pour les trous.',
      'Envoyez le compte rendu le jour même : c’est là que le gain est le plus visible.',
    ] },
  ],
  quiz: [
    { q: 'Que faut-il avant de transcrire une réunion avec un outil d’IA ?', options: ['Rien, c’est un usage interne', 'L’information et l’accord des participants, et un outil autorisé', 'Seulement l’accord du chef de service'], answer: 1, explain: 'Les voix et les propos sont des données personnelles : transparence et outil autorisé sont indispensables.' },
    { q: 'Une action n’a pas de responsable dans vos notes. Que doit faire l’IA ?', options: ['Désigner la personne la plus probable', 'Écrire « à préciser »', 'Supprimer l’action'], answer: 1, explain: 'Un responsable inventé crée de la confusion ; un trou signalé se corrige.' },
    { q: 'Pour quelle réunion préférer des notes ?', options: ['Un point planning', 'Un entretien individuel avec un agent', 'Un lancement de projet'], answer: 1, explain: 'Les situations individuelles et les données RH ne se transcrivent pas avec un outil d’IA.' },
  ],
};
