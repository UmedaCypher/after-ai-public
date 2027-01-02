import type { Module } from '../types';

/** M8 · Manager une équipe qui travaille avec l’IA. Formation « Manager une équipe qui travaille avec l’IA ». */
export const managerIa: Module = {
  slug: 'manager-une-equipe-avec-l-ia',
  code: 'M8',
  title: 'Manager une équipe qui travaille avec l’IA',
  minutes: 20,
  updated: '2026-12-28',
  summary: 'Répartir le travail, tenir la qualité, évaluer justement et sortir l’usage caché de l’ombre quand une partie du travail de l’équipe passe par l’IA.',
  objectives: [
    'Répartir le travail en tenant compte de ce que l’IA change pour chaque profil',
    'Fixer des règles de qualité proportionnées au risque',
    'Évaluer le travail sur le résultat et le jugement, pas sur le volume',
    'Traiter l’usage caché de l’IA et décider ce que l’on fait du temps gagné',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Julien, responsable du service client d’une PME de vente en ligne (9 personnes)',
      text: 'Depuis quelques mois, Julien constate que deux conseillers répondent deux fois plus vite que les autres. L’un utilise l’assistant fourni par l’entreprise ; l’autre, il le découvre par hasard, passe par un outil gratuit sur son téléphone. Une conseillère expérimentée refuse de s’en servir. Et sa direction lui demande déjà s’il peut absorber 20 % de demandes en plus « grâce à l’IA ».',
    },
    { t: 'p', text: 'L’IA ne change pas seulement les outils : elle change la façon dont le travail se répartit, se contrôle et se reconnaît. Le rôle du manager n’est pas de devenir expert des outils, mais de garder la main sur **qui fait quoi**, **avec quel niveau de qualité**, et **au bénéfice de qui**.' },
    { t: 'h', text: 'Ce que montrent les études' },
    { t: 'p', text: 'Une étude de chercheurs de Stanford et du MIT (Brynjolfsson, Li et Raymond, NBER, 2023) a suivi **5 179 conseillers** d’un service client équipés d’un assistant d’IA, et mesuré les demandes résolues par heure.' },
    {
      t: 'bars', title: 'Gain de productivité avec l’assistant', max: 40,
      items: [
        { label: 'Ensemble des conseillers', value: 14, display: '+14 %', text: 'En moyenne, **14 %** de demandes résolues en plus par heure.' },
        { label: 'Débutants et moins expérimentés', value: 34, display: '+34 %', text: 'L’effet est bien plus fort pour eux : **34 %**. L’assistant leur souffle les bonnes pratiques des meilleurs.' },
        { label: 'Plus expérimentés', value: 0, display: 'effet minime', text: 'Presque rien pour les plus expérimentés : l’outil leur propose ce qu’ils savent déjà faire.' },
      ],
      caption: 'Source : Brynjolfsson, Li et Raymond, NBER, 2023. Un seul service client, une seule entreprise : une tendance, pas une promesse pour votre équipe.',
    },
    { t: 'callout', tone: 'info', title: 'Ce que cela implique pour un manager', text: 'L’outil diffuse en partie le savoir-faire des meilleurs vers les débutants. Les experts restent indispensables : ce sont eux qui savent reconnaître une bonne réponse, enrichir les modèles et repérer les erreurs. Les écarter parce qu’ils « gagnent moins » avec l’outil serait un contresens.' },
    { t: 'p', text: 'L’usage, lui, dépasse souvent ce que l’entreprise a prévu. Dans le **Work Trend Index 2024** de Microsoft et LinkedIn (enquête auprès de 31 000 personnes dans 31 pays), 75 % des travailleurs du savoir déclaraient utiliser l’IA au travail, et **78 % de ces utilisateurs** apportaient leurs propres outils. C’est ce qu’on appelle l’**usage caché**, ou « shadow AI ».' },
    { t: 'h', text: 'Cinq chantiers pour le manager' },
    { t: 'cards', items: [
      { title: 'Répartir', text: 'Raisonner par tâches, pas par personnes : quelles tâches l’IA prépare, lesquelles restent entièrement humaines (réclamations sensibles, clients en difficulté). Confier aux experts la relecture et l’amélioration des modèles.' },
      { title: 'Tenir la qualité', text: 'Des règles de contrôle proportionnées au risque : relecture par l’auteur pour un message simple, relecture par un pair ou validation pour un geste commercial, un remboursement ou une réponse juridique.' },
      { title: 'Évaluer', text: 'Juger le résultat (problème résolu, client satisfait, erreurs évitées) et le jugement (savoir quand ne pas suivre l’IA), pas le nombre de messages envoyés ni l’usage ou non de l’outil.' },
      { title: 'Sortir l’usage caché de l’ombre', text: 'Ne pas sanctionner d’emblée : comprendre pourquoi l’outil officiel ne suffit pas, offrir une solution autorisée, rappeler les règles sur les données.' },
      { title: 'Reconnaître le temps gagné', text: 'Décider explicitement, avec l’équipe, ce que devient le temps libéré : qualité, formation, tâches délaissées, ou charge supplémentaire assumée et discutée. Pas d’augmentation silencieuse des objectifs.' },
    ] },
    { t: 'callout', tone: 'warn', title: 'Le piège du « vous avez l’IA, donc faites plus »', text: 'Augmenter les objectifs dès qu’un outil arrive, sans mesure ni discussion, transforme un gain en intensification du travail. Les équipes le comprennent vite et cessent de partager leurs astuces. Mesurez d’abord, discutez ensuite de la répartition du gain.' },
    { t: 'h', text: 'Voir faire : fixer des objectifs' },
    { t: 'compare',
      bad: { label: 'Objectif mal posé', text: '« Avec l’IA, chacun doit traiter 60 demandes par jour au lieu de 40. Les conseillers qui n’utilisent pas l’outil devront s’y mettre. »' },
      good: { label: 'Objectif bien posé', text: '« Pendant deux mois, on mesure le temps de traitement et le taux de réclamations rouvertes. Les réponses sur les remboursements sont relues par un pair. Une partie du temps gagné sert à rappeler les clients mécontents. On fait le point ensemble en juin avant de revoir les objectifs. »' },
    },
    {
      t: 'sort',
      title: 'Exercice 1 · Encourager, encadrer ou proscrire ?',
      instructions: 'Rangez chaque pratique observée dans l’équipe de Julien.',
      columns: ['À encourager', 'À encadrer', 'À proscrire'],
      items: [
        { text: 'Un conseiller partage en réunion les consignes qui lui donnent les meilleures réponses de l’assistant', col: 0, why: 'Le partage de pratiques diffuse le savoir-faire et rend l’usage visible.' },
        { text: 'Un conseiller utilise un outil gratuit sur son téléphone pour reformuler des réponses, sans y mettre de données client', col: 1, why: 'Pas de faute grave, mais un usage hors cadre : il faut en parler, proposer l’outil autorisé et rappeler les règles.' },
        { text: 'Une conseillère colle l’historique complet d’un client (nom, adresse, commandes) dans un outil non validé', col: 2, why: 'Données personnelles envoyées hors de tout cadre : c’est précisément ce que la charte doit interdire.' },
        { text: 'L’assistant prépare un brouillon de réponse à une réclamation, que le conseiller adapte avant envoi', col: 0, why: 'Usage type : l’IA prépare, la personne juge et signe.' },
        { text: 'Les réponses accordant un geste commercial sont générées par l’IA et envoyées sans relecture', col: 2, why: 'Un engagement financier envoyé sans contrôle humain : le risque d’erreur n’est pas maîtrisé.' },
        { text: 'Une conseillère expérimentée préfère écrire elle-même les réponses aux clients en difficulté', col: 1, why: 'Choix souvent pertinent sur des situations sensibles. À discuter pour en faire une règle d’équipe plutôt qu’une exception individuelle.' },
      ],
    },
    {
      t: 'scenario',
      title: 'Exercice 2 · Mise en situation avec Julien',
      start: 'debut',
      steps: {
        debut: {
          text: 'Vous découvrez que Kevin, l’un de vos conseillers les plus rapides, utilise un outil d’IA gratuit sur son téléphone pour rédiger ses réponses. Que faites-vous ?',
          choices: [
            { label: 'Le convoquer pour un avertissement écrit, afin de marquer le coup.', next: 'fin-ombre', feedback: 'La sanction immédiate apprend surtout à l’équipe à mieux cacher ses usages. Vous perdez la visibilité sur les risques réels.' },
            { label: 'Lui demander en entretien ce qu’il fait avec l’outil, ce qu’il y met, et pourquoi l’assistant de l’entreprise ne lui suffit pas.', next: 'donnees', feedback: 'Comprendre avant de juger : vous apprenez à la fois le risque et le besoin.', good: true },
            { label: 'Ne rien dire : il est efficace.', next: 'fin-ombre', feedback: 'Vous ignorez quelles données sortent de l’entreprise. Et les autres conseillers en concluent que tout est permis.' },
          ],
        },
        donnees: {
          text: 'Kevin explique qu’il copie parfois le nom et le numéro de commande du client « pour que la réponse soit personnalisée ». L’outil de l’entreprise lui paraît plus lent. Que décidez-vous ?',
          choices: [
            { label: 'Rappeler la règle sur les données personnelles, lui demander d’arrêter cet outil, et remonter le problème de lenteur pour améliorer l’outil autorisé.', next: 'equipe', feedback: 'Règle claire sur le risque, écoute sur le besoin : le cadre devient crédible.', good: true },
            { label: 'Le laisser continuer en lui demandant seulement d’être prudent.', next: 'fin-ombre', feedback: 'Les données clients continuent de sortir vers un outil non validé. « Être prudent » n’est pas une règle.' },
          ],
        },
        equipe: {
          text: 'Votre direction vous demande d’absorber 20 % de demandes en plus « puisque l’équipe a l’IA ». Que répondez-vous ?',
          choices: [
            { label: 'Accepter et répartir la hausse sur toute l’équipe dès le mois prochain.', next: 'fin-charge', feedback: 'Sans mesure du gain réel, vous risquez d’intensifier le travail, surtout pour ceux qui gagnent peu avec l’outil.' },
            { label: 'Proposer deux mois de mesure (temps de traitement, qualité), puis une proposition chiffrée : une part du gain absorbe la hausse, une part sert à la qualité et à la formation.', next: 'fin-ok', feedback: 'Vous transformez une injonction en décision fondée sur des faits, et vous protégez la qualité.', good: true },
          ],
        },
        'fin-ok': { text: 'Les usages sont visibles, les règles sur les données sont comprises, et la discussion sur le temps gagné repose sur des chiffres. L’équipe continue de partager ses pratiques au lieu de les cacher.' },
        'fin-ombre': { text: 'L’usage caché continue, avec ses risques sur les données, et vous ne pouvez plus ni l’accompagner ni le corriger. Recommencez pour trouver un meilleur chemin.' },
        'fin-charge': { text: 'Trois mois plus tard, les délais remontent, les réclamations rouvertes aussi, et la conseillère la plus expérimentée demande à changer de service. Recommencez.' },
      },
    },
    {
      t: 'checklist',
      title: 'Exercice 3 · Préparez votre prochaine réunion d’équipe',
      instructions: 'Préparez un point de 30 minutes avec votre équipe sur l’usage de l’IA.',
      items: [
        'Faire dire, sans jugement, quels outils chacun utilise et pour quelles tâches.',
        'Recueillir une bonne pratique et une difficulté par personne.',
        'Rappeler les règles sur les données et les outils autorisés.',
        'Définir ensemble le niveau de relecture selon le type de réponse.',
        'Choisir un indicateur de qualité à suivre, en plus du volume.',
        'Annoncer comment sera discutée l’utilisation du temps gagné.',
      ],
    },
    { t: 'keypoints', items: [
      'L’IA aide surtout les débutants ; les experts deviennent les garants de la qualité.',
      'Le contrôle se proportionne au risque : relecture simple, relecture par un pair, validation.',
      'On évalue le résultat et le jugement, pas le volume ni l’usage de l’outil.',
      'L’usage caché se traite par l’écoute, une solution autorisée et des règles claires sur les données.',
      'Le temps gagné se mesure, puis se répartit de façon explicite avec l’équipe.',
    ] },
  ],
  quiz: [
    { q: 'Selon l’étude de Brynjolfsson, Li et Raymond (NBER, 2023), quels conseillers ont le plus gagné en productivité avec un assistant d’IA ?', options: ['Les plus expérimentés', 'Les débutants et les moins expérimentés', 'Tous de la même façon', 'Aucun, la productivité a baissé'], answer: 1, explain: 'Le gain moyen était de 14 %, et de 34 % pour les débutants ; il était minime pour les plus expérimentés.' },
    { q: 'Vous découvrez qu’un collaborateur utilise un outil d’IA non autorisé. Quelle est la première étape ?', options: ['Comprendre ce qu’il fait, quelles données il y met et pourquoi l’outil officiel ne lui suffit pas', 'Le sanctionner pour l’exemple', 'Interdire l’IA à toute l’équipe'], answer: 0, explain: 'L’écoute révèle à la fois le risque (les données) et le besoin (un outil plus adapté). La sanction immédiate pousse à cacher les usages.' },
    { q: 'Quel critère d’évaluation est le plus juste dans une équipe qui utilise l’IA ?', options: ['Le nombre de messages envoyés par jour', 'Le fait d’utiliser ou non l’outil', 'La qualité du résultat et la capacité à repérer quand l’IA se trompe'], answer: 2, explain: 'Le volume se gonfle facilement avec l’IA ; le jugement et la qualité restent la vraie valeur ajoutée.' },
    { q: 'Que faire du temps gagné grâce à l’IA ?', options: ['Augmenter immédiatement les objectifs individuels', 'Le mesurer, puis décider avec l’équipe de sa répartition entre charge, qualité et formation', 'N’en rien dire à la direction'], answer: 1, explain: 'Une décision explicite et fondée sur des mesures évite l’intensification silencieuse du travail et maintient la confiance.' },
  ],
};
