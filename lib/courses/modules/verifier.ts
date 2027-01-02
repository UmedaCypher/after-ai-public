import type { Module } from '../types';

/** S6 · Vérifier une réponse, repérer une hallucination. Module socle, réutilisé dans la plupart des formations. */
export const verifier: Module = {
  slug: 'verifier-une-reponse',
  code: 'S6',
  title: 'Vérifier une réponse et repérer une hallucination',
  minutes: 15,
  updated: '2026-12-17',
  summary: 'Les erreurs typiques d’un assistant IA, et une méthode en cinq réflexes pour ne jamais les reprendre à son compte.',
  objectives: [
    'Reconnaître les quatre erreurs les plus fréquentes d’un assistant IA',
    'Savoir quelles réponses vérifier systématiquement, et lesquelles relire seulement',
    'Appliquer cinq réflexes de vérification en quelques minutes',
    'Écrire une demande qui limite les inventions',
  ],
  blocks: [
    {
      t: 'situation',
      scene: 'source-introuvable',
      who: 'Nadia, chargée de mission dans une intercommunalité',
      text: 'Nadia prépare une note pour les élus sur la protection des données. Elle demande à un assistant IA un paragraphe de synthèse. La réponse est claire, bien écrite, chiffrée et sourcée. Elle la colle dans sa note. Le lendemain, un élu lui demande la référence de l’étude citée : elle n’existe pas.',
    },
    { t: 'p', text: 'Un assistant IA ne cherche pas la vérité : il produit la suite de mots la plus **plausible**. La plupart du temps, plausible et vrai se recouvrent. Quand ce n’est pas le cas, l’erreur est écrite avec la même assurance que le reste. On parle d’**hallucination**.' },
    { t: 'h', text: 'Les quatre erreurs à connaître' },
    {
      t: 'anatomy',
      title: 'Une réponse impeccable, quatre erreurs',
      segments: [
        { text: 'Le télétravail s’est installé dans les mairies.' },
        { text: 'Selon le baromètre 2024 de l’Institut national du travail à distance,', label: 'La source inventée', note: 'Une étude, un article de loi, un lien qui ont l’air réels. Le titre est vraisemblable, l’organisme aussi ; le document n’existe pas.' },
        { text: '73,4 % des agents territoriaux y ont recours chaque semaine.', label: 'Le fait inventé', note: 'Un chiffre, une date, un nom ou une règle sans origine. Mêlé à des faits justes, il devient crédible, et la décimale le fait paraître encore plus sérieux.' },
        { text: 'Cette hausse prouve que le télétravail améliore le service rendu.', label: 'Le raisonnement bancal', note: 'Une conclusion qui ne découle pas de ce qui précède : une pratique répandue n’est pas forcément une pratique efficace. Même vigilance avec les calculs.' },
        { text: 'La règle reste de trois jours par semaine au maximum.', label: 'Le chiffre faux ou périmé', note: 'Une règle a pu être juste à une date et changer depuis. Les modèles ont une date limite de connaissance : on date l’information et on la contrôle sur Légifrance.' },
      ],
      caption: 'Rien dans le style ne distingue le vrai du faux. Texte fictif, écrit pour l’exercice.',
    },
    { t: 'callout', tone: 'warn', title: 'Le piège', text: 'Plus une réponse est précise (un chiffre au dixième, une référence complète), plus elle **paraît** fiable. Pour une IA, la précision n’est pas un gage de vérité : c’est un style.' },
    {
      t: 'sort',
      title: 'Exercice 1 · Que faut-il vérifier ?',
      instructions: 'Rangez chaque élément d’une réponse d’IA dans la bonne colonne.',
      columns: ['À vérifier systématiquement', 'Une relecture suffit'],
      items: [
        { text: 'Un chiffre précis attribué à une étude', col: 0, why: 'Le chiffre comme l’étude peuvent être inventés : on remonte à la source.' },
        { text: 'Des idées de titres pour une affiche', col: 1, why: 'Rien à prouver : vous jugez sur pièce.' },
        { text: 'Un numéro d’article de loi', col: 0, why: 'Les références juridiques sont une source fréquente d’inventions. Vérifiez sur Légifrance.' },
        { text: 'La reformulation plus polie de votre propre courriel', col: 1, why: 'Vous connaissez le fond : relisez pour vérifier que le sens n’a pas changé.' },
        { text: 'Une date d’entrée en vigueur', col: 0, why: 'Les dates changent et le modèle peut être en retard sur l’actualité.' },
        { text: 'Le plan d’une présentation', col: 1, why: 'C’est une proposition de structure : à vous de l’adapter.' },
        { text: 'Le résumé d’un long document que vous avez fourni', col: 0, why: 'Vérifiez par sondage : le résumé peut omettre ou déformer un point important.' },
      ],
    },
    { t: 'h', text: 'Cinq réflexes de vérification' },
    { t: 'list', ordered: true, items: [
      '**Repérer les affirmations vérifiables** : chiffres, dates, noms, citations, références. C’est là que se cachent les erreurs.',
      '**Remonter à la source primaire** : le texte officiel, l’étude elle-même, le site de l’organisme. Pas un article qui la cite.',
      '**Ouvrir chaque lien** : une source que vous n’avez pas ouverte n’est pas une source.',
      '**Croiser** : une information importante se confirme sur deux sources indépendantes.',
      '**Demander à l’IA ses doutes** : « Quelles affirmations de ta réponse sont les moins sûres ? » Elle les signale souvent mieux qu’on ne le pense.',
    ] },
    {
      t: 'spot',
      title: 'Exercice 2 · Trouvez les trois erreurs',
      instructions: 'Voici la réponse qu’a reçue Nadia. Touchez les phrases qui vous semblent fausses, puis vérifiez.',
      segments: [
        { text: 'Le RGPD, règlement européen sur la protection des données, s’applique depuis le 25 mai 2018.' },
        { text: 'Il ne concerne que les organisations de plus de 250 salariés.', wrong: 'Faux. Le RGPD s’applique à toute organisation qui traite des données personnelles, quelle que soit sa taille. Le seuil de 250 salariés ne concerne qu’une dispense partielle de tenir le registre des traitements.' },
        { text: 'En cas de manquement, les amendes peuvent atteindre 20 millions d’euros ou 4 % du chiffre d’affaires annuel mondial.' },
        { text: 'En France, c’est la CNIL, autorité européenne de contrôle, qui veille à son application.', wrong: 'Faux. La CNIL est l’autorité française. Au niveau européen, les autorités nationales se coordonnent au sein du Comité européen de la protection des données (CEPD).' },
        { text: 'Selon une étude de la CNIL publiée en 2023, 87 % des PME françaises sont aujourd’hui en conformité.', wrong: 'Inventé. Ni l’étude ni le chiffre ne se retrouvent sur le site de la CNIL. Un chiffre précis attribué à une source vraisemblable est le cas typique d’hallucination.' },
        { text: 'Chaque personne peut demander l’accès aux données qui la concernent.' },
      ],
      lesson: 'Les phrases vraies et fausses ont exactement le même ton. Seule la vérification à la source (ici le site de la CNIL et le texte du règlement) permet de faire le tri.',
    },
    { t: 'h', text: 'Demander mieux pour vérifier moins' },
    { t: 'p', text: 'Une bonne demande ne supprime pas les erreurs, mais elle les rend visibles. Trois consignes changent beaucoup : exiger des sources ouvrables, autoriser l’IA à dire qu’elle ne sait pas, et lui faire distinguer les faits établis de ses estimations.' },
    {
      t: 'rewrite',
      title: 'Exercice 3 · Réécrivez la demande',
      instructions: 'Améliorez cette demande pour qu’elle limite les inventions et facilite la vérification.',
      start: 'Donne-moi les chiffres du chômage des jeunes en France.',
      criteria: [
        { label: 'Préciser la période ou la date des données', keywords: ['202', 'dernier', 'trimestre', 'année', 'date', 'récent'] },
        { label: 'Exiger une source avec un lien pour chaque chiffre', keywords: ['source', 'lien', 'référence', 'insee', 'dares'] },
        { label: 'Autoriser l’IA à dire qu’elle ne sait pas', keywords: ['sais pas', 'pas sûr', 'incertain', 'ne pas inventer', 'invente'] },
        { label: 'Faire distinguer faits établis et estimations', keywords: ['estimation', 'distingue', 'certain', 'fiab'] },
      ],
      model: 'Donne-moi le taux de chômage des 15-24 ans en France pour la période la plus récente que tu connais, en indiquant cette période. Pour chaque chiffre, cite la source (Insee, Dares ou Eurostat) avec un lien vers la page exacte. Si tu n’es pas sûr d’un chiffre, dis-le plutôt que de l’estimer, et sépare clairement les chiffres officiels de tes éventuelles estimations.',
    },
    {
      t: 'scenario',
      title: 'Exercice 4 · Mise en situation',
      start: 'debut',
      steps: {
        debut: {
          text: 'Il est 17 h. Votre responsable attend pour demain une note de deux pages. L’IA vous a fourni un texte qui cite trois études et un article du Code du travail. Vous avez 30 minutes. Que faites-vous ?',
          choices: [
            { label: 'J’envoie le texte tel quel, il est très bien écrit.', next: 'fin-risque', feedback: 'Si une seule référence est fausse, c’est toute la note qui perd sa crédibilité, et la vôtre avec.' },
            { label: 'Je vérifie d’abord l’article du Code du travail et les trois études.', next: 'verif', feedback: 'Bon réflexe : les références sont le point le plus fragile.', good: true },
            { label: 'Je supprime toutes les références pour ne pas prendre de risque.', next: 'fin-pauvre', feedback: 'Prudent, mais la note perd ce qui la rendait utile. Mieux vaut vérifier que supprimer.' },
          ],
        },
        verif: {
          text: 'L’article de loi existe bien. Deux études sont réelles ; la troisième est introuvable. Que faites-vous ?',
          choices: [
            { label: 'Je garde la phrase, en retirant le nom de l’étude.', next: 'fin-risque', feedback: 'Le chiffre reste sans origine : il est probablement inventé lui aussi.' },
            { label: 'Je retire l’affirmation, ou je la remplace par une source que j’ai ouverte.', next: 'fin-ok', feedback: 'Exactement : une affirmation sans source vérifiée n’a pas sa place dans une note.', good: true },
          ],
        },
        'fin-ok': { text: 'Votre note part à l’heure, avec des références que vous pouvez défendre. Ces 20 minutes de vérification sont le vrai travail que l’IA ne fait pas à votre place.' },
        'fin-risque': { text: 'Le lendemain, une référence ne tient pas. Recommencez pour trouver un meilleur chemin.' },
        'fin-pauvre': { text: 'La note est sûre, mais creuse. Recommencez pour trouver un meilleur chemin.' },
      },
    },
    { t: 'keypoints', items: [
      'Une IA produit du plausible : la précision et l’assurance ne prouvent rien.',
      'Chiffres, dates, noms, références et liens se vérifient toujours à la source primaire.',
      'Une source que vous n’avez pas ouverte n’est pas une source.',
      'Une bonne demande exige des sources et autorise l’IA à dire « je ne sais pas ».',
    ] },
  ],
  quiz: [
    { q: 'Une réponse d’IA cite une étude avec un titre, un auteur et une année. Que faites-vous ?', options: ['Je la cite telle quelle, la référence est complète', 'Je retrouve l’étude elle-même avant de la citer', 'Je demande à l’IA si l’étude existe, et je la crois'], answer: 1, explain: 'Une référence complète peut être entièrement inventée. Seule l’étude retrouvée et ouverte fait foi ; l’IA peut se tromper en confirmant.' },
    { q: 'Quel élément d’une réponse demande le moins de vérification ?', options: ['Un pourcentage', 'Une date d’entrée en vigueur', 'Des idées de titres'], answer: 2, explain: 'Les idées se jugent sur pièce. Les chiffres et les dates se vérifient.' },
    { q: 'Qu’est-ce qu’une source primaire ?', options: ['Le premier résultat d’un moteur de recherche', 'Le document d’origine : le texte officiel, l’étude, la donnée publiée', 'Un article de presse qui cite l’étude'], answer: 1, explain: 'Remonter au document d’origine évite les erreurs de recopie et les inventions.' },
    { q: 'Quelle consigne limite le mieux les inventions ?', options: ['« Sois très précis »', '« Réponds vite »', '« Si tu n’es pas sûr, dis-le, et cite une source avec un lien »'], answer: 2, explain: 'Exiger de la précision pousse au contraire l’IA à inventer des détails. Autoriser le doute et exiger des sources rend les erreurs visibles.' },
  ],
};
