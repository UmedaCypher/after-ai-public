import type { Module } from '../types';
import { controlerVisuelsPy, planchePy } from './expert-code/visuels';

/** E9 · La production de visuels : contrôle et livraison. Scripts exécutés le 2 janvier 2027. */
export const expertVisuelsControle: Module = {
  slug: 'expert-visuels-controle',
  code: 'E9',
  title: 'Contrôler, valider et livrer un lot de visuels',
  minutes: 30,
  updated: '2027-01-02',
  summary: 'Un script qui relit chaque page exportée, une planche pour tout valider d’un regard, puis la livraison dans Drive et la mise à jour de Jira.',
  objectives: [
    'Comparer automatiquement chaque visuel à la ligne qui l’a produit',
    'Séparer ce qu’un script garantit et ce que l’œil doit juger',
    'Organiser une validation en un seul passage',
    'Livrer et tracer sans qu’un agent puisse publier un lot non validé',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Yanis et Claire, qui valide pour le marketing',
      text: 'Le lot est exporté : quatre fichiers aujourd’hui, trente la semaine prochaine. D’habitude, Claire les ouvre un par un, répond « ok » aux premiers, puis se lasse. C’est ainsi que l’ancien prix est passé. Yanis veut qu’elle consacre ses dix minutes à regarder les images, pas à chasser une virgule.',
    },
    { t: 'h', text: 'Le contrôle machine' },
    { t: 'code', title: 'controler.py', text: controlerVisuelsPy },
    { t: 'p', text: 'Le principe tient en une phrase : **la page n du PDF doit contenir ce que dit la ligne n du tableau**. Le script extrait le texte de la page, retire espaces et retours à la ligne, puis cherche l’accroche, le prix et la mention. Il vérifie aussi le nombre de pages et leurs dimensions. Si tout est conforme, il découpe le PDF, nomme chaque fichier et produit les JPG au pixel près. Sinon, il ne livre rien.' },
    { t: 'p', text: 'Il faut pypdf et l’outil pdftoppm : pip install pypdf, puis Poppler, disponible avec brew install poppler sur macOS. Vérifiez que pdftoppm répond dans votre terminal.' },
    {
      t: 'table',
      title: 'Ce que le script voit, et ce qu’il ne voit pas',
      head: ['Défaut', 'Détecté ?', 'Par quoi'],
      rows: [
        ['Accroche tronquée de cinq lettres', 'Oui', 'Accroche introuvable sur la page'],
        ['Prix de 419 € au lieu de 149 €', 'Oui', 'Prix introuvable sur la page'],
        ['Export manquant ou page en trop', 'Oui', 'Comparaison du nombre de pages'],
        ['Gabarit au mauvais format', 'Oui', 'Dimensions de la page'],
        ['Mauvaise photo, mais au bon nom', 'Non', 'Seul l’œil peut le voir'],
        ['Texte blanc sur une zone claire', 'Non', 'Le texte existe, il est illisible'],
        ['Profil de couleur inadapté à l’impression', 'Non', 'Contrôle en amont dans InDesign, puis chez l’imprimeur'],
      ],
      note: 'Les quatre premiers défauts ont été rejoués le 2 janvier 2027 sur des exports simulés. Les trois derniers échappent au script par construction.',
    },
    { t: 'callout', tone: 'warn', title: 'Un texte peut être présent et invisible', text: 'L’extraction lit le contenu du fichier, pas l’image. Un prix caché sous la photo, hors de la page ou de la même couleur que le fond peut être trouvé par le script. C’est pourquoi la planche n’est pas facultative.' },
    { t: 'h', text: 'Le contrôle par l’œil' },
    { t: 'code', title: 'planche.py', text: planchePy },
    {
      t: 'image',
      src: '/academie/expert/planche-validation.webp', width: 1800, height: 675, minWidth: 640,
      alt: 'Planche de validation : deux affiches A4 et deux carrés côte à côte, avec sous chacun le nom du fichier, l’accroche et le prix attendu.',
      caption: 'La planche produite pendant nos essais. Les formes claires remplacent les photos de machines. Sous chaque visuel, ce que le tableau demandait : l’écart saute aux yeux.',
    },
    { t: 'p', text: 'La planche est une page HTML autonome. Elle s’ouvre dans un navigateur et s’envoie en pièce jointe. Tous les visuels sont visibles ensemble : un cadrage différent, un fond trop clair ou une photo inversée se remarque par comparaison, ce qu’un examen fichier par fichier ne permet pas.' },
    {
      t: 'sort',
      title: 'Exercice 1 · La machine ou l’œil ?',
      instructions: 'Claire a dix minutes. Que lui laisse-t-on ?',
      columns: ['Le script', 'Claire'],
      items: [
        { text: 'Le prix correspond au ticket validé', col: 0, why: 'Comparaison exacte avec le tableau, lui-même relu face au ticket.' },
        { text: 'La photo montre la bonne machine', col: 1, why: 'Le script connaît le nom du fichier, pas ce qu’il représente.' },
        { text: 'Les fichiers portent le bon nom', col: 0, why: 'Le nom est fabriqué à partir de la ligne.' },
        { text: 'L’accroche se lit bien sur la photo', col: 1, why: 'Question de contraste et de composition.' },
        { text: 'Le carré fait exactement 1 080 pixels', col: 0, why: 'Une mesure.' },
        { text: 'La promesse est tenable, et la série cohérente avec la marque', col: 1, why: 'Un jugement, qui engage l’entreprise.' },
      ],
    },
    { t: 'h', text: 'Livrer dans Drive et prévenir Jira' },
    { t: 'p', text: 'Après l’accord de Claire, et seulement après, les fichiers partent. Le plus simple reste de copier le dossier livraison dans le Drive synchronisé, puis de confier à Claude la partie rédigée. Autorisez cette fois l’écriture de commentaires dans Jira, pas davantage.' },
    {
      t: 'prompt',
      title: 'Clore le ticket',
      text: 'Claire a validé le lot CREA-41 dans le commentaire du ticket daté d’aujourd’hui.\n\n1. Lis ce commentaire et confirme-moi qu’il contient bien un accord explicite de sa part. Sinon, arrête-toi.\n2. Dans Drive, ouvre le dossier CREA-41/livraison et liste les fichiers. Il doit y en avoir quatre : nacelle et pelle, en A4 (PDF) et en carré (JPG). S’il en manque un, arrête-toi.\n3. Prépare un commentaire Jira : la liste des fichiers, le lien du dossier, la date de validation et le nom de la personne qui a validé.\n4. Montre-moi le commentaire. Ne le publie qu’après mon accord.\n\nNe change pas l’état du ticket, ne modifie aucun fichier et n’ouvre aucun partage public.',
    },
    { t: 'callout', tone: 'info', title: 'Pourquoi ne pas tout laisser à l’agent ?', text: 'Le connecteur Atlassian sait faire passer un ticket à « Terminé », et le connecteur Drive sait créer des fichiers. Mais le même agent ne devrait pas produire, contrôler et déclarer le travail fini. Ici, le script contrôle, Claire valide, Claude rédige et vous publiez. Chaque rôle peut dire non au précédent.' },
    {
      t: 'scenario',
      title: 'Exercice 2 · Vendredi, 17 h',
      start: 'debut',
      steps: {
        debut: {
          text: 'Le script refuse le lot : « CREA-41_pelle_carre : accroche introuvable ou tronqué ». Le marketing attend. Que faites-vous ?',
          choices: [
            { label: 'Livrer les trois autres fichiers à la main', next: 'partiel', feedback: 'Le script ne livre rien, justement pour éviter un lot incomplet dont personne ne se souvient.' },
            { label: 'Ouvrir la page en cause dans le PDF', next: 'cause', feedback: 'Oui. Le message donne le visuel et le champ.', good: true },
          ],
        },
        partiel: { text: 'Lundi, trois visuels sont en ligne et le quatrième manque sur la campagne. Recommencez.' },
        cause: {
          text: 'À l’écran, l’accroche est parfaite. Le texte a été vectorisé à l’export, le script ne peut pas le lire. Ensuite ?',
          choices: [
            { label: 'Refaire l’export avec du texte, puis relancer le contrôle', next: 'valide', feedback: 'Oui. Deux minutes, et le contrôle garde son sens.', good: true },
            { label: 'Passer outre pour cette fois', next: 'outre', feedback: 'Les autres visuels du même export n’ont pas été contrôlés non plus.' },
          ],
        },
        outre: { text: 'Le prix du carré était celui du mois dernier. C’est l’erreur que la chaîne devait empêcher. Recommencez.' },
        valide: {
          text: 'Le lot passe. Claire est partie. Son collègue dit « vas-y, elle est d’accord en général ».',
          choices: [
            { label: 'Publier', next: 'sansaccord', feedback: 'Un accord général ne vaut pas validation de ce lot.' },
            { label: 'Envoyer la planche à Claire et attendre son oui', next: 'fin', feedback: 'Oui. La planche se lit sur un téléphone en une minute.', good: true },
          ],
        },
        sansaccord: { text: 'La pelle n’est plus en promotion, Claire le savait. Recommencez.' },
        fin: { text: 'Claire répond à 17 h 20 depuis le train. Le lot part, avec son nom et la date dans le ticket.' },
      },
    },
    {
      t: 'checklist',
      title: 'Exercice 3 · Le lot d’essai',
      instructions: 'À faire une fois avec vos gabarits, avant une vraie campagne.',
      items: [
        'Passer quatre lignes de bout en bout, du ticket au dossier Drive.',
        'Changer un prix dans InDesign sans toucher au tableau : le contrôle doit refuser.',
        'Vectoriser un texte : le contrôle doit refuser.',
        'Mettre une mauvaise photo sous le bon nom : la planche doit vous la montrer.',
        'Faire valider la planche par une collègue qui ne connaît pas la campagne.',
        'Chronométrer le tout et comparer au temps d’avant.',
      ],
    },
    { t: 'keypoints', items: [
      'La page n du PDF contient ce que dit la ligne n du tableau.',
      'Au moindre écart, rien n’est livré.',
      'Le script vérifie l’exactitude, une personne juge l’image.',
      'Une planche montre ce qu’un examen fichier par fichier laisse passer.',
      'Produire, contrôler, valider, publier : des rôles séparés.',
    ] },
  ],
  quiz: [
    { q: 'Le script trouve le bon prix dans la page. Est-il forcément visible ?', options: ['Oui', 'Non, il peut être caché ou de la couleur du fond', 'Seulement en A4'], answer: 1, explain: 'Le script lit le contenu du fichier, pas le rendu. La planche complète ce contrôle.' },
    { q: 'Un visuel sur trente est refusé. Que livre le script ?', options: ['Les vingt-neuf autres', 'Rien', 'Les trente, avec un avertissement'], answer: 1, explain: 'Un lot est complet ou ne part pas.' },
    { q: 'Quelle autorisation donner à Claude pour clore le ticket ?', options: ['Toutes, pour gagner du temps', 'Lire, et écrire un commentaire après votre accord', 'Aucune'], answer: 1, explain: 'Le changement d’état et le partage restent des gestes humains.' },
    { q: 'Pourquoi montrer tous les visuels sur une même planche ?', options: ['Pour réduire le poids des fichiers', 'Pour que les écarts ressortent par comparaison', 'Pour se passer du script'], answer: 1, explain: 'L’œil repère une différence dans une série bien mieux que sur une image isolée.' },
  ],
};
