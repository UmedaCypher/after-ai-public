import type { Tutoriel } from './types';

export const claudeCode: Tutoriel = {
  slug: 'claude-code', outil: 'Claude Code', editeur: 'Anthropic', famille: 'agents',
  titre: 'Transformer un dossier de factures en tableau avec Claude Code',
  seoTitle: 'Tutoriel Claude Code pour débutants',
  seoDescription: 'Claude Code sans savoir coder : installation, autorisations, dossier de factures à télécharger et corrigé pour vérifier le tableau obtenu.',
  resume: 'À la fin, Claude Code a lu un dossier en désordre, repéré un doublon et écrit un tableau que vous savez contrôler.',
  minutes: 40,
  acces: 'Abonnement Claude',
  besoin: ['Un abonnement Claude Pro (20 $ par mois) ou supérieur, ou un compte Claude Console payé à l’usage. Claude Code n’est pas compris dans l’offre gratuite.', 'Un ordinateur sous macOS, Windows ou Linux', 'Aucune connaissance en programmation'],
  etapes: [
    { titre: 'Installer', blocks: [
      { t: 'p', text: 'Ouvrez un terminal : l’application **Terminal** sur Mac, **PowerShell** sur Windows. Collez la ligne qui correspond à votre système.' },
      { t: 'code', title: 'macOS, Linux ou WSL', text: 'curl -fsSL https://claude.ai/install.sh | bash' },
      { t: 'code', title: 'Windows, dans PowerShell', text: 'irm https://claude.ai/install.ps1 | iex' },
      { t: 'p', text: 'L’installation n’affiche pas de progression. Une fois terminée, ouvrez **une nouvelle fenêtre** de terminal et vérifiez :' },
      { t: 'code', title: 'Vérification', text: 'claude --version' },
    ] },
    { titre: 'Préparer un dossier sans risque', blocks: [
      { t: 'p', text: 'Un agent agit sur de vrais fichiers. Le premier essai se fait donc dans un dossier à part, jamais dans Documents.' },
      { t: 'fichier', href: '/tutoriels/factures-entrainement.zip', nom: 'factures-entrainement.zip', text: '8 petits fichiers texte fictifs, mal nommés exprès. Décompressez-le sur votre bureau.' },
      { t: 'code', title: 'Aller dans le dossier (Mac, Linux, PowerShell)', text: 'cd ~/Desktop/factures-entrainement' },
      { t: 'callout', tone: 'tip', title: 'Le chemin n’est pas trouvé ?', text: 'Tapez « cd » suivi d’une espace, puis faites glisser le dossier dans la fenêtre du terminal. Le bon chemin s’écrit tout seul.' },
    ] },
    { titre: 'Démarrer en mode plan', blocks: [
      { t: 'code', title: 'Lancer Claude Code', text: 'claude --permission-mode plan' },
      { t: 'p', text: 'Au premier lancement, suivez la connexion dans le navigateur. En **mode plan**, Claude lit et propose, sans rien modifier tant que vous n’avez pas approuvé.' },
      { t: 'levels', shape: 'couches', title: 'Ce que Claude Code a le droit de faire', caption: 'Maj+Tab change de mode pendant la session. Le mode actif s’affiche en bas de l’écran.', items: [
        { label: 'Plan', text: 'Lit les fichiers et écrit un plan. À utiliser pour commencer.', sample: 'plan mode on' },
        { label: 'Manuel', text: 'Demande votre accord avant chaque modification.', sample: 'manual mode on' },
        { label: 'Modifications acceptées', text: 'Écrit dans les fichiers du dossier sans demander.', sample: 'accept edits on' },
        { label: 'Auto', text: 'Un second modèle juge les actions et bloque les plus risquées. Sans réglage de votre part, une nouvelle session démarre dans ce mode.', sample: 'auto mode on' },
      ] },
    ] },
    { titre: 'Décrire le résultat attendu', blocks: [
      { t: 'prompt', title: 'À coller dans Claude Code', text: 'Lis tous les fichiers de ce dossier. Ce sont des factures en désordre.\n\nCrée un fichier factures.csv avec une ligne par facture distincte et les colonnes :\nfournisseur ; numero ; date (AAAA-MM-JJ) ; total_ttc ; fichier_source\n\nRègles :\n- Écris « À VÉRIFIER » quand une information manque. Ne la déduis pas.\n- Une même facture présente deux fois ne compte qu’une fois.\n- Ne modifie, ne renomme et ne supprime aucun fichier existant.\n\nTermine par : les doublons, les fichiers ignorés avec la raison, et le total TTC.' },
      { t: 'p', text: 'Claude affiche un plan. Lisez-le, puis choisissez **Yes, manually approve edits** : il travaillera en vous montrant chaque fichier avant de l’écrire. Si le plan est mauvais, choisissez **No, keep planning** et dites ce qui ne va pas.' },
    ] },
    { titre: 'Contrôler avec le corrigé', blocks: [
      { t: 'table', title: 'Ce que vous devez retrouver', head: ['Point', 'Bonne réponse'], rows: [
        ['Factures distinctes', '6'],
        ['Doublon', '« scan001 (2).txt », copie de « scan001.txt »'],
        ['Fichier à ignorer', '« a faire.txt », une liste de tâches'],
        ['Information manquante', 'La date de la facture Nettoyage Breton, NB-204'],
        ['Total TTC', '1 070,89 €'],
      ] },
      { t: 'p', text: 'Un total de 1 157,29 € signifie que le doublon a été compté deux fois. C’est l’erreur la plus probable, et la plus coûteuse dans la vraie vie.' },
    ] },
    { titre: 'Écrire la règle une fois pour toutes', blocks: [
      { t: 'p', text: 'Un fichier nommé **CLAUDE.md**, placé dans le dossier, est lu au début de chaque session. C’est l’endroit où ranger vos règles.' },
      { t: 'prompt', title: 'À demander à Claude Code', text: 'Crée un fichier CLAUDE.md dans ce dossier, 15 lignes au maximum. Il doit contenir les règles que nous venons d’appliquer : colonnes du tableau, format des dates, traitement des doublons et des informations manquantes, interdiction de modifier ou supprimer un fichier existant.' },
      { t: 'p', text: 'Ouvrez le fichier et relisez-le. Tapez **/exit**, relancez **claude --permission-mode plan**, puis demandez simplement : « Mets le tableau à jour ». Les règles sont appliquées sans être répétées.' },
      { t: 'callout', tone: 'warn', title: 'Une consigne n’est pas un verrou', text: 'CLAUDE.md oriente l’agent, sans l’empêcher d’agir. Pour vos vrais documents, travaillez sur une copie et gardez une sauvegarde ailleurs.' },
    ] },
  ],
  donnees: [
    'Claude Code envoie au modèle le contenu des fichiers qu’il lit. N’ouvrez pas une session dans un dossier qui contient des documents confidentiels.',
    'Avec un abonnement individuel, le réglage **Help Improve our AI models** de votre compte Claude s’applique aussi à Claude Code.',
  ],
  blocages: [
    { q: '« claude » n’est pas reconnu.', a: 'Fermez le terminal et ouvrez-en un nouveau. Si le message persiste, la page de dépannage de Claude Code explique comment compléter le PATH.' },
    { q: 'Windows affiche « irm n’est pas reconnu ».', a: 'Vous êtes dans l’invite de commandes et non dans PowerShell. Dans PowerShell, la ligne commence par « PS ».' },
    { q: 'Je préfère éviter le terminal.', a: 'Claude Code existe aussi dans l’application de bureau Claude. Les modes et la demande restent les mêmes.' },
  ],
  suite: ['comprendre-les-agents-ia', 'former-l-ia-a-une-tache', 'developper-avec-l-ia'],
  sources: [
    { label: 'Claude Code, démarrage rapide', url: 'https://code.claude.com/docs/en/quickstart' },
    { label: 'Claude Code, modes d’autorisation', url: 'https://code.claude.com/docs/en/permission-modes' },
    { label: 'Claude Code, bonnes pratiques', url: 'https://code.claude.com/docs/en/best-practices' },
  ],
  controle: 'Commandes et modes relevés dans la documentation officielle. Le corrigé a été établi à partir des fichiers, sans IA.',
  updated: '2027-01-02',
};
