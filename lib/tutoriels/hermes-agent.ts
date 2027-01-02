import type { Tutoriel } from './types';

export const hermesAgent: Tutoriel = {
  slug: 'hermes-agent', outil: 'Hermes Agent', editeur: 'Nous Research', famille: 'agents',
  titre: 'Apprendre une tâche hebdomadaire à Hermes Agent',
  seoTitle: 'Tutoriel Hermes Agent en français',
  seoDescription: 'Installer Hermes Agent, l’agent libre de Nous Research, fermer les accès inutiles, lui apprendre une méthode et la programmer chaque semaine.',
  resume: 'À la fin, un agent libre, installé chez vous, prépare chaque lundi le point de la semaine à partir de vos notes, selon votre méthode.',
  minutes: 60,
  acces: 'Terminal et un modèle',
  besoin: [
    'Un ordinateur sous macOS, Linux ou Windows, de préférence pas celui qui contient vos dossiers sensibles',
    'Un accès à un modèle d’IA : clé API ou abonnement compatible. Hermes est gratuit, le modèle qu’il interroge ne l’est pas toujours.',
    'Une première expérience du terminal. Sinon, commencez par le tutoriel Claude Code.',
  ],
  etapes: [
    { titre: 'Installer Hermes', blocks: [
      { t: 'p', text: '**Hermes Agent** est un agent libre (licence MIT) publié par Nous Research. Il retient ce qu’il apprend : une méthode mise au point avec vous devient un *skill*, qu’il recharge quand la tâche revient.' },
      { t: 'code', title: 'macOS, Linux ou WSL', text: 'curl -fsSL https://hermesagent.com/install.sh | bash' },
      { t: 'code', title: 'Windows, dans PowerShell', text: 'iex (irm https://hermesagent.com/install.ps1)' },
      { t: 'p', text: 'Ouvrez un nouveau terminal, puis lancez l’assistant de configuration. Il vous demande quel fournisseur de modèle utiliser. Le modèle doit accepter au moins 64 000 *tokens* de contexte, sinon Hermes refuse de démarrer.' },
      { t: 'code', title: 'Configurer, puis vérifier', text: 'hermes setup\nhermes doctor' },
    ] },
    { titre: 'Fermer ce qui n’est pas utile', blocks: [
      { t: 'p', text: 'Par défaut, Hermes peut chercher sur le web, lancer des commandes, piloter un navigateur et même l’ordinateur. Pour résumer des notes, il n’a besoin que de lire et d’écrire des fichiers.' },
      { t: 'code', title: 'Réglages prudents', text: 'hermes config set approvals.mode manual\nhermes config set skills.write_approval true\nhermes config set checkpoints.enabled true\nhermes tools disable browser computer_use code_execution image_gen delegation' },
      { t: 'table', title: 'Ce que changent ces lignes', head: ['Réglage', 'Effet'], rows: [
        ['approvals.mode manual', 'Une commande jugée dangereuse attend toujours votre accord, au lieu d’être triée automatiquement.'],
        ['skills.write_approval true', 'Hermes ne modifie pas ses méthodes sans vous les soumettre.'],
        ['checkpoints.enabled true', 'Il garde une copie avant modification. La commande /rollback permet d’y revenir.'],
        ['tools disable', 'Retire des outils entiers. « hermes tools list » montre ce qui reste.'],
      ] },
      { t: 'callout', tone: 'warn', title: 'Des garde-fous, pas un mur', text: 'Hermes agit avec les droits de votre session. Ses protections évitent les accidents ; elles ne contiennent pas un agent trompé par un texte malveillant. Pour une vraie isolation, la documentation recommande de l’exécuter dans Docker ou sur une machine séparée.' },
    ] },
    { titre: 'Faire la tâche une fois, ensemble', blocks: [
      { t: 'fichier', href: '/tutoriels/notes-semaine.zip', nom: 'notes-semaine.zip', text: 'Trois jours de notes fictives : lundi, mercredi, vendredi. Décompressez-le sur votre bureau.' },
      { t: 'code', title: 'Démarrer dans le dossier', text: 'cd ~/Desktop/notes-semaine\nhermes' },
      { t: 'prompt', title: 'À coller dans Hermes', text: 'Lis les fichiers .txt de ce dossier et écris point-semaine.md :\n- Décidé\n- En attente, avec la prochaine action\n- Questions à trancher\n\nUne ligne par point, avec le fichier d’origine entre parenthèses. Si une note plus récente change une note ancienne, garde la plus récente. N’invente ni date ni responsable.' },
      { t: 'p', text: 'Le piège est volontaire. Lundi, la salle attend une réponse ; mercredi, elle est confirmée. Lundi, le devis est reçu ; vendredi, il est accepté. Les deux doivent figurer dans **Décidé**, une seule fois. Restent en attente le photographe, à trouver avant le 20 février, et la proposition de Samira, qui est une question à trancher.' },
    ] },
    { titre: 'En faire une méthode', blocks: [
      { t: 'p', text: 'Corrigez jusqu’à obtenir un bon résultat. Ensuite seulement, demandez à Hermes de retenir la méthode avec la commande **/learn**.' },
      { t: 'prompt', title: 'Toujours dans la même conversation', text: '/learn La méthode que nous venons de mettre au point pour écrire point-semaine.md, sous le nom point-semaine. Garde les rubriques, la règle « la note la plus récente l’emporte » et l’interdiction d’inventer.' },
      { t: 'p', text: 'Comme vous avez activé l’accord préalable, la méthode attend votre relecture :' },
      { t: 'code', title: 'Relire et accepter', text: '/skills pending\n/skills diff <identifiant>\n/skills approve <identifiant>' },
      { t: 'p', text: 'Elle est rangée dans le dossier **~/.hermes/skills/**, en texte simple. Vous pouvez l’ouvrir, la corriger et la copier ailleurs.' },
    ] },
    { titre: 'La programmer', blocks: [
      { t: 'p', text: 'Quittez Hermes, puis créez la tâche. « 0 8 * * 1 » signifie chaque lundi à 8 h. Remplacez le chemin par celui de votre dossier.' },
      { t: 'code', title: 'Chaque lundi à 8 h', text: 'hermes cron create "0 8 * * 1" "Écris le point de la semaine" --name point-hebdo --skill point-semaine --workdir ~/Desktop/notes-semaine\nhermes gateway install\nhermes cron list' },
      { t: 'p', text: 'La ligne **gateway install** est indispensable : sans ce service, la tâche existe mais ne part jamais. L’ordinateur doit aussi être allumé à l’heure dite. Par défaut, le résultat est rangé dans ~/.hermes/cron/output/.' },
      { t: 'code', title: 'Mettre en pause ou supprimer', text: 'hermes cron pause <identifiant>\nhermes cron remove <identifiant>' },
    ] },
    { titre: 'Vérifier la première exécution', blocks: [
      { t: 'checklist', title: 'Le lundi suivant', instructions: 'Trois minutes de contrôle, pas plus.', items: ['Le fichier existe et porte la bonne semaine', 'Chaque point cite un fichier d’origine', 'Aucune note ancienne déjà réglée n’est restée « en attente »', 'Le coût affiché par votre fournisseur de modèle est celui que vous attendiez'] },
    ] },
  ],
  donnees: [
    'D’après la documentation, Hermes n’envoie pas de statistiques d’usage. Conversations, mémoire et méthodes restent dans le dossier ~/.hermes de votre ordinateur.',
    'Le contenu lu part en revanche chez le fournisseur du modèle que vous avez choisi : ce sont **ses** conditions qu’il faut lire. Avec un modèle local, rien ne sort.',
    'Hermes peut se brancher sur une messagerie (Telegram, Slack…). N’activez cet accès qu’avec une liste de personnes autorisées.',
    'Dans une organisation, installez-le avec l’accord du service informatique, sur un poste dédié.',
  ],
  blocages: [
    { q: 'Les réponses sont vides ou incohérentes.', a: 'Le fournisseur, le nom du modèle ou la clé est mal réglé. Relancez hermes model, puis testez une simple conversation avant d’ajouter quoi que ce soit.' },
    { q: 'La tâche programmée ne part pas.', a: 'Lancez hermes cron status. Le message « Gateway is not running » indique que le service n’est pas démarré.' },
    { q: 'Comment tout retirer ?', a: 'La commande hermes uninstall supprime le programme et propose de garder vos données. Avec --full, elle efface tout.' },
  ],
  suite: ['former-l-ia-a-une-tache', 'comprendre-les-agents-ia', 'automatiser-sans-code'],
  sources: [
    { label: 'Hermes Agent, installation', url: 'https://hermesagent.com/docs/getting-started/installation' },
    { label: 'Hermes Agent, usage sur un poste de travail', url: 'https://hermesagent.com/docs/guides/secure-hermes-on-a-work-machine' },
    { label: 'Hermes Agent, skills', url: 'https://hermesagent.com/docs/user-guide/features/skills' },
    { label: 'Hermes Agent, tâches programmées', url: 'https://hermesagent.com/docs/user-guide/features/cron' },
  ],
  controle: 'Hermes Agent 0.19.0 installé ; réglages et tâche programmée exécutés. Les échanges avec un modèle et la commande /learn suivent la documentation.',
  updated: '2027-01-02',
};
