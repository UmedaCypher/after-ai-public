import type { Module } from '../types';

/** P4 · AI Act et RGPD : les obligations réelles. Calendrier vérifié au 28 décembre 2026, après l'Omnibus numérique sur l'IA. */
export const aiActRgpd: Module = {
  slug: 'ai-act-et-rgpd',
  code: 'P4',
  title: 'AI Act et RGPD : les obligations réelles',
  minutes: 15,
  updated: '2026-12-28',
  summary: 'Ce que le règlement européen sur l’IA et le RGPD imposent vraiment à une collectivité ou à une PME qui utilise l’IA, et à quelle date.',
  objectives: [
    'Situer son organisation : fournisseur ou déployeur d’un système d’IA',
    'Connaître le calendrier d’application du règlement sur l’IA, tel que modifié en 2026',
    'Repérer les pratiques interdites, les systèmes à haut risque et les obligations de transparence',
    'Articuler le règlement sur l’IA avec le RGPD et savoir vers qui se tourner',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Julie, responsable des ressources humaines d’une PME de 120 salariés, et Antoine, directeur général adjoint d’un département',
      text: 'Un éditeur propose à Julie un logiciel qui trie les candidatures et analyse les entretiens vidéo pour « mesurer la motivation ». Antoine, de son côté, veut installer un agent conversationnel sur le site du département et faire rédiger des articles du magazine avec l’IA. Chacun a lu que « l’AI Act a été reporté ». Les deux se demandent ce qui s’applique vraiment, et à partir de quand.',
    },
    { t: 'p', text: 'Deux textes européens se superposent. Le **règlement (UE) 2024/1689 sur l’intelligence artificielle** (AI Act) encadre les systèmes d’IA selon leur niveau de risque. Le **RGPD** (règlement (UE) 2016/679) s’applique, lui, dès qu’un traitement porte sur des données personnelles, avec ou sans IA. Le premier ne remplace pas le second : la plupart des projets doivent respecter les deux.' },
    { t: 'h', text: 'Fournisseur ou déployeur ?' },
    { t: 'p', text: 'Le règlement distingue le **fournisseur**, qui développe un système et le met sur le marché, et le **déployeur**, qui l’utilise sous sa propre autorité dans un cadre professionnel. Une commune qui utilise un assistant du commerce, une PME qui achète un logiciel de recrutement sont des déployeurs. Les obligations les plus lourdes pèsent sur les fournisseurs, mais les déployeurs ont les leurs, en particulier pour les systèmes à haut risque.' },
    { t: 'h', text: 'Le calendrier au 28 décembre 2026' },
    { t: 'p', text: 'Le règlement est entré en vigueur le 1er août 2024 avec une application progressive. Il a été modifié par l’**Omnibus numérique sur l’IA**, le règlement (UE) 2026/1744 adopté le 8 juillet 2026 et entré en vigueur le 27 juillet 2026 (Journal officiel de l’Union européenne et Commission européenne).' },
    {
      t: 'timeline', title: 'Ce qui s’applique, et à partir de quand',
      events: [
        { date: '2025-02-02', when: '2 février 2025', label: 'Interdictions', text: 'Les pratiques interdites sont prohibées, et l’obligation de **maîtrise de l’IA** (article 4) s’applique.' },
        { date: '2025-08-02', when: '2 août 2025', label: 'Modèles à usage général', text: 'Obligations des fournisseurs de modèles d’IA à usage général et règles de gouvernance.' },
        { date: '2026-08-02', when: '2 août 2026', label: 'Transparence', text: 'Application générale, dont les **obligations de transparence** de l’article 50. L’Omnibus ne les a pas reportées ; il a seulement accordé un délai de quatre mois pour le marquage des contenus aux systèmes génératifs déjà sur le marché.' },
        { date: '2026-12-02', when: '2 décembre 2026', label: 'Nouvelle interdiction', text: 'Une neuvième pratique interdite, ajoutée par l’Omnibus, vise les systèmes qui génèrent des images intimes ou sexuellement explicites d’une personne sans son consentement, ou des contenus pédocriminels.' },
        { date: '2027-12-02', when: '2 décembre 2027', label: 'Haut risque, usages', text: 'Obligations des systèmes à haut risque de l’annexe III (emploi, éducation, accès aux services publics et privés essentiels, biométrie…), initialement prévues pour le 2 août 2026.' },
        { date: '2028-08-02', when: '2 août 2028', label: 'Haut risque, produits', text: 'Systèmes à haut risque intégrés à des produits réglementés (annexe I : machines, jouets, ascenseurs…).' },
      ],
      caption: 'Calendrier en vigueur depuis le règlement (UE) 2026/1744. Touchez une date pour lire ce qu’elle déclenche.',
    },
    { t: 'callout', tone: 'warn', title: '« Reporté » ne veut pas dire « suspendu »', text: 'Seules les obligations des systèmes à haut risque ont été décalées. Les interdictions, la transparence et la maîtrise de l’IA s’appliquent déjà. Et le RGPD, lui, n’a jamais cessé de s’appliquer.' },
    { t: 'h', text: 'Les quatre niveaux à connaître' },
    {
      t: 'levels', shape: 'pyramide', title: 'Plus le risque monte, plus les obligations pèsent',
      items: [
        { label: 'Pratiques interdites', text: 'Notamment : manipulation nuisible, exploitation des vulnérabilités, notation sociale, **reconnaissance des émotions sur le lieu de travail et dans l’enseignement** (sauf raisons médicales ou de sécurité), catégorisation biométrique selon des caractéristiques sensibles, constitution de bases de reconnaissance faciale par moissonnage. Sanction maximale : 35 millions d’euros ou 7 % du chiffre d’affaires mondial (article 99).' },
        { label: 'Haut risque', text: 'Systèmes utilisés pour recruter, évaluer ou gérer des salariés, pour évaluer l’accès à des prestations publiques ou au crédit, dans l’éducation, etc. Le déployeur devra notamment suivre la notice, assurer un contrôle humain compétent, conserver les journaux et informer les personnes concernées. Les organismes publics devront mener une analyse d’impact sur les droits fondamentaux (article 27).' },
        { label: 'Transparence', text: 'Informer les personnes qu’elles échangent avec une IA (agent conversationnel), signaler les hypertrucages, et indiquer qu’un texte publié pour informer le public sur des questions d’intérêt général a été généré par IA, sauf s’il a fait l’objet d’une relecture humaine sous responsabilité éditoriale.' },
        { label: 'Risque minimal', text: 'La grande majorité des usages courants : aide à la rédaction, résumé, traduction. Pas d’obligation spécifique au titre du règlement, hors maîtrise de l’IA. Le RGPD et les règles internes restent applicables.' },
      ],
      caption: 'Le même outil peut changer d’étage selon son usage : un assistant qui rédige une offre d’emploi et un assistant qui trie les candidats ne sont pas au même niveau.',
    },
    { t: 'h', text: 'La maîtrise de l’IA, assouplie mais pas supprimée' },
    { t: 'p', text: 'Dans sa version de 2024, l’article 4 demandait aux fournisseurs et déployeurs de prendre des mesures pour garantir, dans toute la mesure du possible, un **niveau suffisant** de maîtrise de l’IA de leur personnel. L’Omnibus l’a réécrit : ils doivent désormais **prendre des mesures pour soutenir le développement** de cette maîtrise, sans obligation de résultat, tandis que la Commission et les États membres doivent les accompagner, en particulier les PME. Concrètement, former et informer les personnes qui utilisent l’IA reste attendu.' },
    { t: 'h', text: 'Le RGPD, toujours en première ligne' },
    { t: 'list', items: [
      '**Base légale et finalité** : chaque traitement de données personnelles par un outil d’IA doit avoir une base légale et une finalité définie.',
      '**Sous-traitance** : un éditeur qui traite des données pour votre compte est un sous-traitant ; un contrat conforme à l’article 28 est obligatoire.',
      '**Analyse d’impact (AIPD)** : requise quand un traitement est susceptible d’engendrer un risque élevé pour les personnes (article 35), ce qui est fréquent pour un outil de recrutement ou de traitement de demandes d’usagers.',
      '**Décision automatisée** : l’article 22 encadre strictement les décisions fondées exclusivement sur un traitement automatisé qui affectent significativement une personne. Pour les administrations, le code des relations entre le public et l’administration ajoute une obligation de mention et d’explication (article L311-3-1).',
    ] },
    { t: 'callout', tone: 'info', title: 'Qui contrôle en France ?', text: 'La **CNIL** reste l’autorité du RGPD et publie des recommandations sur l’IA, finalisées en 2025 pour le développement des systèmes. Pour le règlement sur l’IA, le schéma présenté par le Gouvernement en septembre 2025 confie à la CNIL plusieurs pratiques interdites (dont la reconnaissance des émotions au travail) et les systèmes à haut risque liés à l’emploi et à la biométrie, à la **DGCCRF** la coordination et d’autres pratiques, et à l’**Arcom** une partie de la transparence. Ce schéma passe par la loi : vérifiez l’état du texte sur entreprises.gouv.fr avant de vous y référer.' },
    {
      t: 'scenario',
      title: 'Exercice 1 · Le logiciel de recrutement de Julie',
      start: 'debut',
      steps: {
        debut: {
          text: 'L’éditeur présente deux fonctions : un tri automatique des candidatures selon l’adéquation au poste, et une analyse vidéo des entretiens qui « détecte la motivation et le stress ». Il affirme que « l’AI Act ne s’applique pas avant fin 2027 ». Que répond Julie ?',
          choices: [
            { label: 'Elle signe : tout est reporté à décembre 2027.', next: 'fin-risque', feedback: 'Faux. L’analyse des émotions d’un candidat relève de la reconnaissance des émotions sur le lieu de travail, interdite depuis le 2 février 2025 ; et le RGPD s’applique au tri des candidatures dès aujourd’hui.' },
            { label: 'Elle refuse la fonction d’analyse des émotions et examine le tri des candidatures de plus près.', next: 'tri', feedback: 'Bon réflexe. La reconnaissance des émotions dans un contexte de travail figure parmi les pratiques interdites. Le recrutement relève, lui, du haut risque.', good: true },
          ],
        },
        tri: {
          text: 'Reste le tri des candidatures. Les obligations « haut risque » du déployeur s’appliqueront à partir du 2 décembre 2027. D’ici là, que doit faire Julie ?',
          choices: [
            { label: 'Rien de particulier jusqu’en 2027.', next: 'fin-moyen', feedback: 'Le RGPD s’applique déjà : base légale, information des candidats, contrat de sous-traitance, analyse d’impact probable, et interdiction d’une décision entièrement automatisée qui écarterait un candidat sans intervention humaine réelle.' },
            { label: 'Appliquer le RGPD dès maintenant et préparer les obligations de 2027 : contrôle humain réel, information des candidats, notice de l’éditeur, journaux.', next: 'fin-ok', feedback: 'C’est la bonne lecture : conformité RGPD immédiate, et anticipation du régime haut risque dans le contrat avec l’éditeur.', good: true },
          ],
        },
        'fin-ok': { text: 'Julie garde un outil d’aide au tri, sans analyse des émotions. Un recruteur examine chaque dossier écarté, les candidats sont informés, le contrat prévoit la documentation que l’éditeur devra fournir au titre du haut risque. Elle consulte le délégué à la protection des données avant le déploiement.' },
        'fin-moyen': { text: 'Le calendrier de l’AI Act est respecté, mais pas le RGPD. Recommencez en pensant à ce qui s’applique déjà.' },
        'fin-risque': { text: 'Julie déploierait une pratique interdite, passible des sanctions les plus élevées du règlement. Recommencez.' },
      },
    },
    {
      t: 'sort',
      title: 'Exercice 2 · Applicable aujourd’hui ou plus tard ?',
      instructions: 'Nous sommes fin décembre 2026. Rangez chaque obligation selon sa date d’application.',
      columns: ['S’applique déjà', 'S’appliquera à partir du 2 décembre 2027'],
      items: [
        { text: 'Indiquer aux usagers qu’ils échangent avec un agent conversationnel sur le site du département', col: 0, why: 'Obligation de transparence de l’article 50, applicable depuis le 2 août 2026.' },
        { text: 'Ne pas utiliser d’outil de reconnaissance des émotions des salariés', col: 0, why: 'Pratique interdite depuis le 2 février 2025.' },
        { text: 'Mener l’analyse d’impact sur les droits fondamentaux avant d’utiliser un outil qui évalue l’éligibilité à une aide sociale', col: 1, why: 'Obligation des déployeurs publics de systèmes à haut risque (article 27), décalée par l’Omnibus.' },
        { text: 'Signer un contrat de sous-traitance conforme au RGPD avec l’éditeur d’un assistant', col: 0, why: 'Article 28 du RGPD, applicable depuis 2018, indépendamment du règlement sur l’IA.' },
        { text: 'Assurer le contrôle humain prévu par la notice d’un logiciel de tri de candidatures à haut risque', col: 1, why: 'Obligation du déployeur d’un système à haut risque de l’annexe III. Le RGPD impose déjà, lui, une intervention humaine réelle avant une décision qui affecte significativement le candidat.' },
        { text: 'Prendre des mesures pour développer la maîtrise de l’IA des agents qui utilisent ces outils', col: 0, why: 'Article 4, applicable depuis le 2 février 2025, dans sa version assouplie par l’Omnibus.' },
        { text: 'Signaler qu’une image diffusée dans le magazine est un hypertrucage', col: 0, why: 'Transparence des hypertrucages, article 50, applicable depuis le 2 août 2026.' },
      ],
    },
    { t: 'callout', tone: 'tip', title: 'Avant toute décision', text: 'Ce module donne des repères, pas un avis juridique. Pour un projet précis, reportez-vous au texte consolidé sur EUR-Lex et associez votre délégué à la protection des données et votre juriste.' },
    { t: 'keypoints', items: [
      'Le règlement sur l’IA et le RGPD s’additionnent : le second s’applique dès qu’il y a des données personnelles.',
      'L’Omnibus de 2026 a décalé le haut risque au 2 décembre 2027 (annexe III) et au 2 août 2028 (annexe I), pas le reste.',
      'Interdictions (depuis février 2025) et transparence (depuis août 2026) s’appliquent déjà.',
      'La reconnaissance des émotions au travail est interdite ; le recrutement et l’accès aux prestations publiques relèvent du haut risque.',
      'La maîtrise de l’IA reste une obligation de moyens : former et informer les utilisateurs.',
    ] },
  ],
  quiz: [
    {
      q: 'Qu’a reporté l’Omnibus numérique sur l’IA adopté en juillet 2026 ?',
      options: ['L’ensemble du règlement', 'Les pratiques interdites', 'Les obligations des systèmes à haut risque', 'Les obligations de transparence'],
      answer: 2,
      explain: 'Le haut risque passe au 2 décembre 2027 (annexe III) et au 2 août 2028 (annexe I). Interdictions et transparence ne sont pas reportées.',
    },
    {
      q: 'Une commune utilise un assistant d’un éditeur pour rédiger ses courriers. Quel est son statut au sens du règlement ?',
      options: ['Déployeur', 'Fournisseur', 'Importateur', 'Aucun, le règlement ne la concerne pas'],
      answer: 0,
      explain: 'Elle utilise le système sous sa propre autorité dans un cadre professionnel : c’est un déployeur. L’éditeur est le fournisseur.',
    },
    {
      q: 'Un éditeur propose de mesurer le niveau de stress des salariés par analyse vidéo. Que dit le règlement ?',
      options: ['C’est un système à haut risque, applicable en 2027', 'C’est autorisé avec le consentement des salariés', 'C’est une pratique interdite depuis février 2025, sauf raisons médicales ou de sécurité', 'C’est une simple obligation de transparence'],
      answer: 2,
      explain: 'La reconnaissance des émotions sur le lieu de travail figure parmi les pratiques interdites (article 5), applicables depuis le 2 février 2025.',
    },
    {
      q: 'Qu’a changé l’Omnibus dans l’obligation de maîtrise de l’IA (article 4) ?',
      options: ['Il l’a supprimée', 'Elle devient une obligation de soutenir le développement de la maîtrise, avec un rôle accru de la Commission et des États', 'Il impose une certification de chaque salarié', 'Il la reporte à 2028'],
      answer: 1,
      explain: 'L’obligation de garantir un niveau suffisant devient une obligation de prendre des mesures pour soutenir la maîtrise de l’IA. Former reste attendu.',
    },
  ],
};
