import type { Module } from '../types';

/** T15 · Faire travailler plusieurs outils ensemble. Module lié aux outils : revue trimestrielle. */
export const combinerOutils: Module = {
  slug: 'combiner-plusieurs-outils',
  code: 'T15',
  title: 'Faire travailler plusieurs outils ensemble',
  minutes: 20,
  updated: '2027-01-01',
  summary: 'Enchaîner messagerie, documents, prise de notes et outils de création dans une même demande, avec une méthode en chaîne et des points de contrôle, à partir de quatre exemples concrets.',
  objectives: [
    'Découper un travail en étapes et attribuer un outil à chacune',
    'Rédiger une demande qui enchaîne plusieurs connecteurs',
    'Placer les points de contrôle au bon endroit de la chaîne',
    'Adapter quatre exemples types à son propre travail',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Léa, chargée de mission dans une chambre de commerce',
      text: 'Chaque mois, Léa prépare le comité des partenaires : elle relit les courriels reçus, ouvre le tableau de suivi, rédige l’ordre du jour, met à jour la page Notion de l’équipe et prépare un visuel d’annonce. Cinq outils, cinq fenêtres, une demi-journée. Avec des connecteurs, son assistant peut passer d’un outil à l’autre. Encore faut-il lui donner la bonne marche à suivre.',
    },
    { t: 'p', text: 'Un connecteur seul fait gagner quelques minutes. Plusieurs connecteurs **enchaînés** changent la façon de travailler : l’assistant va chercher l’information dans un outil, la transforme, puis la dépose dans un autre. La qualité du résultat dépend de la **chaîne** que vous décrivez, pas de la puissance de l’outil.' },
    { t: 'h', text: 'La méthode en chaîne' },
    { t: 'cards', items: [
      { title: '1. Partir du livrable', text: 'Décrivez ce que vous voulez obtenir à la fin : un ordre du jour dans Notion, un brouillon de courriel, trois déclinaisons d’un visuel.' },
      { title: '2. Remonter les étapes', text: 'Listez ce qu’il faut pour y arriver, dans l’ordre : rassembler, trier, rédiger, mettre en forme, déposer.' },
      { title: '3. Un outil par étape', text: 'Attribuez à chaque étape sa source ou sa destination : la messagerie pour rassembler, le Drive pour les chiffres, Notion pour déposer, Adobe Express ou Figma pour le visuel.' },
      { title: '4. Des points de contrôle', text: 'Demandez à l’assistant de s’arrêter et de vous montrer le résultat avant chaque étape qui écrit, publie ou envoie.' },
    ] },
    { t: 'callout', tone: 'tip', title: 'Une étape, une sortie vérifiable', text: 'Chaque étape doit produire quelque chose que vous pouvez contrôler d’un coup d’œil : une liste de courriels retenus, un tableau de chiffres, un brouillon. Si une étape se trompe, vous la corrigez avant que l’erreur ne se propage dans toute la chaîne.' },
    { t: 'h', text: 'Quatre exemples à adapter' },
    { t: 'cards', items: [
      { title: 'Préparer une réunion', text: 'Agenda (trouver la réunion et les participants) → Messagerie (rassembler les échanges récents avec eux) → Drive (lire le dernier tableau de suivi) → Notion (créer la page d’ordre du jour, avec les questions ouvertes). Contrôle : vous relisez l’ordre du jour avant de le partager.' },
      { title: 'Décliner une campagne', text: 'Drive (lire le brief et la charte) → Rédaction (trois accroches dans le ton de la charte) → Adobe Express (décliner le visuel aux formats réseaux sociaux, affiche et bannière) → Figma (placer les versions dans la maquette de l’équipe). Contrôle : validation des textes avant la mise en forme, puis des visuels avant diffusion.' },
      { title: 'Suivre les décisions', text: 'Compte rendu de réunion (transcription ou notes) → Notion (ajouter chaque décision dans la base de suivi, avec responsable et échéance) → Messagerie (préparer un brouillon de relance pour chaque responsable). Contrôle : les brouillons restent des brouillons, c’est vous qui envoyez.' },
      { title: 'Présenter un projet en 3D', text: 'Drive (lire le plan et les dimensions d’un aménagement) → Blender (créer une scène simple aux bonnes dimensions et produire trois vues) → Présentation (insérer les vues avec une légende). Contrôle : vérifier les dimensions avant le rendu, et indiquer qu’il s’agit d’une vue indicative.' },
    ] },
    {
      t: 'sort',
      title: 'Exercice 1 · Remettez la chaîne de Léa dans l’ordre',
      instructions: 'Léa veut obtenir l’ordre du jour du comité dans Notion. Rangez chaque étape à sa place.',
      columns: ['D’abord : rassembler', 'Ensuite : transformer', 'Enfin : déposer, après contrôle'],
      items: [
        { text: 'Chercher dans la messagerie les courriels des partenaires depuis le dernier comité', col: 0, why: 'La matière première : on commence par rassembler.' },
        { text: 'Lire le tableau de suivi des actions dans le Drive', col: 0, why: 'Deuxième source à rassembler avant de rédiger.' },
        { text: 'Classer les sujets en « décision », « information » et « à reporter »', col: 1, why: 'On transforme la matière rassemblée, étape facile à vérifier.' },
        { text: 'Rédiger l’ordre du jour avec une durée par point', col: 1, why: 'La rédaction vient après le tri.' },
        { text: 'Montrer l’ordre du jour à Léa pour validation', col: 2, why: 'Le point de contrôle, avant toute écriture dans l’outil partagé.' },
        { text: 'Créer la page dans Notion et la partager à l’équipe', col: 2, why: 'L’étape qui écrit et diffuse vient en dernier, une fois validée.' },
      ],
    },
    { t: 'h', text: 'La demande qui enchaîne' },
    { t: 'p', text: 'Une demande en chaîne tient en quelques lignes : le **livrable**, les **étapes** numérotées avec leur outil, les **points d’arrêt**, et ce qu’il faut faire en cas de doute. Plus les étapes sont explicites, moins l’assistant improvise.' },
    {
      t: 'prompt',
      title: 'Modèle de demande en chaîne',
      text: 'OBJECTIF\nPréparer l’ordre du jour du comité des partenaires du [date], dans notre base Notion « Comités ».\n\nÉTAPES\n1. Dans ma messagerie, retrouve les courriels des partenaires reçus depuis le [date du dernier comité]. Montre-moi la liste (expéditeur, objet, date) avant de continuer.\n2. Dans le Drive, lis le fichier « Suivi des actions 2027 » et relève les actions en retard.\n3. Classe les sujets en trois groupes : décisions à prendre, informations, sujets à reporter.\n4. Rédige un ordre du jour de 90 minutes au maximum, avec une durée par point.\n5. ARRÊTE-TOI et montre-moi l’ordre du jour.\n6. Seulement après mon accord : crée la page dans la base Notion « Comités ».\n\nRÈGLES\n- Cite le courriel ou la ligne du tableau d’où vient chaque sujet.\n- Si une information manque ou se contredit, signale-le au lieu de choisir.\n- N’envoie aucun message.',
    },
    {
      t: 'rewrite',
      title: 'Exercice 2 · Écrivez votre propre chaîne',
      instructions: 'Choisissez une tâche qui vous fait passer par au moins trois outils. Réécrivez la demande ci-dessous sous forme de chaîne : objectif, étapes avec leur outil, point d’arrêt, règles.',
      start: 'Fais-moi le point sur le projet et prépare ce qu’il faut pour la réunion.',
      criteria: [
        { label: 'Un livrable précis et son emplacement', keywords: ['objectif', 'dans', 'page', 'document', 'brouillon', 'fichier'] },
        { label: 'Des étapes numérotées, chacune avec son outil', keywords: ['1.', '2.', '3.', 'messagerie', 'drive', 'notion', 'agenda'] },
        { label: 'Au moins un point d’arrêt avant d’écrire ou d’envoyer', keywords: ['arrête', 'montre-moi', 'avant de', 'accord', 'valid'] },
        { label: 'Une règle en cas de doute ou d’information manquante', keywords: ['manque', 'doute', 'signale', 'contredit'] },
      ],
      model: 'OBJECTIF\nUne note d’avancement du projet « Centre-ville 2027 » dans le dossier Drive du projet, et un ordre du jour pour la réunion de jeudi.\n\nÉTAPES\n1. Agenda : retrouve la réunion de jeudi et la liste des participants.\n2. Messagerie : rassemble les échanges avec ces participants depuis le 1er décembre. Montre-moi la liste avant de continuer.\n3. Drive : lis le planning du projet et relève les jalons en retard.\n4. Rédige une note d’une page (fait, en cours, bloqué) et un ordre du jour de 60 minutes.\n5. Arrête-toi et montre-moi les deux documents.\n6. Après mon accord seulement : enregistre la note dans le dossier Drive du projet.\n\nRÈGLES\nCite la source de chaque information. Si une date ou un chiffre manque ou se contredit, signale-le. N’envoie rien.',
    },
    { t: 'callout', tone: 'warn', title: 'Plus la chaîne est longue, plus le contrôle compte', text: 'Une petite erreur à l’étape 1 (un courriel oublié, un chiffre mal lu) se retrouve dans tout ce qui suit. Et chaque connecteur en écriture est une porte de plus pour une consigne cachée dans un contenu lu. Gardez des chaînes courtes au début, et des points d’arrêt avant chaque écriture.' },
    {
      t: 'checklist',
      title: 'À faire dans votre outil',
      instructions: 'Testez une première chaîne courte sur une tâche réelle, sans risque.',
      items: [
        'Choisir une tâche qui passe par deux ou trois outils, sans envoi externe',
        'Vérifier que les connecteurs utiles sont autorisés par votre organisation et activés',
        'Écrire la demande en chaîne : objectif, étapes numérotées, point d’arrêt, règles',
        'Contrôler la sortie de chaque étape avant de laisser continuer',
        'Noter ce qui a mal fonctionné et corriger la demande pour la prochaine fois',
      ],
    },
    { t: 'keypoints', items: [
      'Partez du livrable, remontez les étapes, attribuez un outil à chacune.',
      'Chaque étape produit une sortie vérifiable : une liste, un tableau, un brouillon.',
      'Un point d’arrêt avant chaque écriture, publication ou envoi.',
      'Une bonne chaîne se réutilise : gardez-la dans votre bibliothèque de demandes.',
    ] },
  ],
  quiz: [
    { q: 'Par quoi commence une demande en chaîne ?', options: ['Par la liste des outils disponibles', 'Par le livrable attendu à la fin', 'Par la formule de politesse'], answer: 1, explain: 'On part du résultat voulu, puis on remonte les étapes nécessaires pour y arriver.' },
    { q: 'Où placer un point d’arrêt ?', options: ['Avant chaque étape qui écrit, publie ou envoie', 'Uniquement à la fin', 'Nulle part, cela ralentit'], answer: 0, explain: 'Le contrôle avant d’écrire évite qu’une erreur se propage ou sorte de l’organisation.' },
    { q: 'Pourquoi demander à l’assistant de citer ses sources à chaque étape ?', options: ['Pour allonger la réponse', 'Pour pouvoir vérifier d’où vient chaque information', 'Parce que c’est obligatoire légalement'], answer: 1, explain: 'Avec les sources, vous contrôlez en quelques secondes une information avant qu’elle ne passe à l’étape suivante.' },
  ],
};
