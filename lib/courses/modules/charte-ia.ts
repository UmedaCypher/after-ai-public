import type { Module } from '../types';

/** P3 · Rédiger une charte IA interne. Formations « Piloter l’IA dans sa PME » et « Manager une équipe qui travaille avec l’IA ». */
export const charteIa: Module = {
  slug: 'rediger-une-charte-ia',
  code: 'P3',
  title: 'Rédiger une charte IA interne',
  minutes: 15,
  updated: '2026-12-28',
  summary: 'Un modèle de charte en deux pages, à adapter à votre structure, pour dire clairement ce qui est permis, ce qui ne l’est pas, et qui répond de quoi.',
  objectives: [
    'Connaître les six rubriques indispensables d’une charte IA',
    'Situer la charte par rapport à l’obligation de maîtrise de l’IA (article 4 du règlement européen sur l’IA)',
    'Rédiger des règles précises et applicables plutôt que des principes vagues',
    'Adapter un modèle de charte à sa propre organisation',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Thomas, directeur administratif et financier d’une PME de transport de 60 salariés',
      text: 'Thomas apprend qu’un commercial a collé un contrat client complet, avec les tarifs négociés, dans un assistant IA grand public pour en obtenir un résumé. Personne ne lui avait dit que c’était interdit ; personne ne lui avait dit que c’était permis non plus. Dans le même temps, la comptable n’ose pas utiliser l’outil fourni par l’entreprise, de peur de mal faire. Thomas décide d’écrire des règles.',
    },
    { t: 'p', text: 'Sans règle écrite, chacun fait selon son intuition : certains prennent des risques sans le savoir, d’autres s’interdisent des usages utiles. Une **charte IA** fixe un cadre commun. Elle n’a pas besoin d’être longue : deux pages lisibles valent mieux qu’un document de vingt pages que personne n’ouvre.' },
    {
      t: 'flow', title: 'Le même contrat client, avec une charte',
      nodes: [
        { label: 'Contrat', icon: 'document' }, { label: 'Données', icon: 'oeil' }, { label: 'Outil', icon: 'ia' },
        { label: 'Relecture', icon: 'humain', kind: 'humain' }, { label: 'Envoi', icon: 'envoi' },
      ],
      steps: [
        { at: 0, text: 'Le commercial doit résumer un contrat de douze pages avant un rendez-vous.' },
        { at: 1, text: 'La charte liste ce qui ne se confie pas à n’importe quel outil. Les tarifs négociés en font partie.', sample: 'Rubrique 1 · Données autorisées' },
        { at: 2, text: 'Il sait donc quel outil ouvrir : celui que l’entreprise a validé, avec son compte professionnel.', sample: 'Rubrique 2 · Outils autorisés' },
        { at: 3, text: 'Il relit le résumé et vérifie les montants dans le contrat.', sample: 'Rubrique 3 · Vérification', gate: 'Les montants sont justes' },
        { at: 4, text: 'Il envoie la note à sa responsable en signalant qu’elle a été préparée avec l’IA. Il en reste l’auteur.', sample: 'Rubriques 4 et 5 · Transparence, responsabilité' },
      ],
      caption: 'Exemple fictif. À chaque hésitation, une règle écrite répond. Le tout prend deux minutes.',
    },
    { t: 'h', text: 'Les six rubriques indispensables' },
    { t: 'cards', items: [
      { title: '1. Données autorisées', text: 'Ce qu’on peut confier à un outil d’IA, et ce qu’on ne doit jamais y mettre : données personnelles de clients ou de salariés, informations confidentielles, secrets d’affaires.' },
      { title: '2. Outils autorisés', text: 'La liste des outils validés par l’entreprise, avec leurs conditions d’usage (compte professionnel, paramètres de confidentialité), et la marche à suivre pour en proposer un nouveau.' },
      { title: '3. Vérification', text: 'Ce qui doit être relu, par qui, et avec quel niveau d’exigence selon le risque : un brouillon interne n’appelle pas le même contrôle qu’un document envoyé à un client.' },
      { title: '4. Transparence', text: 'Quand signaler qu’un contenu a été produit avec l’IA : envers les collègues, les clients, les usagers.' },
      { title: '5. Responsabilité', text: 'L’auteur d’un document en reste responsable, quel que soit l’outil utilisé. Qui contacter en cas de doute ou d’incident.' },
      { title: '6. Formation', text: 'Comment l’entreprise forme ses équipes, et ce qu’elle attend de chacun avant d’utiliser un outil.' },
    ] },
    { t: 'h', text: 'Ce que dit le droit européen sur la formation' },
    { t: 'p', text: 'L’**article 4 du règlement européen sur l’IA** (règlement (UE) 2024/1689, dit « AI Act ») porte sur la **maîtrise de l’IA** du personnel. Il s’applique depuis le **2 février 2025** (article 113 du règlement). Il a été modifié par le **règlement (UE) 2026/1744 du 8 juillet 2026**, dit « Digital Omnibus sur l’IA », publié au Journal officiel de l’Union européenne le 24 juillet 2026.' },
    { t: 'p', text: 'Dans sa nouvelle rédaction, l’article 4 demande aux fournisseurs et aux **déployeurs** de systèmes d’IA (toute organisation qui utilise un système d’IA dans le cadre de son activité professionnelle, donc votre entreprise) de **prendre des mesures pour soutenir le développement de la maîtrise de l’IA** de leur personnel et des personnes qui utilisent ces systèmes pour leur compte. Le texte précise que cette obligation n’impose pas de garantir un niveau donné de maîtrise pour chaque personne. La Commission et les États membres doivent, de leur côté, soutenir ces efforts.' },
    { t: 'callout', tone: 'info', title: 'Ce que cela change pour une PME', text: 'L’obligation porte sur des **moyens**, pas sur un résultat chiffré. Une charte connue de tous, une formation de base et un référent identifié sont des mesures concrètes et proportionnées, que vous pourrez montrer si on vous le demande. Gardez une trace : date de diffusion de la charte, liste des personnes formées.' },
    { t: 'h', text: 'Voir faire : un modèle à adapter' },
    { t: 'p', text: 'Voici un squelette de charte. Les passages entre crochets sont à remplacer par vos propres choix. Copiez-le, puis supprimez ce qui ne vous concerne pas.' },
    {
      t: 'prompt',
      title: 'Modèle de charte IA (deux pages)',
      text: `CHARTE D’UTILISATION DE L’INTELLIGENCE ARTIFICIELLE · [Nom de l’entreprise] · Version du [date]

Pourquoi cette charte : l’IA peut nous faire gagner du temps sur [exemples de tâches]. Ces règles permettent de l’utiliser sans exposer nos clients, nos salariés ni l’entreprise.

1. DONNÉES
· Autorisé : textes rédigés par vous, documents publics, informations sans nom ni chiffre confidentiel.
· Interdit dans tout outil non validé : données personnelles de clients ou de salariés, contrats, tarifs négociés, données de paie, informations [secret industriel, dossiers médicaux…].
· En cas de doute : anonymisez (supprimez noms, adresses, montants) ou demandez à [référent].

2. OUTILS
· Outils validés : [nom de l’outil], avec le compte professionnel fourni par l’entreprise.
· Tout autre outil : demande préalable à [référent], qui vérifie les conditions d’utilisation des données.

3. VÉRIFICATION
· Tout contenu produit avec l’IA est relu par son auteur avant usage.
· Chiffres, dates, références juridiques et montants sont vérifiés à la source.
· Documents envoyés à l’extérieur [devis, contrats, réponses aux réclamations] : validation par [fonction].
· Aucune décision concernant une personne (recrutement, évaluation, sanction) n’est prise par l’IA seule.

4. TRANSPARENCE
· Signaler à vos collègues quand un document de travail a été préparé avec l’IA.
· [Préciser les cas où les clients ou usagers en sont informés.]

5. RESPONSABILITÉ
· L’auteur d’un document en reste responsable, quel que soit l’outil utilisé.
· Incident (donnée envoyée par erreur, erreur diffusée) : prévenir [référent] le jour même, sans crainte de sanction pour un signalement de bonne foi.

6. FORMATION
· Chaque salarié qui utilise un outil d’IA suit [la formation de base] avant ou dans le mois suivant sa prise de poste.
· Référent IA : [nom, contact]. Point annuel de mise à jour de la charte : [mois].`,
    },
    { t: 'callout', tone: 'tip', title: 'Associer les équipes', text: 'Faites relire le projet par deux ou trois personnes qui utilisent déjà l’IA : elles savent quels usages existent réellement. Si votre entreprise dispose d’un comité social et économique (CSE), informez-le : l’introduction d’un outil d’IA peut relever de sa consultation (voir le module « Embarquer les équipes »).' },
    {
      t: 'spot',
      title: 'Exercice 1 · Repérez les clauses inapplicables',
      instructions: 'Voici un premier projet de charte rédigé dans une autre entreprise. Touchez les clauses trop vagues, irréalistes ou dangereuses.',
      segments: [
        { text: 'Seul l’assistant fourni par l’entreprise, utilisé avec le compte professionnel, est autorisé pour traiter des documents internes.' },
        { text: 'Les salariés doivent utiliser l’IA de manière responsable et éthique.', wrong: 'Trop vague : personne ne sait ce que cela autorise ou interdit. Une règle utile dit quoi faire, dans quel cas.' },
        { text: 'Aucune donnée personnelle de client ou de salarié ne doit être saisie dans un outil non validé.' },
        { text: 'L’IA est interdite pour toute tâche, sauf autorisation écrite de la direction au cas par cas.', wrong: 'Irréaliste : une interdiction générale pousse aux usages cachés sur téléphone personnel. Mieux vaut autoriser clairement les usages sans risque et encadrer les autres.' },
        { text: 'Les montants des devis produits avec l’IA sont validés par le responsable commercial avant envoi.' },
        { text: 'Si l’IA commet une erreur, la responsabilité incombe à l’éditeur de l’outil.', wrong: 'Faux et dangereux : celui qui utilise et diffuse le contenu en reste responsable, ainsi que l’entreprise. Cette clause déresponsabilise les équipes.' },
        { text: 'Tout incident est signalé au référent IA le jour même.' },
      ],
      lesson: 'Une bonne clause se vérifie : on peut dire, devant un cas concret, si elle a été respectée ou non. Les principes généraux ont leur place en préambule, pas dans les règles.',
    },
    {
      t: 'rewrite',
      title: 'Exercice 2 · Réécrivez la clause sur les données',
      instructions: 'Transformez cette clause vague en règle précise : ce qui est autorisé, ce qui est interdit, avec des exemples tirés de votre activité, et que faire en cas de doute.',
      start: 'Il convient d’être prudent avec les données confidentielles lorsqu’on utilise l’IA.',
      criteria: [
        { label: 'Dire ce qui est autorisé', keywords: ['autoris', 'possible', 'permis', 'vous pouvez'] },
        { label: 'Dire ce qui est interdit, avec des exemples concrets', keywords: ['interdit', 'jamais', 'ne doit', 'pas de', 'aucun'] },
        { label: 'Nommer les données sensibles (personnelles, contrats, tarifs…)', keywords: ['personnel', 'client', 'salarié', 'contrat', 'tarif', 'paie', 'nom'] },
        { label: 'Préciser le périmètre : outils validés ou non', keywords: ['outil', 'validé', 'professionnel', 'compte'] },
        { label: 'Indiquer que faire en cas de doute', keywords: ['doute', 'anonymis', 'référent', 'demander'] },
      ],
      model: 'Vous pouvez soumettre à l’assistant validé par l’entreprise, avec votre compte professionnel, des textes que vous avez rédigés et des documents publics. Il est interdit de saisir dans tout outil d’IA non validé des données personnelles (noms, adresses, coordonnées de clients ou de salariés), des contrats, des tarifs négociés ou des éléments de paie. En cas de doute, supprimez les noms et les montants avant de soumettre le texte, ou demandez au référent IA.',
    },
    {
      t: 'checklist',
      title: 'Exercice 3 · Adaptez le modèle à votre structure',
      instructions: 'Reprenez le modèle ci-dessus et vérifiez chaque point avant de diffuser votre charte.',
      items: [
        'Les crochets sont tous remplacés par des choix propres à votre structure.',
        'La liste des outils autorisés est à jour et chaque outil a été vérifié (compte professionnel, conditions d’utilisation des données).',
        'Les exemples de données interdites parlent de votre métier, pas de généralités.',
        'Le niveau de vérification dépend du risque : brouillon interne, document client, décision sur une personne.',
        'Un référent IA est nommé, avec un contact joignable.',
        'Une formation de base est prévue, et la liste des personnes formées est conservée.',
        'Le projet a été relu par des utilisateurs, et le CSE informé s’il existe.',
        'Une date de révision est fixée (au moins une fois par an).',
      ],
    },
    { t: 'keypoints', items: [
      'Une charte IA tient en deux pages et couvre six rubriques : données, outils, vérification, transparence, responsabilité, formation.',
      'Une bonne règle se vérifie sur un cas concret ; « utiliser l’IA de façon responsable » n’est pas une règle.',
      'Depuis le règlement (UE) 2026/1744, l’article 4 de l’AI Act demande aux entreprises qui utilisent l’IA de prendre des mesures pour développer la maîtrise de l’IA de leur personnel.',
      'Interdire tout pousse aux usages cachés : mieux vaut autoriser clairement et encadrer.',
    ] },
  ],
  quiz: [
    { q: 'Depuis sa modification par le règlement (UE) 2026/1744, que demande l’article 4 de l’AI Act aux entreprises qui utilisent l’IA ?', options: ['De faire certifier chaque salarié par un organisme agréé', 'Rien, l’obligation a été supprimée', 'De prendre des mesures pour soutenir le développement de la maîtrise de l’IA de leur personnel', 'De garantir un niveau minimal de compétence pour chaque salarié'], answer: 2, explain: 'Le texte modifié impose des mesures (formation, accompagnement) sans exiger de garantir un niveau précis pour chaque personne. La Commission et les États membres doivent soutenir ces efforts.' },
    { q: 'Quelle clause est la plus applicable ?', options: ['« Les données personnelles de clients ne sont jamais saisies dans un outil non validé par l’entreprise. »', '« Chacun fait preuve de discernement avec l’IA. »', '« L’IA doit être utilisée de façon éthique. »'], answer: 0, explain: 'Elle permet de dire, devant un cas concret, si la règle a été respectée. Les deux autres sont des intentions.' },
    { q: 'Un salarié signale qu’il a collé par erreur un document confidentiel dans un outil non autorisé. Que prévoit une bonne charte ?', options: ['Une sanction automatique, pour l’exemple', 'Un signalement rapide au référent, sans sanction pour un signalement de bonne foi, afin de limiter les conséquences', 'Rien : ce qui est fait est fait'], answer: 1, explain: 'Si signaler expose à une sanction, les incidents seront cachés. Un signalement rapide permet d’agir (suppression de l’historique, information des personnes concernées si nécessaire).' },
    { q: 'Pourquoi éviter d’interdire l’IA pour toutes les tâches ?', options: ['Parce que la loi l’interdit', 'Parce que les outils sont gratuits', 'Parce qu’une interdiction générale pousse aux usages cachés, hors de tout contrôle'], answer: 2, explain: 'Les salariés qui trouvent l’IA utile continueront à s’en servir, sur leur téléphone ou leur compte personnel. Un cadre clair réduit ce risque.' },
  ],
};
