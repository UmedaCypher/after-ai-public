import type { Module } from '../types';

/** P5 · Embarquer les équipes. Formations « Piloter l’IA dans sa PME » et « Manager une équipe qui travaille avec l’IA ». */
export const embarquerEquipes: Module = {
  slug: 'embarquer-les-equipes',
  code: 'P5',
  title: 'Embarquer les équipes',
  minutes: 15,
  updated: '2026-12-28',
  summary: 'Comment introduire un outil d’IA en traitant les inquiétudes au lieu de les contourner, et quand consulter le comité social et économique.',
  objectives: [
    'Distinguer les principales sources de résistance et y répondre sur le fond',
    'Savoir quand l’introduction d’un outil d’IA peut exiger la consultation du CSE',
    'Construire une annonce et un déploiement qui associent les équipes',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Sandrine, directrice d’une entreprise de logistique de 80 salariés',
      text: 'Sandrine veut introduire un assistant IA pour préparer les devis et répondre aux demandes des clients. Avant même l’annonce, une rumeur circule à l’accueil et au service commercial : « Ils vont remplacer la moitié de l’équipe. » Deux élus du CSE demandent un rendez-vous.',
    },
    { t: 'p', text: 'Une résistance au changement n’est pas un caprice : c’est souvent une **question légitime** posée de travers. Celui qui craint pour son emploi, celui qui ne veut pas perdre la partie de son métier qu’il aime, celui qui redoute d’être surveillé : chacun a besoin d’une réponse différente.' },
    { t: 'h', text: 'Quatre inquiétudes fréquentes' },
    { t: 'cards', items: [
      { title: 'La peur pour l’emploi', text: '« Est-ce que mon poste va disparaître ? » Elle appelle une réponse claire et honnête sur les intentions de la direction, pas une formule rassurante qu’on ne pourra pas tenir.' },
      { title: 'La perte de sens', text: '« Je ne veux pas devenir correcteur de textes écrits par une machine. » Elle appelle une discussion sur les tâches : lesquelles l’IA prend, lesquelles restent, et ce que l’on fait du temps libéré.' },
      { title: 'La peur d’être évalué ou surveillé', text: '« Va-t-on comparer mon rendement à celui de l’outil ? » Elle appelle des engagements écrits sur ce qui sera mesuré, et ce qui ne le sera pas.' },
      { title: 'Le manque d’assurance', text: '« Je ne suis pas à l’aise avec l’informatique. » Elle appelle de la formation, du temps pour apprendre, et un droit à l’erreur pendant la prise en main.' },
    ] },
    { t: 'callout', tone: 'info', title: 'Ce que montrent les chiffres', text: 'Selon l’Insee (Insee Première n° 2120, juillet 2026), le **manque d’expertise** est cité comme frein par 53 % des entreprises qui utilisent déjà l’IA. Former les équipes n’est pas un supplément : c’est une condition de réussite.' },
    { t: 'h', text: 'Le CSE : quand faut-il le consulter ?' },
    { t: 'p', text: 'Dans les entreprises d’**au moins 50 salariés**, le comité social et économique est **informé et consulté** sur « l’introduction de nouvelles technologies » et sur tout aménagement important modifiant les conditions de santé, de sécurité ou de travail (**article L2312-8, II, 4° du Code du travail** ; l’article L2312-1 réserve ces attributions aux entreprises d’au moins 50 salariés). Un outil d’IA peut relever de cette notion.' },
    { t: 'p', text: 'Les tribunaux ont commencé à préciser la règle, et leurs décisions invitent à la prudence :' },
    { t: 'list', items: [
      '**Tribunal judiciaire de Nanterre, référé, 14 février 2025** : le déploiement d’outils intégrant de l’IA, même présenté comme une phase d’expérimentation, nécessitait la consultation du CSE.',
      '**Tribunal judiciaire de Créteil, référé, 15 juillet 2025** : l’utilisation d’outils d’IA déployés sans consulter le CSE a été suspendue jusqu’à la fin de la consultation, le juge estimant que les conditions de travail étaient affectées.',
      '**Tribunal judiciaire de Paris, référé, 10 février 2026** : pour un test de quatre mois, sur la base du volontariat, sans décision de déploiement et sans effet démontré sur l’organisation du travail, la consultation n’était pas exigée.',
    ] },
    { t: 'callout', tone: 'warn', title: 'Le critère qui compte', text: 'Ce n’est pas le mot « IA » qui déclenche la consultation, ce sont les **répercussions prévisibles sur le travail** : tâches modifiées, organisation changée, charge ou contrôle de l’activité. Ces décisions de référé ne fixent pas encore une jurisprudence stable. En cas de doute, informer et consulter tôt coûte moins cher qu’une suspension, et améliore le projet.' },
    { t: 'p', text: 'En dessous de 50 salariés, cette consultation formelle ne s’impose pas, mais les mêmes questions se posent. Associer les salariés, ou leurs représentants s’il y en a, reste la meilleure façon de faire adopter l’outil.' },
    { t: 'h', text: 'Voir faire : deux façons d’annoncer' },
    { t: 'p', text: 'Première façon : « À partir du 1er mars, nous déployons un assistant IA pour gagner en productivité. Chacun devra l’utiliser. Merci de votre adaptation. » Tout est décidé, rien n’est expliqué. Voici la seconde.' },
    {
      t: 'anatomy', title: 'Une annonce qui embarque',
      segments: [
        { text: '« Nous envisageons d’utiliser un assistant IA pour préparer les premiers jets de devis.', label: 'Quoi', note: 'Une tâche précise, et un verbe honnête : « envisageons ». Rien n’est encore joué.' },
        { text: 'Aucun poste n’est supprimé dans ce projet.', label: 'Ce qui ne change pas', note: 'La question que tout le monde se pose, traitée dès la deuxième phrase. À n’écrire que si la direction peut le tenir.' },
        { text: 'Avant toute décision, nous lançons un essai de six semaines avec trois volontaires, et le CSE sera consulté.', label: 'Comment', note: 'Un essai limité, des volontaires, les représentants associés avant la décision.' },
        { text: 'Les règles d’usage seront écrites avec vous.', label: 'Avec qui', note: 'Les équipes passent de spectatrices à autrices des règles.' },
        { text: 'Réunion d’échange jeudi à 14 h. »', label: 'Quand en parler', note: 'Une date proche évite que la rumeur occupe le terrain.' },
      ],
      caption: 'Exemple fictif. Elle est plus longue que la première, et chaque phrase répond à une inquiétude.',
    },
    {
      t: 'sort',
      title: 'Exercice 1 · Embarquer ou braquer ?',
      instructions: 'Rangez chaque réponse de la direction à une inquiétude exprimée par un salarié.',
      columns: ['Embarque l’équipe', 'Braque l’équipe'],
      items: [
        { text: '« Vous avez raison de poser la question. Voici précisément les tâches concernées, et celles qui ne le sont pas. »', col: 0, why: 'Reconnaître la question et répondre sur le fond rassure plus qu’une formule générale.' },
        { text: '« Ne vous inquiétez pas, l’IA ne remplacera jamais personne. »', col: 1, why: 'Une promesse absolue que personne ne peut garantir : elle sera rappelée au premier changement.' },
        { text: '« Ceux qui ne s’adaptent pas resteront sur le bord de la route. »', col: 1, why: 'La menace renforce la peur et pousse à la résistance passive.' },
        { text: '« Nous nous engageons par écrit : l’outil ne servira pas à mesurer le rendement individuel. »', col: 0, why: 'Un engagement précis et vérifiable répond directement à la peur d’être surveillé.' },
        { text: '« Une demi-journée de formation est prévue, et vous aurez un mois pour prendre l’outil en main sans objectif chiffré. »', col: 0, why: 'Du temps et un droit à l’erreur répondent au manque d’assurance.' },
        { text: '« Le projet est décidé, le CSE sera informé après le déploiement. »', col: 1, why: 'Dans une entreprise d’au moins 50 salariés, cela expose à une suspension du projet, et cela confirme aux équipes qu’elles ne sont pas écoutées.' },
      ],
    },
    {
      t: 'scenario',
      title: 'Exercice 2 · Mise en situation avec Sandrine',
      start: 'debut',
      steps: {
        debut: {
          text: 'La rumeur enfle. Les deux élus du CSE vous demandent si un projet d’IA est en cours et s’il menace des postes. L’outil n’est pas encore choisi. Que répondez-vous ?',
          choices: [
            { label: 'Démentir : aucun projet n’existe pour l’instant.', next: 'fin-confiance', feedback: 'C’est inexact, et cela se saura. La confiance perdue est difficile à reconstruire.' },
            { label: 'Confirmer le projet, expliquer qu’il porte sur les devis, et annoncer que le CSE sera consulté avant toute décision de déploiement.', next: 'essai', feedback: 'Transparence et calendrier clair : les élus deviennent des interlocuteurs plutôt que des opposants.', good: true },
            { label: 'Répondre que le sujet relève de la seule direction.', next: 'fin-conflit', feedback: 'L’introduction d’une nouvelle technologie fait partie des sujets sur lesquels le CSE est consulté dans une entreprise de cette taille.' },
          ],
        },
        essai: {
          text: 'Vous voulez démarrer par un essai. Comment l’organisez-vous ?',
          choices: [
            { label: 'Tout le service commercial utilise l’outil dès lundi, pour aller vite.', next: 'fin-conflit', feedback: 'Un usage généralisé qui modifie les tâches de tout un service ressemble à un déploiement, et la jurisprudence de 2025 a jugé qu’une expérimentation peut déjà exiger la consultation.' },
            { label: 'Trois volontaires, six semaines, une tâche précise, des critères de bilan écrits, et le CSE tenu informé du cadre de l’essai.', next: 'objection', feedback: 'Un périmètre limité et transparent, qui produit des faits pour la consultation.', good: true },
          ],
        },
        objection: {
          text: 'Pendant l’essai, Marc, chargé de clientèle depuis quinze ans, vous dit : « Si l’outil fait mes devis, à quoi je sers ? » Que lui répondez-vous ?',
          choices: [
            { label: 'Lui demander quelle partie de son travail il veut garder, et lui proposer de relire et d’améliorer les modèles de devis avec son expérience.', next: 'fin-ok', feedback: 'Son expertise devient la référence de qualité de l’outil : il passe du statut de menacé à celui de garant.', good: true },
            { label: 'Lui rappeler qu’il doit s’adapter comme tout le monde.', next: 'fin-confiance', feedback: 'Sa question porte sur le sens de son métier. Sans réponse, il risque de décrocher, ou de chercher à démontrer que l’outil ne marche pas.' },
          ],
        },
        'fin-ok': { text: 'Au bilan, l’essai montre un gain sur les premiers jets et quelques erreurs repérées par Marc. Le CSE dispose de faits concrets pour rendre son avis, et les règles d’usage sont écrites avec l’équipe. Le déploiement démarre sur des bases solides.' },
        'fin-confiance': { text: 'L’équipe a le sentiment qu’on lui cache quelque chose. L’outil sera peu utilisé, ou contourné. Recommencez pour trouver un meilleur chemin.' },
        'fin-conflit': { text: 'Le CSE saisit le juge des référés, qui peut suspendre l’utilisation de l’outil jusqu’à la fin de la consultation. Le projet prend des mois de retard. Recommencez.' },
      },
    },
    { t: 'keypoints', items: [
      'Une résistance est souvent une question légitime : emploi, sens du métier, surveillance, compétences.',
      'Ne promettre que ce que l’on peut tenir, et prendre des engagements écrits et vérifiables.',
      'À partir de 50 salariés, l’introduction d’une nouvelle technologie relève de la consultation du CSE (article L2312-8 du Code du travail) dès lors qu’elle a des répercussions prévisibles sur le travail.',
      'Commencer par un essai limité, transparent et associé aux volontaires produit des faits et de la confiance.',
    ] },
  ],
  quiz: [
    { q: 'Dans une entreprise de 120 salariés, sur quel fondement le CSE peut-il être consulté sur l’introduction d’un outil d’IA ?', options: ['Le règlement intérieur de l’entreprise', 'Le RGPD uniquement', 'Aucun : l’IA n’entre dans aucune catégorie prévue', 'L’article L2312-8 du Code du travail, qui vise l’introduction de nouvelles technologies'], answer: 3, explain: 'L’article L2312-8 prévoit l’information et la consultation du CSE sur l’introduction de nouvelles technologies dans les entreprises d’au moins 50 salariés.' },
    { q: 'Selon les décisions de référé rendues en 2025 et 2026, qu’est-ce qui déclenche surtout l’obligation de consulter ?', options: ['Les répercussions prévisibles de l’outil sur le travail des salariés', 'Le prix de l’outil', 'Le fait que l’outil soit d’origine étrangère'], answer: 0, explain: 'À Créteil (2025), le juge a relevé que les conditions de travail étaient affectées ; à Paris (2026), il a écarté la consultation pour un test volontaire aux effets limités.' },
    { q: 'Un salarié craint d’être surveillé par le nouvel outil. Quelle réponse est la plus efficace ?', options: ['« Vous n’avez rien à cacher, donc rien à craindre. »', '« Nous nous engageons par écrit sur ce qui sera mesuré et ce qui ne le sera pas. »', '« Nous verrons cela plus tard. »'], answer: 1, explain: 'Un engagement précis et vérifiable répond à l’inquiétude ; une formule générale ou un report l’entretiennent.' },
  ],
};
