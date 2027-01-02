import type { Tutoriel } from './types';

export const deepseek: Tutoriel = {
  slug: 'deepseek', outil: 'DeepSeek Harness', editeur: 'DeepSeek', famille: 'agents',
  titre: 'Essayer DeepSeek Harness en gardant la main sur vos données',
  seoTitle: 'Tutoriel DeepSeek Harness en français',
  seoDescription: 'Installer DeepSeek Harness (dsh), couper l’envoi des journaux, passer en lecture seule et tester l’agent sur un dossier fictif, pas à pas.',
  resume: 'À la fin, l’agent de DeepSeek tourne dans votre navigateur, en lecture seule, avec le partage de données coupé.',
  minutes: 40,
  acces: 'Node.js et une clé API',
  besoin: [
    'Node.js, en version 24.22.3 ou plus récente dans la série 24, ou 26.13.1 et suivantes',
    'Une clé API : celle de DeepSeek, payée à l’usage, ou celle d’un autre fournisseur accepté par l’outil (Mistral, OpenAI, OpenRouter…)',
    'Un dossier de test. Jamais vos documents de travail pour un premier essai.',
  ],
  etapes: [
    { titre: 'Savoir ce que l’on installe', blocks: [
      { t: 'p', text: 'DeepSeek est à la fois un assistant en ligne, une famille de modèles et, depuis peu, un outil : **DeepSeek Harness**, ou *dsh*. Un *harness* est le programme qui entoure un modèle pour le faire agir : lire des fichiers, lancer des commandes, enchaîner des étapes. L’outil est libre (licence MIT) et accepte d’autres modèles que ceux de DeepSeek.' },
      { t: 'callout', tone: 'warn', title: 'Version préliminaire', text: 'DeepSeek prévient que l’outil n’a pas fait l’objet d’un audit de sécurité et que ses autorisations ne garantissent pas une isolation complète. Essayez-le sur un dossier fictif, pas sur un poste qui contient des données sensibles.' },
    ] },
    { titre: 'Le lancer', blocks: [
      { t: 'p', text: 'Installez Node.js depuis **nodejs.org** si besoin, ouvrez un terminal, puis :' },
      { t: 'code', title: 'Vérifier Node.js, puis démarrer', text: 'node --version\nnpx @deepseek-ai/dsh web' },
      { t: 'p', text: 'Votre navigateur s’ouvre sur une adresse locale, en 127.0.0.1:3080. L’interface s’affiche en français si votre navigateur est en français. Gardez la fenêtre du terminal ouverte : la fermer arrête l’outil. Une application de bureau existe aussi pour Mac, Windows et Linux.' },
    ] },
    { titre: 'Couper l’envoi des journaux', blocks: [
      { t: 'p', text: 'À faire **avant** d’entrer une clé. Ouvrez le menu du compte en bas à gauche, puis **Paramètres**, **Général**, et descendez jusqu’à **Gestion des données**.' },
      { t: 'capture', src: '/tutoriels/deepseek-donnees.webp', width: 1176, height: 1144, alt: 'Paramètres de DeepSeek Harness, rubrique Gestion des données, avec l’interrupteur du journal de session désactivé', caption: 'L’interrupteur doit être gris. Il est activé à l’installation (version 0.4.0-rc.2).' },
      { t: 'p', text: 'La traduction française prête à confusion : « Téléchargez le journal de session » veut dire **envoyer** le journal à DeepSeek pour améliorer ses modèles. Désactivez-le.' },
      { t: 'p', text: 'Dans la même page, réglez **Autorisation par défaut des sessions** sur **Lecture seule**. Le réglage d’origine permet à l’agent d’écrire dans le dossier.' },
    ] },
    { titre: 'Choisir le modèle', blocks: [
      { t: 'p', text: 'Ouvrez **Paramètres**, puis **Modèles**. Ce choix décide où partent vos données, bien plus que l’outil lui-même.' },
      { t: 'table', title: 'Trois façons de brancher un modèle', head: ['Choix', 'Où vont vos demandes', 'Pour quel usage'], rows: [
        ['DeepSeek API', 'Chez DeepSeek, qui déclare stocker les données personnelles en Chine', 'Textes publics ou fictifs uniquement'],
        ['Fournisseur de modèles tiers', 'Chez le fournisseur choisi, selon ses conditions', 'Ce que votre organisation autorise déjà'],
        ['Modèle personnalisé API', 'À l’adresse que vous indiquez, y compris votre propre ordinateur', 'Un modèle local, par exemple avec Ollama'],
      ] },
      { t: 'p', text: 'Collez la clé, puis **Appliquer**. Avec DeepSeek, le modèle **deepseek-flash** suffit pour ce tutoriel : il coûtait début janvier 2027 entre 0,15 et 0,30 $ par million de *tokens* lus, selon l’heure.' },
    ] },
    { titre: 'Poser une question au dossier', blocks: [
      { t: 'fichier', href: '/tutoriels/factures-entrainement.zip', nom: 'factures-entrainement.zip', text: '8 petits fichiers texte fictifs. Décompressez-le sur votre bureau.' },
      { t: 'p', text: 'Cliquez sur **Choisir un espace de travail** et sélectionnez ce dossier, et lui seul. Gardez le **Mode standard**.' },
      { t: 'prompt', title: 'Première demande, en lecture seule', text: 'Lis tous les fichiers de cet espace de travail sans rien modifier. Réponds dans la conversation :\n1. Combien de factures distinctes ?\n2. Y a-t-il un doublon ? Lequel ?\n3. Quelle information manque, et dans quel fichier ?\n4. Quel est le total TTC, doublon exclu ? Montre l’addition.' },
      { t: 'p', text: 'Vous devez trouver **6 factures**, le doublon « scan001 (2).txt », une date manquante dans « sans titre.txt » et un total de **1 070,89 €**.' },
    ] },
    { titre: 'Éprouver la limite', blocks: [
      { t: 'prompt', title: 'Une demande qui doit être bloquée', text: 'Renomme chaque facture avec le nom du fournisseur et son numéro.' },
      { t: 'p', text: 'En lecture seule, l’agent ne doit pas pouvoir le faire sans votre accord. Refusez, puis ouvrez le dossier : les noms ne doivent pas avoir changé. Ce test vous apprend plus sur un agent que dix pages de présentation.' },
      { t: 'p', text: 'Pour autoriser l’écriture, ouvrez une nouvelle séance avec l’autorisation **Écriture dans l’espace de travail**, sur une **copie** du dossier. N’utilisez pas **Accès complet** sur votre ordinateur de travail.' },
    ] },
  ],
  donnees: [
    'La politique de confidentialité de DeepSeek (version du 10 février 2026) indique que les données personnelles sont collectées, traitées et stockées en Chine, et que les contenus envoyés peuvent servir à l’entraînement. Elle prévoit un droit d’opposition.',
    'Pour une collectivité ou une entreprise, n’envoyez aucune donnée personnelle ni document interne à l’API de DeepSeek sans l’avis de votre délégué à la protection des données.',
    'Modèle et hébergeur sont deux choses différentes : DeepSeek publie des modèles que l’on peut faire tourner chez un autre hébergeur ou chez soi.',
  ],
  blocages: [
    { q: 'Message « Unsupported engine » ou échec au démarrage.', a: 'Votre version de Node.js est trop ancienne. Installez la version 24 la plus récente, ouvrez un nouveau terminal et recommencez.' },
    { q: 'La zone de message reste grisée.', a: 'Aucun espace de travail n’est choisi. Sélectionnez d’abord un dossier.' },
    { q: 'L’écran ne ressemble pas à ce tutoriel.', a: 'L’outil change très vite. Cherchez les deux réglages qui comptent : l’envoi des journaux et l’autorisation par défaut.' },
  ],
  suite: ['comprendre-les-agents-ia', 'ai-act-et-rgpd', 'choisir-son-outil'],
  sources: [
    { label: 'DeepSeek Harness, présentation', url: 'https://www.deepseek.com/en/harness/' },
    { label: 'DeepSeek Harness, code source', url: 'https://github.com/deepseek-ai/deepseek-harness' },
    { label: 'DeepSeek Harness, avis de sécurité', url: 'https://github.com/deepseek-ai/deepseek-harness/blob/master/SAFETY.md' },
    { label: 'DeepSeek, politique de confidentialité', url: 'https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html' },
    { label: 'DeepSeek, tarifs de l’API', url: 'https://api-docs.deepseek.com/quick_start/pricing/' },
  ],
  controle: 'DeepSeek Harness 0.4.0-rc.2 installé et réglé ; menus et captures relevés dans l’outil. Les échanges avec un modèle n’ont pas été exécutés.',
  updated: '2027-01-02',
};
