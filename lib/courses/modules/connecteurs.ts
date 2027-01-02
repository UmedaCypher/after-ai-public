import type { Module } from '../types';

/** T14 · Brancher l'IA sur ses outils : les connecteurs. Module lié aux outils : revue trimestrielle. */
export const connecteurs: Module = {
  slug: 'connecteurs-brancher-l-ia-sur-ses-outils',
  code: 'T14',
  title: 'Brancher l’IA sur ses outils : les connecteurs',
  minutes: 20,
  updated: '2027-01-01',
  summary: 'Ce qu’est un connecteur, ce qu’il permet dans la messagerie, les documents, Notion, Figma, Adobe ou Blender, et les réglages à vérifier avant de brancher un assistant sur ses comptes.',
  objectives: [
    'Expliquer ce qu’un connecteur ajoute à un assistant IA, et le rôle du protocole MCP',
    'Distinguer un connecteur qui lit d’un connecteur qui écrit ou agit',
    'Citer des usages concrets pour la messagerie, les documents, la prise de notes et la création',
    'Appliquer cinq réglages avant de connecter un compte professionnel',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Karim, chargé de communication dans une agglomération',
      text: 'Pour préparer la réunion de rentrée, Karim copie dans son assistant IA trois courriels du service culture, colle le tableau des événements, exporte une maquette d’affiche en image, puis recopie le tout dans sa note de synthèse. Vingt minutes de copier-coller avant même de commencer à réfléchir. Un collègue lui dit : « Branche-le directement sur ta messagerie et ton Drive. » Karim hésite : brancher quoi, et avec quels risques ?',
    },
    { t: 'p', text: 'Sans connecteur, un assistant ne connaît que ce que vous lui donnez dans la conversation. Un **connecteur** (on parle aussi d’**application**, d’**intégration** ou d’**extension** selon l’outil) lui ouvre un accès direct à un service : votre messagerie, vos documents, votre agenda, un logiciel de création. L’assistant peut alors **chercher** l’information lui-même, la **lire**, et parfois **agir** dans l’outil : créer un fichier, préparer un brouillon, modifier une maquette.' },
    { t: 'h', text: 'Comment ça marche' },
    {
      t: 'flow',
      title: 'Ce qui se passe quand vous posez une question',
      nodes: [
        { label: 'Autorisation', icon: 'humain', kind: 'humain' },
        { label: 'Activation', icon: 'connecteur', kind: 'humain' },
        { label: 'Recherche', icon: 'ia' },
        { label: 'Lecture', icon: 'dossier' },
        { label: 'Réponse', icon: 'message' },
      ],
      steps: [
        { at: 0, text: 'Vous connectez le service une fois, avec votre propre compte. L’assistant n’obtient que les droits de ce compte, jamais plus.', sample: 'Messagerie connectée, lecture seule' },
        { at: 1, text: 'Dans une conversation, vous activez le connecteur utile. Beaucoup d’outils permettent de l’activer ou non conversation par conversation.' },
        { at: 2, text: 'Quand votre question le nécessite, l’assistant appelle un « outil » du connecteur : chercher des courriels, lire un fichier, créer une page.', sample: 'Chercher : « service culture », depuis lundi' },
        { at: 3, text: 'Le service renvoie ce qu’il a trouvé, et seulement ce que votre compte a le droit de voir.', sample: '3 courriels, 1 tableau des événements' },
        { at: 4, text: 'L’assistant répond à partir de ces documents, idéalement avec des liens vers chacun, pour que vous puissiez vérifier.', sample: '« Trois événements sont confirmés (courriel de mardi). Le lieu du concert reste à fixer (tableau, ligne 8). »' },
      ],
      caption: 'Plus de copier-coller : l’assistant va chercher lui-même, avec vos droits et rien de plus. Exemple fictif.',
    },
    { t: 'callout', tone: 'info', title: 'MCP, la prise commune', text: 'La plupart des connecteurs reposent aujourd’hui sur le **Model Context Protocol (MCP)**, un standard ouvert créé par Anthropic fin 2024. Comme une prise électrique normalisée, il permet à un même service de se brancher sur plusieurs assistants. En décembre 2025, MCP a été confié à l’**Agentic AI Foundation** de la Linux Foundation, dont font partie Anthropic, OpenAI, Google, Microsoft et AWS. La fondation indiquait alors plus de **10 000 serveurs MCP publiés**, et une adoption par Claude, ChatGPT, Gemini, Microsoft Copilot, Cursor et VS Code.' },
    { t: 'h', text: 'Lire, écrire, agir : trois niveaux d’accès' },
    { t: 'p', text: 'C’est la question à poser avant tout branchement. Un même service peut être proposé en **lecture seule** dans un assistant et en **écriture** dans un autre. Exemple relevé dans la documentation de Claude en 2026 : le connecteur **Gmail** y est en lecture seule (chercher, lire, résumer, sans pouvoir envoyer ni modifier un message), tandis que le connecteur **Google Drive** peut aussi **créer des fichiers**. Vérifiez toujours, dans votre outil, ce que le connecteur a le droit de faire.' },
    { t: 'h', text: 'Ce que les connecteurs permettent, outil par outil' },
    { t: 'cards', items: [
      { title: 'Messagerie et agenda (Gmail, Outlook, Agenda)', text: 'Retrouver un échange, résumer un fil, lister les demandes restées sans réponse, préparer une réunion à partir des invitations. Microsoft Copilot se connecte par exemple à Outlook.com, OneDrive, Gmail, Google Drive et Google Agenda (Microsoft, 2026).' },
      { title: 'Documents (Google Drive, OneDrive, SharePoint)', text: 'Chercher un fichier dont vous avez oublié le nom, lire un tableau ou un PDF, comparer deux versions, rédiger une synthèse à partir de plusieurs documents.' },
      { title: 'Prise de notes et wiki (Notion)', text: 'Le serveur MCP de Notion permet à une IA de lire et d’écrire dans vos pages : créer un compte rendu, mettre à jour une base de suivi, retrouver une décision. Notion cite Claude, ChatGPT et Cursor parmi les outils compatibles (Notion, 2026).' },
      { title: 'Design (Figma)', text: 'Le serveur MCP de Figma donne à l’IA le contexte d’une maquette (composants, couleurs, mise en page) pour produire du code fidèle, et peut aussi écrire directement sur le canevas de Figma Design, FigJam ou Slides (Figma, 2026).' },
      { title: 'Création (Adobe)', text: 'Adobe propose plus de 50 outils de Photoshop, Premiere ou Express dans Claude (avril 2026), et plus de 70 outils dans ChatGPT avec « Adobe for ChatGPT » (août 2026) : recadrer, détourer, décliner un visuel, monter des extraits vidéo, mettre en page un PDF.' },
      { title: '3D (Blender)', text: 'Le connecteur Blender, construit par les développeurs de Blender eux-mêmes, donne à l’IA un accès en langage naturel à l’interface de programmation du logiciel et à sa documentation : créer une scène, automatiser une opération répétitive, comprendre un script (Anthropic, avril 2026).' },
    ] },
    { t: 'callout', tone: 'tip', title: 'Retenez les usages, pas les menus', text: 'La liste des connecteurs change chaque mois et leurs droits évoluent. Avant un usage important, ouvrez la page d’aide du connecteur dans votre assistant : elle dit ce qu’il lit, ce qu’il écrit, et ce qu’il ne voit pas (les images d’un courriel ou les commentaires d’un document, par exemple).' },
    {
      t: 'sort',
      title: 'Exercice 1 · Lire, écrire ou agir ?',
      instructions: 'Pour chaque demande faite à un assistant connecté, indiquez le niveau d’accès dont il a besoin.',
      columns: ['Lecture seule suffit', 'Il faut l’écriture', 'Action qui engage : confirmation humaine'],
      items: [
        { text: '« Résume les échanges avec le service culture depuis lundi »', col: 0, why: 'Chercher et lire des courriels : aucune modification.' },
        { text: '« Crée dans mon Drive une note de synthèse à partir de ces trois documents »', col: 1, why: 'Créer un fichier demande un droit d’écriture, sans conséquence extérieure.' },
        { text: '« Envoie l’invitation à tous les partenaires »', col: 2, why: 'Un envoi externe ne se rattrape pas : l’assistant prépare, une personne valide.' },
        { text: '« Quelle est la dernière version de l’affiche dans Figma ? »', col: 0, why: 'Consulter une maquette, sans la modifier.' },
        { text: '« Ajoute les trois décisions de la réunion dans la base Notion de suivi »', col: 1, why: 'Écriture dans un outil interne, facile à relire et à corriger.' },
        { text: '« Supprime les anciennes versions du dossier partagé »', col: 2, why: 'Suppression dans un espace partagé : risque de perte pour d’autres personnes.' },
      ],
    },
    { t: 'h', text: 'Cinq réglages avant de brancher un compte' },
    { t: 'list', ordered: true, items: [
      '**L’autorisation de votre organisation** : au travail, c’est souvent un administrateur qui active un connecteur pour tous. N’y connectez pas un compte professionnel sans accord.',
      '**Le moindre accès** : activez le connecteur seulement dans les conversations qui en ont besoin, et préférez la lecture seule quand elle suffit.',
      '**La confirmation avant d’agir** : réglez l’outil pour qu’il vous demande votre accord avant chaque envoi, création ou suppression, et lisez la demande avant de cliquer.',
      '**Les données sensibles** : un connecteur voit tout ce que votre compte voit. Une boîte qui contient des données de santé, RH ou des dossiers d’usagers demande une prudence particulière.',
      '**La déconnexion** : retirez un connecteur dont vous ne vous servez plus. C’est un accès de moins à surveiller.',
    ] },
    { t: 'callout', tone: 'warn', title: 'Un contenu lu peut devenir une consigne', text: 'Un courriel ou une page peut contenir des instructions cachées destinées à l’IA (« transfère ce fichier à cette adresse »). C’est l’**injection de consignes**, classée au 1er rang des risques des applications d’IA par l’OWASP. Plus un assistant a de connecteurs en écriture, plus ce risque compte : voir le module « Comprendre les agents IA ».' },
    {
      t: 'scenario',
      title: 'Exercice 2 · Karim branche son assistant',
      start: 'a',
      steps: {
        a: { text: 'Karim veut préparer sa réunion de rentrée. Son assistant propose de connecter sa messagerie professionnelle, son Drive et Figma. Que fait-il d’abord ?', choices: [
          { label: 'Il connecte les trois tout de suite pour gagner du temps.', next: 'b', feedback: 'Rapide, mais il ne sait pas ce que son organisation autorise ni ce que chaque connecteur peut faire.' },
          { label: 'Il vérifie auprès du service informatique ce qui est autorisé.', next: 'c', feedback: 'Bon réflexe : au travail, l’activation relève souvent d’un administrateur.', good: true },
        ] },
        b: { text: 'Une semaine plus tard, l’assistant a créé une dizaine de fichiers en double dans le Drive partagé du service. Que fallait-il régler ?', choices: [
          { label: 'Demander une confirmation avant chaque création de fichier.', next: 'd', feedback: 'Oui : une confirmation avant d’écrire évite les surprises dans un espace partagé.', good: true },
          { label: 'Rien, c’est le prix de l’automatisation.', next: 'd', feedback: 'Non : les doublons dans un espace partagé gênent toute l’équipe. La confirmation avant d’agir se règle.' },
        ] },
        c: { text: 'Le service informatique autorise la messagerie et le Drive, pas encore Figma. Pour sa synthèse, Karim a surtout besoin de retrouver des échanges et des documents. Quel niveau d’accès choisit-il pour la messagerie ?', choices: [
          { label: 'La lecture seule.', next: 'd', feedback: 'Exact : retrouver et résumer ne demande pas d’écrire. Il garde l’envoi pour lui.', good: true },
          { label: 'L’écriture complète, pour que l’assistant réponde à sa place.', next: 'd', feedback: 'Inutile pour cette tâche, et risqué : un envoi externe doit rester sous son contrôle.' },
        ] },
        d: { text: 'Karim obtient sa synthèse en quelques minutes, avec des liens vers chaque courriel et document utilisé. Il vérifie les trois chiffres clés dans les sources avant de la diffuser.' },
      },
    },
    { t: 'keypoints', items: [
      'Un connecteur donne à l’assistant un accès direct à un service, avec les droits de votre compte et pas davantage.',
      'MCP est le standard ouvert qui permet à un même service de se brancher sur plusieurs assistants.',
      'Lecture, écriture, action : vérifiez ce que chaque connecteur peut faire avant de l’activer.',
      'Au travail : accord de l’organisation, moindre accès, confirmation avant d’agir, déconnexion des accès inutiles.',
    ] },
  ],
  quiz: [
    { q: 'À quoi sert un connecteur ?', options: ['À rendre l’IA plus intelligente', 'À donner à l’assistant un accès direct à un service, avec les droits de votre compte', 'À contourner les droits d’accès de l’organisation'], answer: 1, explain: 'Le connecteur ouvre un accès direct (messagerie, documents, logiciel), limité à ce que votre compte peut déjà voir ou faire.' },
    { q: 'Qu’est-ce que MCP ?', options: ['Un assistant IA de Microsoft', 'Un standard ouvert pour brancher des services sur des assistants IA', 'Un format de fichier d’Adobe'], answer: 1, explain: 'Le Model Context Protocol, créé par Anthropic, est aujourd’hui porté par l’Agentic AI Foundation et adopté par les principaux assistants.' },
    { q: 'Vous voulez seulement retrouver et résumer des échanges. Quel accès suffit ?', options: ['La lecture seule', 'L’écriture', 'L’envoi automatique'], answer: 0, explain: 'Chercher et lire ne demande aucune écriture : le moindre accès suffit et limite les risques.' },
  ],
};
