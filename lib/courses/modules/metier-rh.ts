import type { Module } from '../types';

/** M4 · Ressources humaines et recrutement : offres, candidatures, entretiens annuels. Cas complet. */
export const metierRh: Module = {
  slug: 'metier-ressources-humaines',
  code: 'M4',
  title: 'Ressources humaines et recrutement : l’IA sans discrimination',
  minutes: 20,
  updated: '2026-12-28',
  summary: 'Une chargée de ressources humaines utilise l’IA pour les offres, les candidatures et les entretiens annuels, dans le respect du Code du travail, du RGPD et du règlement européen sur l’IA.',
  objectives: [
    'Rédiger avec l’IA des offres d’emploi non discriminantes',
    'Connaître le cadre du tri de candidatures : Code du travail, RGPD, règlement européen sur l’IA et son calendrier',
    'Utiliser l’IA pour préparer les entretiens annuels sans déléguer l’évaluation',
    'Construire son plan personnel',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Élodie, chargée de ressources humaines dans une entreprise industrielle de 300 salariés',
      text: 'Élodie recrute une trentaine de personnes par an, prépare la campagne d’entretiens annuels et répond chaque jour aux questions des salariés. Un éditeur lui propose un logiciel qui « classe automatiquement les CV par score ». Sa direction lui demande ce qu’elle en pense, et comment utiliser l’IA dans le service sans prendre de risque.',
    },
    { t: 'h', text: 'Un métier transformé, et très encadré' },
    { t: 'p', text: 'L’Organisation internationale du travail (2025) estime qu’un travailleur sur quatre dans le monde occupe un emploi exposé à l’IA générative, et que la plupart des emplois seront **transformés plutôt que supprimés**. En ressources humaines, les tâches d’écriture (offres, courriers, notes) s’accélèrent nettement. Mais dès qu’il s’agit de choisir ou d’évaluer des personnes, le cadre juridique est parmi les plus exigeants.' },
    { t: 'cards', items: [
      { title: 'Accélère : l’écrit RH', text: 'Offres d’emploi, courriers, notes d’information, foire aux questions interne, supports d’accueil.' },
      { title: 'Transforme : le recrutement', text: 'Préparer des grilles d’entretien structurées, reformuler une offre, analyser ses propres biais. Les outils de tri automatique, eux, relèvent d’un régime à haut risque.' },
      { title: 'Transforme : l’entretien annuel', text: 'Préparer la trame, aider le manager à formuler des objectifs clairs, synthétiser les besoins de formation.' },
      { title: 'Reste humain : la décision', text: 'Choisir un candidat, évaluer un salarié, accompagner une situation difficile : la responsabilité reste celle de l’employeur et de ses managers.' },
    ] },
    { t: 'h', text: 'Le cadre à connaître' },
    { t: 'list', items: [
      '**Non-discrimination** : aucune personne ne peut être écartée d’une procédure de recrutement en raison de l’un des critères de l’article L1132-1 du Code du travail (origine, sexe, âge, situation de famille, état de santé, handicap, lieu de résidence, apparence physique, nom de famille, etc.).',
      '**Lien avec le poste** : les informations demandées à un candidat doivent avoir un lien direct et nécessaire avec l’emploi proposé (article L1221-6). Les méthodes d’aide au recrutement doivent être pertinentes et portées à la connaissance du candidat (articles L1221-6 à L1221-9, service-public.gouv.fr).',
      '**RGPD et information des candidats** : selon la CNIL, les candidats doivent être informés notamment de la finalité, de la durée de conservation et de l’existence éventuelle d’une décision automatisée, par exemple un tri algorithmique. Le comité social et économique doit être informé avant la mise en place d’un outil d’aide au recrutement. Un vivier de candidatures se conserve en principe deux ans au plus après le dernier contact.',
      '**Règlement européen sur l’IA** : les systèmes d’IA utilisés pour le recrutement ou la sélection (diffusion ciblée d’offres, analyse et filtrage des candidatures, évaluation des candidats) sont classés **à haut risque** (annexe III). Depuis le 2 février 2025, il est en outre interdit d’utiliser l’IA pour **déduire les émotions** d’une personne sur le lieu de travail, sauf raisons médicales ou de sécurité.',
    ] },
    { t: 'callout', tone: 'info', title: 'Le calendrier du « haut risque » après l’Omnibus numérique', text: 'Les obligations applicables aux systèmes à haut risque de l’annexe III, dont le recrutement, devaient s’appliquer le 2 août 2026. Le règlement « Omnibus numérique sur l’IA » (règlement (UE) 2026/1744, publié au Journal officiel de l’Union le 24 juillet 2026) les a reportées au **2 décembre 2027**. Ce report ne suspend ni le Code du travail, ni le RGPD, ni l’interdiction de la reconnaissance des émotions au travail : un outil de tri doit déjà être pertinent, transparent et non discriminant.' },
    { t: 'callout', tone: 'warn', title: 'Le risque propre à l’IA', text: 'Un outil qui apprend à partir des recrutements passés peut reproduire leurs déséquilibres, sans qu’aucun critère interdit n’apparaisse explicitement : un code postal, une interruption de carrière ou un prénom peuvent suffire à écarter des profils. L’employeur reste responsable des effets de l’outil qu’il utilise.' },
    { t: 'h', text: 'Voir faire : une offre d’emploi' },
    {
      t: 'views', title: 'La même offre, avant et après relecture',
      labels: ['Générée sans consigne', 'Relue et cadrée'],
      lines: [
        ['Vous rejoindrez une équipe ', { a: 'jeune et dynamique de 25-35 ans', b: 'de maintenance de huit personnes' }, '.'],
        [{ a: '', b: 'Missions : diagnostic et réparation des lignes de production. Profil : expérience de deux ans en maintenance industrielle, habilitation électrique.' }],
        [{ a: 'Disponibilité totale, sans contraintes familiales.', b: 'Horaires en 2 × 8, astreintes un week-end sur quatre.' }],
        [{ a: 'Français langue maternelle exigé. Habiter à moins de 10 km.', b: 'Poste ouvert à toutes et à tous.' }],
      ],
      notes: ['L’âge, la situation de famille, la langue maternelle et le lieu de résidence : quatre critères qui exposent à une discrimination. Et rien sur le travail lui-même.', 'L’offre décrit le poste, les compétences et les contraintes réelles. Chacun peut juger s’il peut les tenir.'],
      caption: 'Exemple fictif. Passez d’une version à l’autre : les critères personnels ont laissé place aux contraintes du poste.',
    },
    { t: 'chat', messages: [
      { role: 'user', text: 'Relis cette offre d’emploi et signale toute formulation qui pourrait renvoyer à un critère de discrimination de l’article L1132-1 du Code du travail (âge, sexe, situation de famille, origine, lieu de résidence, apparence, santé…). Pour chaque formulation, propose une alternative centrée sur les compétences ou les contraintes réelles du poste.' },
      { role: 'ai', text: '« Jeune et dynamique » et « 25-35 ans » renvoient à l’âge : préférez « vous aimez le travail en équipe et les environnements rythmés ». « Sans contraintes familiales » renvoie à la situation de famille : décrivez plutôt les horaires et astreintes. « Français langue maternelle » peut renvoyer à l’origine : indiquez le niveau de français nécessaire au poste. « À moins de 10 km » renvoie au lieu de résidence : précisez plutôt les contraintes d’astreinte, si elles le justifient.' },
    ] },
    { t: 'prompt', title: 'Préparer une grille d’entretien structurée', text: 'Pour un poste de technicien de maintenance (missions : [coller]), propose une grille d’entretien de huit questions, identiques pour tous les candidats, chacune liée à une compétence du poste, avec ce qui caractérise une réponse solide. Exclus toute question sur la vie privée, la famille, la santé, l’origine ou l’âge.' },
    { t: 'prompt', title: 'Préparer un entretien annuel (côté manager)', text: 'Voici la fiche de poste et les objectifs de l’an dernier, sans nom ni donnée personnelle : [coller]. Propose une trame d’entretien annuel : bilan des objectifs, trois questions ouvertes, formulation d’objectifs mesurables pour l’année à venir, besoins de formation. Ne formule aucune appréciation sur la personne.' },
    {
      t: 'rewrite',
      title: 'Exercice 1 · Réécrivez l’offre',
      instructions: 'Réécrivez cette offre pour qu’elle décrive le poste et les compétences, sans critère discriminatoire.',
      start: 'Recherchons assistante commerciale, jeune diplômée, bonne présentation, célibataire de préférence car déplacements fréquents. Habiter le secteur.',
      criteria: [
        { label: 'Formulation ouverte à tous (pas de genre imposé)', keywords: ['assistant(e)', 'assistant ou assistante', 'h/f', 'f/h', 'toutes et tous', 'assistant·e'] },
        { label: 'Missions du poste décrites', keywords: ['mission', 'devis', 'suivi', 'clients', 'commandes'] },
        { label: 'Compétences ou expérience au lieu de critères personnels', keywords: ['expérience', 'compétence', 'maîtrise', 'diplôme', 'formation'] },
        { label: 'Contraintes réelles énoncées (déplacements)', keywords: ['déplacement', 'permis', 'horaires'] },
      ],
      model: 'Assistant(e) commercial(e). Missions : préparer les devis, suivre les commandes et assurer le lien avec les clients professionnels. Profil : formation commerciale (bac +2) ou expérience équivalente, maîtrise d’un tableur. Le poste comporte des déplacements régionaux deux jours par semaine ; permis B nécessaire. Poste ouvert à toutes et à tous.',
    },
    {
      t: 'scenario',
      title: 'Exercice 2 · Le logiciel de tri de CV',
      start: 'debut',
      steps: {
        debut: {
          text: 'L’éditeur présente son logiciel : « Notre IA attribue un score à chaque CV et écarte automatiquement les candidatures sous 60/100. » Que demandez-vous en premier ?',
          choices: [
            { label: 'Le prix et la date de mise en service.', next: 'fin-pauvre', feedback: 'Avant le prix : comment l’outil décide, sur quelles données, et avec quels contrôles. L’employeur reste responsable des discriminations produites par l’outil.' },
            { label: 'Les critères pris en compte, les tests de non-discrimination réalisés, et la possibilité d’un examen humain des candidatures écartées.', next: 'suite', feedback: 'Ce sont les bonnes questions : pertinence, absence de biais, contrôle humain.', good: true },
          ],
        },
        suite: {
          text: 'L’éditeur reste vague sur les critères et indique que l’outil « s’inspire de vos meilleurs recrutements passés ». Que faites-vous ?',
          choices: [
            { label: 'Vous déployez l’outil : le haut risque n’entre en application qu’en décembre 2027.', next: 'fin-pauvre', feedback: 'Le report ne change rien au Code du travail ni au RGPD : un outil opaque, qui reproduit le passé, expose déjà à la discrimination, et les candidats comme le CSE doivent être informés.' },
            { label: 'Vous suspendez le projet tant que les critères ne sont pas documentés, et associez le délégué à la protection des données et le CSE.', next: 'fin-ok', feedback: 'Prudent et conforme : transparence, information des instances, contrôle humain avant toute décision.', good: true },
          ],
        },
        'fin-ok': { text: 'L’éditeur fournit finalement une documentation et une option sans rejet automatique : l’outil classe, un recruteur examine toutes les candidatures. Les candidats sont informés de l’usage d’un outil d’aide au tri. Vous vous préparez ainsi aux obligations du 2 décembre 2027.' },
        'fin-pauvre': { text: 'Le risque juridique et humain reste entier. Recommencez.' },
      },
    },
    {
      t: 'checklist',
      title: 'Exercice 3 · Votre plan sur quatre semaines',
      instructions: 'Pour votre service RH.',
      items: [
        'Faire relire vos trois dernières offres d’emploi par l’IA, avec la consigne de signaler les critères de l’article L1132-1.',
        'Créer une grille d’entretien structurée pour votre poste le plus recruté.',
        'Recenser les outils d’IA déjà utilisés dans vos recrutements, y compris dans les plateformes d’annonces.',
        'Vérifier que l’information des candidats mentionne tout outil d’aide au tri.',
        'Préparer avec votre direction le calendrier du 2 décembre 2027 pour les outils à haut risque.',
      ],
    },
    { t: 'keypoints', items: [
      'L’IA accélère l’écrit RH ; choisir et évaluer des personnes reste une responsabilité humaine.',
      'Une offre décrit le poste, les compétences et les contraintes réelles, jamais des critères personnels.',
      'Le tri de candidatures par IA est à haut risque : obligations reportées au 2 décembre 2027 par l’Omnibus numérique, mais Code du travail et RGPD s’appliquent déjà.',
      'Informer les candidats et le CSE, garder un examen humain, documenter les critères.',
    ] },
  ],
  quiz: [
    { q: 'À quelle date les obligations « haut risque » du règlement européen sur l’IA s’appliquent-elles aux outils de recrutement ?', options: ['Elles s’appliquent depuis le 2 août 2026', 'Au 2 décembre 2027, après le report décidé par l’Omnibus numérique', 'Jamais : le recrutement n’est pas concerné', 'Au 1er janvier 2030'], answer: 1, explain: 'Le règlement (UE) 2026/1744, publié le 24 juillet 2026, a reporté du 2 août 2026 au 2 décembre 2027 les obligations des systèmes à haut risque de l’annexe III, dont le recrutement.' },
    { q: 'Que dit le Code du travail des informations demandées à un candidat ?', options: ['Elles sont libres', 'Elles peuvent porter sur la situation de famille', 'Elles doivent avoir un lien direct et nécessaire avec l’emploi proposé', 'Elles doivent être collectées par une IA'], answer: 2, explain: 'Article L1221-6 du Code du travail. La situation de famille fait partie des critères de discrimination de l’article L1132-1.' },
    { q: 'Votre entreprise utilise un outil de tri algorithmique des candidatures. Qui doit en être informé ?', options: ['Les candidats et le comité social et économique', 'Personne, c’est un outil interne', 'Seulement l’éditeur', 'Seulement les candidats retenus'], answer: 0, explain: 'Selon la CNIL, l’information des candidats mentionne l’existence d’une décision automatisée, et le CSE est informé avant la mise en place d’un outil d’aide au recrutement.' },
    { q: 'Un manager veut utiliser une caméra « intelligente » qui analyse les émotions des salariés pendant leur entretien annuel. Qu’en est-il ?', options: ['C’est autorisé si les salariés sont prévenus', 'C’est autorisé à partir de 2027', 'C’est recommandé pour objectiver l’évaluation', 'C’est interdit par le règlement européen sur l’IA depuis le 2 février 2025, sauf raisons médicales ou de sécurité'], answer: 3, explain: 'La reconnaissance des émotions sur le lieu de travail fait partie des pratiques interdites, applicables depuis le 2 février 2025.' },
  ],
};
