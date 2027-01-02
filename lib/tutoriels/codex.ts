import type { Tutoriel } from './types';

export const codex: Tutoriel = {
  slug: 'codex', outil: 'Codex', editeur: 'OpenAI', famille: 'agents',
  titre: 'Faire construire un calculateur de devis par Codex',
  seoTitle: 'Tutoriel Codex : créer un petit outil',
  seoDescription: 'Installer Codex, régler ses autorisations et lui faire créer un calculateur de devis dans une page web, avec des cas de test pour vérifier les calculs.',
  resume: 'À la fin, vous ouvrez dans votre navigateur un petit outil fait pour vous, testé sur trois cas dont vous connaissez la réponse.',
  minutes: 40,
  acces: 'Compte ChatGPT',
  besoin: ['Un compte ChatGPT. Codex est compris dans les abonnements ; l’offre gratuite donne un accès d’essai limité.', 'Un ordinateur sous macOS, Windows ou Linux', 'Aucune connaissance en programmation'],
  etapes: [
    { titre: 'Installer et se connecter', blocks: [
      { t: 'code', title: 'macOS ou Linux', text: 'curl -fsSL https://chatgpt.com/codex/install.sh | sh' },
      { t: 'code', title: 'Windows, dans PowerShell', text: 'powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"' },
      { t: 'p', text: 'Ouvrez un nouveau terminal, puis créez un dossier vide réservé à l’essai et lancez Codex dedans. Choisissez **Sign in with ChatGPT**.' },
      { t: 'code', title: 'Créer le dossier et démarrer', text: 'mkdir calculateur-devis\ncd calculateur-devis\ncodex' },
    ] },
    { titre: 'Fixer les limites', blocks: [
      { t: 'p', text: 'Codex travaille dans un **bac à sable** : une zone dont il ne sort pas sans accord. Tapez **/permissions** pour voir le réglage actif et le changer.' },
      { t: 'table', title: 'Les trois niveaux', head: ['Niveau', 'Ce que Codex peut faire', 'Quand'], rows: [
        ['Lecture seule (*read-only*)', 'Lire. Toute modification demande votre accord.', 'Découvrir un dossier existant'],
        ['Écriture dans le dossier (*workspace-write*)', 'Modifier les fichiers du dossier. Demande pour en sortir.', 'Ce tutoriel'],
        ['Accès complet (*danger-full-access*)', 'Tout, sur tout l’ordinateur, sans limite.', 'Jamais sur votre poste de travail'],
      ] },
      { t: 'code', title: 'Ou directement au lancement', text: 'codex --sandbox workspace-write --ask-for-approval on-request' },
    ] },
    { titre: 'Écrire le besoin, pas la technique', blocks: [
      { t: 'p', text: 'Décrivez qui utilise l’outil, ce qu’il calcule et comment vous saurez qu’il est juste. Le choix technique vient en une ligne : un seul fichier, qui s’ouvre d’un double-clic.' },
      { t: 'prompt', title: 'À coller dans Codex', text: 'Crée un calculateur de devis pour une artisane, dans un seul fichier devis.html qui s’ouvre d’un double-clic, sans connexion ni bibliothèque externe. Interface en français.\n\nElle saisit des lignes : désignation, quantité, prix unitaire HT. Elle peut ajouter et retirer une ligne.\nElle choisit une remise en % et un taux de TVA (20, 10 ou 5,5 %).\nL’outil affiche : total HT, remise, HT après remise, TVA, total TTC, avec deux décimales et la virgule.\n\nRègles de calcul :\n- la remise s’applique sur le total HT, avant la TVA ;\n- les montants s’arrondissent au centime à l’affichage de chaque total ;\n- une quantité ou un prix négatif est refusé, avec un message clair.\n\nCas à vérifier toi-même avant de me répondre :\n3 × 45 et 2 × 120, remise 10 %, TVA 20 % : total TTC = 405,00.\n\nAvant d’écrire, présente ton plan en cinq lignes et pose tes questions.' },
    ] },
    { titre: 'Tester comme si vous ne lui faisiez pas confiance', blocks: [
      { t: 'p', text: 'Ouvrez **devis.html** dans votre navigateur et saisissez ces trois cas. Codex connaît le premier, pas les deux autres.' },
      { t: 'table', title: 'Trois cas, calculés à la main', head: ['Lignes', 'Remise', 'TVA', 'HT après remise', 'TVA due', 'Total TTC'], rows: [
        ['3 × 45 et 2 × 120', '10 %', '20 %', '337,50', '67,50', '405,00'],
        ['1 × 80', '0 %', '5,5 %', '80,00', '4,40', '84,40'],
        ['4 × 12,50 et 1 × 30', '5 %', '10 %', '76,00', '7,60', '83,60'],
      ] },
      { t: 'checklist', title: 'Et les cas bizarres', instructions: 'Ce sont eux qui font échouer la plupart des premiers outils.', items: ['Une quantité de -2 est refusée avec un message compréhensible', 'Un prix écrit « 12,50 » avec une virgule est accepté', 'Une ligne vide ne casse pas le total', 'La page reste lisible sur un téléphone'] },
    ] },
    { titre: 'Corriger avec des faits', blocks: [
      { t: 'compare', bad: { label: 'Peu utile', text: '« Ça ne marche pas, corrige. »' }, good: { label: 'Efficace', text: '« Avec 1 × 80, remise 0 %, TVA 5,5 %, j’attends 84,40 et je vois 84,00. Trouve la cause, corrige, puis revérifie les trois cas. »' } },
      { t: 'p', text: 'Donnez toujours ce que vous avez saisi, ce que vous attendiez et ce que vous voyez. Après chaque correction, refaites les trois cas : réparer un calcul en casse parfois un autre.' },
    ] },
    { titre: 'Garder l’outil modifiable', blocks: [
      { t: 'p', text: 'Tapez **/init** : Codex crée un fichier **AGENTS.md**, lu au début de chaque session. Ajoutez-y vos règles de calcul et les trois cas de test.' },
      { t: 'prompt', title: 'À demander ensuite', text: 'Ajoute dans AGENTS.md les règles de calcul, les trois cas de test avec leurs résultats, et cette consigne : après toute modification, vérifier les trois cas et me montrer les résultats.' },
      { t: 'p', text: 'Pour reprendre plus tard, retournez dans le dossier et lancez **codex resume**. Avant une modification importante, dupliquez devis.html : c’est la sauvegarde la plus simple.' },
    ] },
  ],
  donnees: [
    'Codex envoie à OpenAI les fichiers qu’il lit et vos demandes. Restez dans le dossier créé pour l’essai.',
    'Avec un compte individuel, le réglage d’entraînement de ChatGPT (Paramètres, Gestion des données) est à vérifier avant d’y mettre un vrai document.',
    'L’outil en ligne de commande est un logiciel libre, sous licence Apache 2.0. Le service et les modèles ne le sont pas.',
  ],
  blocages: [
    { q: 'Codex demande sans cesse mon accord.', a: 'Vous êtes sans doute en lecture seule. Tapez /permissions et choisissez l’écriture dans le dossier.' },
    { q: 'Sous Linux, un message parle de bubblewrap.', a: 'C’est l’outil qui crée le bac à sable. Installez-le avec sudo apt install bubblewrap, puis relancez Codex.' },
    { q: 'Puis-je utiliser ce calculateur pour de vrais devis ?', a: 'Pour préparer un chiffrage, oui, après vos propres tests. Un devis remis à un client comporte des mentions obligatoires que cet outil ne gère pas.' },
  ],
  suite: ['developper-avec-l-ia', 'comprendre-les-agents-ia'],
  sources: [
    { label: 'OpenAI, Codex en ligne de commande', url: 'https://learn.chatgpt.com/docs/codex/cli' },
    { label: 'OpenAI, bac à sable et autorisations', url: 'https://learn.chatgpt.com/docs/sandboxing.md' },
    { label: 'Codex, code source et licence', url: 'https://github.com/openai/codex' },
  ],
  controle: 'Codex 0.180.0 installé, options de commande contrôlées. Les résultats des trois cas ont été calculés à la main.',
  updated: '2027-01-02',
};
