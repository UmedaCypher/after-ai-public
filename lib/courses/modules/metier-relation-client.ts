import type { Module } from '../types';

/** M2 · Relation client : conseiller, accueil. Cas complet. */
export const metierRelationClient: Module = {
  slug: 'metier-relation-client',
  code: 'M2',
  title: 'Relation client : répondre mieux, sans perdre le contact humain',
  minutes: 20,
  updated: '2026-12-28',
  summary: 'Une conseillère de service client et son équipe face à l’IA : réponses, réclamations, base de connaissances, agent conversationnel, et le moment où un humain doit reprendre la main.',
  objectives: [
    'Repérer ce que l’IA accélère et transforme dans le travail d’un conseiller',
    'Relire une réponse d’IA à une réclamation et en corriger le ton, les promesses et les affirmations',
    'Connaître les règles propres au métier : transparence d’un agent conversationnel, données clients, médiation',
    'Organiser l’escalade vers un humain',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Inès, conseillère dans le service client d’un site de vente de matériel de jardin',
      text: 'Inès et ses onze collègues traitent environ 300 demandes par jour : suivi de livraison, retours, produits défectueux, réclamations. L’entreprise a installé un agent conversationnel sur son site et donne aux conseillers un assistant IA pour préparer leurs réponses. Les clients, eux, veulent surtout une réponse juste et rapide, et pouvoir parler à quelqu’un quand ça se complique.',
    },
    { t: 'h', text: 'Un métier parmi les plus exposés' },
    { t: 'p', text: 'Dans l’étude « Labor market impacts of AI » publiée par Anthropic en mars 2026, les **conseillers de service client** arrivent au deuxième rang des métiers les plus exposés, mesurés d’après l’usage réel d’un assistant. Ces données portent sur les États-Unis et ne se transposent pas telles quelles en France. L’Organisation internationale du travail (2025) rappelle de son côté que la plupart des emplois exposés seront **transformés plutôt que supprimés**.' },
    { t: 'p', text: 'Concrètement, les demandes simples (où en est ma commande ?) sont de plus en plus traitées par des outils. Ce qui reste aux conseillers est plus difficile : situations conflictuelles, cas particuliers, clients fragiles. Le métier se déplace vers le **jugement** et la **relation**.' },
    { t: 'h', text: 'Ce que l’IA change, tâche par tâche' },
    { t: 'cards', items: [
      { title: 'Accélère : la réponse écrite', text: 'Premier jet d’une réponse à partir de l’historique et des règles de l’entreprise. Le conseiller ajuste, vérifie, envoie.' },
      { title: 'Accélère : la synthèse', text: 'Résumer un long fil d’échanges avant de rappeler un client, sans lui faire tout répéter.' },
      { title: 'Transforme : la base de connaissances', text: 'L’agent conversationnel ne vaut que ce que vaut sa base. Les conseillers deviennent ceux qui la corrigent et la complètent à partir des vraies questions.' },
      { title: 'Reste humain : la réclamation sensible', text: 'Colère, détresse, enjeu financier, situation de fragilité : l’écoute, l’excuse sincère et la décision de geste commercial restent humaines.' },
    ] },
    { t: 'h', text: 'Les règles du métier' },
    { t: 'list', items: [
      '**Dire qu’on parle à une IA** : depuis le 2 août 2026, le règlement européen sur l’IA (article 50) impose que les personnes soient informées qu’elles interagissent avec un système d’IA, sauf si c’est évident. Le report de certaines échéances décidé en 2026 (« Omnibus numérique ») ne modifie pas cette obligation.',
      '**Protéger les données clients** : adresse, coordonnées bancaires, historique d’achat ne vont que dans l’outil autorisé par l’entreprise, jamais dans un assistant personnel.',
      '**Ne rien promettre sans règle** : remboursement, geste commercial, délai : l’IA ne connaît pas la politique de l’entreprise si on ne la lui donne pas, et elle a tendance à promettre pour satisfaire.',
      '**Ne pas trancher le droit à la légère** : une affirmation sur les droits du client (garantie, rétractation) se vérifie dans la documentation interne ou auprès du service juridique.',
      '**Indiquer la médiation** : tout professionnel doit permettre au consommateur de recourir gratuitement à un médiateur de la consommation en cas de litige non résolu (economie.gouv.fr). Une réponse finale de refus doit le rappeler.',
    ] },
    {
      t: 'flow', title: 'Toujours une porte vers un humain',
      nodes: [
        { label: 'Client', icon: 'message' }, { label: 'Agent IA', icon: 'ia' }, { label: 'Signal', icon: 'oeil' },
        { label: 'Conseiller', icon: 'humain', kind: 'humain' }, { label: 'Base', icon: 'dossier' },
      ],
      steps: [
        { at: 0, text: 'Une question arrive sur le site.', sample: '« Où en est ma commande ? »' },
        { at: 1, text: 'L’agent conversationnel dit qu’il est une IA et répond aux demandes simples à partir de la base de l’entreprise.' },
        { at: 0, text: 'Le client réécrit. Le ton a changé.', sample: '« C’est la troisième fois que je vous écris. »' },
        { at: 2, text: 'Trois signaux imposent le transfert : la personne demande quelqu’un, exprime de la détresse, ou revient pour la troisième fois.', gate: 'Passer la main' },
        { at: 3, text: 'Le conseiller reprend avec l’historique sous les yeux. Le client n’a rien à répéter.' },
        { at: 4, text: 'Ce qui manquait à l’agent est ajouté à la base de connaissances : la prochaine personne ne butera pas au même endroit.' },
      ],
      caption: 'Exemple fictif. Un agent qui tourne en boucle détruit la confiance plus vite qu’il ne fait gagner du temps.',
    },
    { t: 'h', text: 'Voir faire : une réclamation' },
    { t: 'chat', messages: [
      { role: 'user', text: 'Client : tondeuse reçue avec une roue cassée, il est très mécontent, deuxième contact. Notre politique : remplacement de la pièce sous 5 jours ouvrés ou reprise du produit, au choix du client. Pas de geste commercial sans accord du responsable. Rédige une réponse courtoise, qui reconnaît le problème, propose les deux options et n’ajoute aucune promesse.' },
      { role: 'ai', text: 'Bonjour Monsieur Martin, vous avez reçu votre tondeuse avec une roue endommagée, et c’est la deuxième fois que vous nous contactez à ce sujet : nous vous présentons nos excuses. Deux solutions sont possibles, selon votre préférence : l’envoi d’une roue de remplacement sous 5 jours ouvrés, ou la reprise du produit. Indiquez-nous simplement votre choix en réponse à ce message.' },
    ] },
    { t: 'compare',
      bad: { label: 'Réponse générée sans consignes', text: 'Nous sommes vraiment désolés ! Pour nous faire pardonner, nous vous remboursons intégralement et vous offrons un bon de 30 €. Votre nouvelle tondeuse arrivera demain.' },
      good: { label: 'Réponse cadrée et relue', text: 'Nous vous présentons nos excuses. Deux solutions sont possibles : une roue de remplacement sous 5 jours ouvrés, ou la reprise du produit. Indiquez-nous votre choix. Un conseiller reste joignable au numéro habituel.' },
    },
    { t: 'prompt', title: 'Répondre à une réclamation', text: 'Voici la demande du client (sans données personnelles) et notre politique applicable : [coller]. Rédige une réponse de six lignes maximum : reconnaître le problème, présenter les solutions prévues par la politique, indiquer la suite. N’ajoute aucune promesse, aucun délai ni aucun geste commercial absent de la politique. Signale-moi si la demande sort de la politique.' },
    { t: 'prompt', title: 'Enrichir la base de connaissances', text: 'Voici dix questions de clients reçues cette semaine sur les retours. Pour chacune, indique si notre fiche « Retours » actuelle y répond. Propose les ajouts nécessaires en citant la phrase de la fiche concernée. Ne complète pas avec des règles que la fiche ne contient pas : liste-les comme « à faire valider ».' },
    {
      t: 'spot',
      title: 'Exercice 1 · Relisez avant d’envoyer',
      instructions: 'Inès a demandé un premier jet sans donner la politique de l’entreprise. Touchez les phrases à corriger.',
      segments: [
        { text: 'Bonjour Madame Leroy, nous avons bien reçu votre message concernant le taille-haie qui ne démarre plus.' },
        { text: 'Nous comprenons votre agacement et vous prions de nous excuser.' },
        { text: 'Nous vous remboursons immédiatement la totalité de votre achat ainsi que les frais de port.', wrong: 'Promesse inventée. Aucune politique n’a été donnée à l’IA : elle a choisi la solution la plus généreuse pour satisfaire la cliente.' },
        { text: 'De plus, la loi vous interdit toute nouvelle réclamation après ce remboursement.', wrong: 'Affirmation juridique fausse et inutilement brutale. On ne dit jamais à un client qu’il n’a plus de droits sans vérification juridique.' },
        { text: 'Pour organiser la suite, pouvez-vous nous indiquer votre numéro de commande ?' },
        { text: 'Notre assistant virtuel clôturera automatiquement votre dossier sous 24 heures, sans possibilité de contacter un conseiller.', wrong: 'À l’opposé de la règle : le client doit toujours pouvoir joindre un humain, surtout en cas de réclamation.' },
      ],
      lesson: 'Sans la politique de l’entreprise, l’IA comble les vides avec des promesses et des affirmations plausibles. Donnez toujours la règle applicable, et relisez chaque phrase qui engage l’entreprise.',
    },
    {
      t: 'scenario',
      title: 'Exercice 2 · Quand passer la main',
      start: 'debut',
      steps: {
        debut: {
          text: 'Sur l’agent conversationnel du site, un client écrit pour la troisième fois au sujet du même problème. Il explique qu’il est malade, qu’il ne peut pas se déplacer pour renvoyer son colis, et demande à parler à quelqu’un. Vous supervisez les conversations. Que faites-vous ?',
          choices: [
            { label: 'Laisser l’agent conversationnel reformuler la procédure de retour.', next: 'fin-pauvre', feedback: 'Le client a demandé un humain, signale une fragilité et revient pour la troisième fois : trois raisons d’escalader.' },
            { label: 'Reprendre la conversation vous-même, en vous présentant comme conseillère.', next: 'reprise', feedback: 'Bon réflexe : la demande explicite d’un humain et la situation de fragilité imposent la reprise.', good: true },
          ],
        },
        reprise: {
          text: 'Le client vous explique sa situation. Le retour du colis en point relais lui est impossible. La politique prévoit un enlèvement à domicile seulement avec l’accord du responsable. Que faites-vous ?',
          choices: [
            { label: 'Vous demandez à l’IA de rédiger un refus poli en rappelant la procédure standard.', next: 'fin-pauvre', feedback: 'La procédure standard ne répond pas à la situation, et le client risque de saisir le médiateur à juste titre.' },
            { label: 'Vous sollicitez l’accord du responsable pour un enlèvement, et prévenez le client du délai de réponse.', next: 'fin-ok', feedback: 'Vous appliquez la règle de l’entreprise, tout en la faisant jouer en faveur d’un client en difficulté.', good: true },
          ],
        },
        'fin-ok': { text: 'Le responsable accepte. Vous signalez ensuite le cas pour que la base de connaissances prévoie la situation : l’agent conversationnel proposera désormais de transférer vers un conseiller lorsqu’un client indique ne pas pouvoir se déplacer.' },
        'fin-pauvre': { text: 'Le client reste sans solution et sa confiance est perdue. Recommencez.' },
      },
    },
    {
      t: 'checklist',
      title: 'Exercice 3 · Votre plan sur quatre semaines',
      instructions: 'À faire seul ou avec votre équipe.',
      items: [
        'Rassembler les politiques écrites de l’entreprise (retours, gestes commerciaux, délais) dans un document que vous donnerez à l’IA.',
        'Créer trois modèles de demandes : réponse simple, réclamation, synthèse d’un fil d’échanges.',
        'Ajouter à chaque modèle la consigne « aucune promesse absente de la politique ».',
        'Lister avec votre responsable les situations d’escalade obligatoire vers un humain.',
        'Chaque semaine, noter cinq questions de clients mal traitées par la base de connaissances et proposer une correction.',
      ],
    },
    { t: 'keypoints', items: [
      'Les demandes simples s’automatisent ; le conseiller traite ce qui demande jugement et relation.',
      'Donnez toujours à l’IA la politique de l’entreprise, et relisez chaque engagement.',
      'Un agent conversationnel doit se présenter comme tel (règlement européen sur l’IA, depuis le 2 août 2026).',
      'Un client doit toujours pouvoir joindre un humain ; la médiation de la consommation reste un droit.',
    ] },
  ],
  quiz: [
    { q: 'L’IA propose spontanément un bon d’achat de 30 € dans une réponse. Que faites-vous ?', options: ['Vous envoyez : le client sera content', 'Vous retirez la promesse, sauf si la politique ou le responsable l’autorise', 'Vous doublez le montant pour éviter une réclamation', 'Vous laissez le client décider'], answer: 1, explain: 'Un geste commercial engage l’entreprise : il relève de la politique et de la décision humaine, pas de l’IA.' },
    { q: 'Que prévoit le règlement européen sur l’IA pour un agent conversationnel de service client ?', options: ['Rien de particulier', 'Il doit être désactivé le week-end', 'Il est interdit en France', 'Les personnes doivent être informées qu’elles échangent avec une IA'], answer: 3, explain: 'L’article 50 s’applique depuis le 2 août 2026, sauf si le caractère artificiel est évident ; l’Omnibus numérique ne l’a pas reporté.' },
    { q: 'Quelle situation impose de transférer la conversation à un conseiller ?', options: ['Le client demande le suivi de sa commande', 'Le client demande les horaires d’ouverture', 'Le client demande un humain et signale une situation de fragilité', 'Le client remercie pour la réponse'], answer: 2, explain: 'Demande explicite, fragilité, réclamation répétée : ce sont des signaux d’escalade.' },
    { q: 'Un litige n’a pas pu être résolu. Quelle information la réponse finale doit-elle comporter ?', options: ['La possibilité de recourir gratuitement à un médiateur de la consommation', 'Le numéro personnel du conseiller', 'Rien : le dossier est clos', 'Un lien vers les avis en ligne'], answer: 0, explain: 'Le recours gratuit à un médiateur de la consommation est un droit du consommateur que le professionnel doit permettre.' },
  ],
};
