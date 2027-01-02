import type { Module } from '../types';

/** P1 · Où l'IA crée de la valeur dans une organisation. Pour les décideurs publics comme pour les dirigeants de PME. */
export const valeurOrganisation: Module = {
  slug: 'ou-l-ia-cree-de-la-valeur',
  code: 'P1',
  title: 'Où l’IA crée de la valeur dans une organisation',
  minutes: 15,
  updated: '2026-12-28',
  summary: 'Raisonner par tâches plutôt que par métiers pour repérer où l’IA fait gagner du temps ou de la qualité, et où elle n’apporte rien.',
  objectives: [
    'Distinguer les tâches où l’IA apporte une valeur nette de celles où elle n’apporte rien ou crée un risque',
    'Appliquer quatre critères simples pour évaluer un usage avant de l’engager',
    'Choisir un premier chantier réaliste plutôt qu’un déploiement général',
    'Cartographier les tâches de sa propre organisation',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Hélène, directrice générale des services d’une agglomération, et Karim, dirigeant d’une PME de 45 salariés',
      text: 'La même semaine, Hélène reçoit une demande du président : « Qu’est-ce que l’IA peut faire pour nos services ? » Karim, lui, entend son comité de direction réclamer « un plan IA » parce qu’un concurrent en a annoncé un. Tous deux ont le même problème : la question est posée à l’échelle de l’organisation entière, alors que la réponse se trouve à l’échelle des tâches.',
    },
    { t: 'p', text: 'L’IA générative ne remplace pas un service ni un métier : elle intervient sur des **tâches**. Rédiger un premier jet, retrouver une information dans un corpus, résumer, classer, reformuler. Une organisation crée de la valeur avec l’IA quand elle repère les tâches où ces capacités font gagner du temps ou de la qualité, et qu’elle organise la vérification humaine qui va avec.' },
    { t: 'callout', tone: 'info', title: 'Où en sont les entreprises françaises', text: 'Selon l’INSEE (enquête sur les technologies de l’information dans les entreprises, 2025), **18 %** des sociétés de 10 personnes ou plus utilisaient au moins une technologie d’IA en 2025, soit huit points de plus qu’en 2024, et 58 % des sociétés de 250 personnes ou plus. Parmi celles qui ne l’utilisent pas, **71 %** déclarent ne pas en voir l’utilité. Le premier frein n’est donc pas la technologie : c’est l’identification des usages.' },
    { t: 'h', text: 'Quatre critères pour juger une tâche' },
    {
      t: 'flow', title: 'Une tâche passe les quatre filtres',
      nodes: [
        { label: 'Tâche', icon: 'document' }, { label: 'Volume', icon: 'boucle' }, { label: 'Texte', icon: 'message' },
        { label: 'Vérification', icon: 'humain', kind: 'humain' }, { label: 'Données', icon: 'dossier' }, { label: 'Essai', icon: 'valide' },
      ],
      steps: [
        { at: 0, text: 'Prenons une tâche courante et posons quatre questions.', sample: 'Rédiger les comptes rendus de réunion' },
        { at: 1, text: '**Volume et répétition** : revient-elle souvent ? Un gain de quelques minutes répété cent fois par mois compte davantage qu’un gain spectaculaire mais rare.', sample: 'Oui : plusieurs par semaine' },
        { at: 2, text: '**Matière textuelle** : s’agit-il de lire, écrire, résumer, reformuler ? C’est là que les assistants sont les plus solides. Le calcul exact et la donnée chiffrée le sont beaucoup moins.', sample: 'Oui : des notes à mettre en forme' },
        { at: 3, text: '**Vérification possible** : une personne compétente peut-elle contrôler vite ? Si vérifier prend autant de temps que faire, le gain disparaît. Si personne ne peut vérifier, le risque apparaît.', sample: 'Oui : un participant relit en cinq minutes' },
        { at: 4, text: '**Données autorisées** : les informations peuvent-elles être confiées à l’outil choisi ? Pas de données personnelles sensibles ni de secrets d’affaires dans un outil non contractualisé.', sample: 'Oui, sauf les réunions sur des situations individuelles' },
        { at: 5, text: 'Quatre oui : la tâche mérite un essai. Un seul non suffit à l’arrêter, ou à revoir son périmètre.' },
      ],
      caption: 'Exemple fictif. Refaites le trajet avec une tâche de votre service.',
    },
    { t: 'h', text: 'Là où la valeur est réelle' },
    { t: 'list', items: [
      '**Premiers jets d’écrits courants** : courriers, notes, fiches, offres d’emploi, réponses à des réclamations. Côté public comme côté entreprise, c’est le gisement le plus large et le plus sûr, à condition de relire.',
      '**Recherche dans ses propres documents** : retrouver une clause dans des contrats, une règle dans un règlement intérieur, une délibération ancienne, avec citation de la source.',
      '**Synthèse** : résumer un rapport, un appel d’offres, une série de retours clients ou de contributions à une concertation, en gardant l’accès aux textes d’origine.',
      '**Langage clair et accessibilité** : rendre lisible un courrier administratif, une notice technique, un contrat de vente pour un public non spécialiste.',
    ] },
    { t: 'callout', tone: 'warn', title: 'Là où elle n’apporte rien, ou crée un risque', text: 'Décider seul d’une situation individuelle (une aide, un recrutement, un licenciement), produire un chiffre qui sera repris sans contrôle, remplacer une relation humaine qui fait la qualité du service, ou traiter des données qu’on n’a pas le droit de confier à l’outil. Dans ces cas, le gain affiché masque un coût juridique, humain ou de réputation.' },
    {
      t: 'compare',
      bad: { label: 'Approche « plan IA » général', text: 'On achète des licences pour tout le monde, on annonce un gain de productivité global, on mesure le nombre de connexions. Six mois plus tard, l’usage est concentré sur quelques personnes déjà à l’aise, personne ne sait ce qui a été gagné, et un incident (une donnée client collée dans un outil grand public) fait tout suspendre.' },
      good: { label: 'Approche par tâches', text: 'On liste avec deux ou trois équipes les tâches qui les occupent le plus, on retient celles qui remplissent les quatre critères, on teste sur six semaines avec un outil autorisé, on mesure le temps passé avant et après, et on écrit la règle de vérification. On étend ensuite ce qui a marché, et on abandonne le reste sans regret.' },
    },
    {
      t: 'prompt',
      title: 'Faire l’inventaire des tâches d’un service avec un assistant',
      text: 'Voici la description d’un service de [nombre] personnes : [missions, publics, outils]. Liste les quinze tâches qui prennent le plus de temps dans ce type de service. Pour chacune, indique : la fréquence probable, si elle repose surtout sur du texte, qui pourrait vérifier un résultat produit par une IA et en combien de temps, et le type de données manipulées. Ne propose pas d’outil. Signale les tâches où une IA ne devrait pas intervenir et pourquoi.',
    },
    { t: 'p', text: 'Cette liste n’est qu’un point de départ : elle décrit un service type, pas le vôtre. Elle se corrige avec les équipes, qui savent où passe réellement leur temps.' },
    {
      t: 'sort',
      title: 'Exercice 1 · Valeur nette ou fausse bonne idée ?',
      instructions: 'Rangez chaque tâche selon que l’IA y apporte une valeur réelle (avec relecture) ou non. Pensez aux quatre critères.',
      columns: ['L’IA apporte une valeur réelle', 'L’IA n’apporte pas de valeur, ou crée un risque'],
      items: [
        { text: 'Rédiger le premier jet des réponses aux réclamations les plus fréquentes', col: 0, why: 'Tâche répétitive, textuelle, facile à vérifier par l’agent ou le chargé de clientèle qui connaît le dossier.' },
        { text: 'Classer automatiquement les candidatures et écarter les moins bien notées', col: 1, why: 'Décision individuelle sur une personne, risque de biais, et système classé à haut risque par le règlement européen sur l’IA. Ce n’est pas un gain, c’est une exposition.' },
        { text: 'Résumer un rapport de 60 pages pour une réunion de direction ou un bureau communautaire', col: 0, why: 'Gain de temps important, à condition de vérifier par sondage les points repris et de garder le rapport sous la main.' },
        { text: 'Calculer le montant d’une subvention ou d’une remise selon une grille tarifaire', col: 1, why: 'Un tableur ou le logiciel métier fait ce calcul de façon exacte et traçable. Un assistant conversationnel peut se tromper sans le signaler.' },
        { text: 'Retrouver dans vingt contrats fournisseurs les clauses de reconduction tacite', col: 0, why: 'Recherche dans ses propres documents, avec citation de la clause : vérification rapide, gain réel.' },
        { text: 'Remplacer l’accueil téléphonique par un agent conversationnel sans possibilité de joindre un humain', col: 1, why: 'Le gain apparent se paie en qualité de service et en confiance. L’accueil peut être outillé, pas supprimé sans recours humain.' },
        { text: 'Réécrire en langage clair un courrier administratif ou des conditions générales', col: 0, why: 'Matière textuelle, vérification simple : le sens doit rester exact. Bénéfice direct pour les usagers et les clients.' },
        { text: 'Produire les chiffres clés d’un rapport annuel sans source fournie', col: 1, why: 'Un assistant peut inventer un chiffre plausible. Les chiffres viennent des données de l’organisation, pas du modèle.' },
      ],
    },
    {
      t: 'checklist',
      title: 'Exercice 2 · Repérer trois tâches dans votre organisation',
      instructions: 'Avec un responsable d’équipe, prenez une demi-heure pour identifier un premier chantier. Cochez chaque étape une fois réalisée.',
      items: [
        'J’ai listé les dix tâches qui prennent le plus de temps dans une équipe, avec les personnes qui les font',
        'Pour chacune, j’ai vérifié les quatre critères : volume, texte, vérification possible, données autorisées',
        'J’ai retenu au plus trois tâches qui remplissent les quatre critères',
        'J’ai écarté explicitement les tâches qui touchent à une décision individuelle',
        'J’ai noté le temps passé aujourd’hui sur ces tâches, pour pouvoir comparer après un essai',
        'J’ai identifié qui vérifiera les résultats et selon quelle règle',
      ],
    },
    { t: 'keypoints', items: [
      'La valeur de l’IA se repère tâche par tâche, pas métier par métier ni à l’échelle de toute l’organisation.',
      'Quatre critères : volume, matière textuelle, vérification possible, données autorisées.',
      'Les gains les plus sûrs portent sur l’écrit courant, la recherche documentaire, la synthèse et le langage clair.',
      'Décider d’une situation individuelle ou produire un chiffre sans source ne sont pas des gains, mais des risques.',
      'Un premier chantier limité, mesuré avant et après, vaut mieux qu’un plan général.',
    ] },
  ],
  quiz: [
    {
      q: 'Selon l’INSEE, quelle est la principale raison invoquée par les entreprises qui n’utilisent pas l’IA en 2025 ?',
      options: ['Le coût des outils', 'Elles n’en voient pas l’utilité', 'L’interdiction par la réglementation', 'L’opposition des salariés'],
      answer: 1,
      explain: '71 % des sociétés non utilisatrices déclarent ne pas en voir l’utilité (INSEE, 2025). D’où l’intérêt de raisonner par tâches pour identifier des usages concrets.',
    },
    {
      q: 'Une tâche réunit volume, matière textuelle et données autorisées, mais vérifier le résultat prend autant de temps que le produire. Que conclure ?',
      options: ['Le gain est quasi nul : ce n’est pas un bon premier chantier', 'C’est un excellent candidat', 'Il faut supprimer la vérification', 'Il faut changer d’outil'],
      answer: 0,
      explain: 'Si la vérification absorbe le temps gagné, la valeur disparaît. Supprimer la vérification transformerait le problème en risque.',
    },
    {
      q: 'Lequel de ces usages crée le plus de valeur avec le moins de risque ?',
      options: ['Noter automatiquement des dossiers de demande d’aide', 'Faire produire par l’IA les chiffres d’un bilan', 'Rédiger le premier jet de réponses à des questions fréquentes, relu par un agent', 'Supprimer l’accueil humain'],
      answer: 2,
      explain: 'Tâche répétitive, textuelle et facile à vérifier : le cas typique d’un gain réel.',
    },
    {
      q: 'Quelle démarche recommander à un dirigeant ou à un exécutif local qui veut « un plan IA » ?',
      options: ['Acheter des licences pour tous et mesurer les connexions', 'Attendre que la réglementation soit stabilisée', 'Lancer un essai limité sur quelques tâches, mesuré avant et après, puis étendre ce qui marche', 'Confier le sujet au seul service informatique'],
      answer: 2,
      explain: 'Un chantier limité et mesuré permet de prouver la valeur, d’écrire les règles de vérification et d’éviter les déploiements sans effet.',
    },
  ],
};
