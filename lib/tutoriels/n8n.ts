import type { Tutoriel } from './types';

export const n8n: Tutoriel = {
  slug: 'n8n', outil: 'n8n', editeur: 'n8n', famille: 'automatiser',
  titre: 'Trier des demandes avec n8n et valider avant d’enregistrer',
  seoTitle: 'Tutoriel n8n : première automatisation IA',
  seoDescription: 'Installer n8n 3, importer un premier flux prêt à l’emploi, brancher un modèle d’IA et valider chaque proposition : le tutoriel pas à pas en français.',
  resume: 'À la fin, un formulaire reçoit une demande, l’IA propose une catégorie et un résumé, vous corrigez, et la ligne s’enregistre.',
  minutes: 50,
  acces: 'Docker et une clé API',
  besoin: [
    'Un ordinateur sous macOS, Linux ou Windows, avec **Docker Desktop** installé et ouvert. Sous Windows, activez aussi WSL.',
    'Une clé API Mistral. Le mode gratuit convient à un essai ; son quota se lit dans la console.',
    'n8n lui-même est gratuit quand vous l’installez chez vous pour un usage interne.',
  ],
  etapes: [
    { titre: 'Comprendre le montage en une minute', blocks: [
      { t: 'flow', title: 'Le trajet d’une demande', caption: 'L’IA propose, vous validez, puis seulement l’outil enregistre. Exemple fictif.',
        nodes: [{ label: 'Formulaire', icon: 'formulaire' }, { label: 'IA', icon: 'ia' }, { label: 'Vérification', icon: 'humain', kind: 'humain' }, { label: 'Table', icon: 'tableur' }],
        steps: [
          { at: 0, text: 'Une personne décrit sa demande et laisse son e-mail.', sample: '« Ma facture 2214 a été prélevée deux fois. »' },
          { at: 1, text: 'L’IA lit le message et remplit deux cases, rien d’autre.', sample: 'Catégorie : Réclamation · Résumé : Facture 2214 prélevée deux fois' },
          { at: 2, text: 'La proposition s’affiche dans une seconde page. Vous corrigez si besoin.', sample: 'Catégorie correcte, résumé relu', gate: 'Enregistrer' },
          { at: 3, text: 'La ligne arrive dans la table, avec le message d’origine.', sample: '1 ligne ajoutée à « Demandes »' },
        ] },
    ] },
    { titre: 'Installer n8n', blocks: [
      { t: 'p', text: 'Ouvrez un terminal (sous Windows : celui de WSL, pas PowerShell) et lancez la commande officielle. Elle crée un dossier **n8n** à l’endroit où vous êtes, puis télécharge et démarre l’outil.' },
      { t: 'code', title: 'Terminal', text: 'curl -fsSL https://get.n8n.io | sh' },
      { t: 'p', text: 'Ouvrez ensuite **http://localhost:5678** et créez le compte propriétaire. Il reste sur votre machine.' },
      { t: 'callout', tone: 'warn', title: 'Un tutoriel vous propose « npx n8n » ?', text: 'Il date d’avant la version 3, devenue la version par défaut le 1er décembre 2026. L’installation par npm n’est plus prise en charge et reste bloquée sur l’ancienne version.' },
      { t: 'code', title: 'Arrêter et redémarrer plus tard', text: 'docker compose -f ./n8n/compose.yml down\ndocker compose -f ./n8n/compose.yml up -d' },
    ] },
    { titre: 'Créer la table qui recevra les demandes', blocks: [
      { t: 'list', ordered: true, items: [
        'Sur l’écran d’accueil, ouvrez l’onglet **Data tables**, puis **Create data table**.',
        'Nommez-la exactement **Demandes**, choisissez **From scratch**, puis **Create**.',
        'Avec **Add Column**, ajoutez quatre colonnes de type texte (*string*) : **message**, **email**, **categorie**, **resume**. Sans accent ni majuscule : le flux les cherche sous ces noms.',
      ] },
    ] },
    { titre: 'Importer le flux', blocks: [
      { t: 'fichier', href: '/tutoriels/n8n-tri-des-demandes.json', nom: 'n8n-tri-des-demandes.json', text: 'Le flux complet, sans clé ni donnée personnelle. Lisible dans un éditeur de texte.' },
      { t: 'list', ordered: true, items: [
        'Créez un workflow, ouvrez le menu **···** à côté de son nom, puis **Import JSON**.',
        'Choisissez le fichier. Si n8n propose de se connecter à un outil d’IA, cliquez sur **Skip**.',
      ] },
      { t: 'capture', src: '/tutoriels/n8n-editeur.webp', width: 1440, height: 874, alt: 'Éditeur de n8n : quatre étapes reliées, Demande, Lecture par l’IA, Vérification, Enregistrement, et un modèle Mistral signalé par un triangle rouge', caption: 'Le flux importé dans n8n 3.7.9. Le triangle rouge est normal : la clé manque encore.' },
      { t: 'table', title: 'Ce que fait chaque étape', head: ['Étape', 'Type dans n8n', 'À retenir'], rows: [
        ['Demande', 'n8n Form Trigger', 'Le déclencheur. Il fabrique la page du formulaire.'],
        ['Lecture par l’IA', 'Information Extractor', 'Force l’IA à remplir deux cases précises au lieu de discuter.'],
        ['Modèle Mistral', 'Mistral Cloud Chat Model', 'Le modèle utilisé. Interchangeable avec un autre.'],
        ['Vérification', 'n8n Form, page suivante', 'Affiche la proposition dans des champs modifiables.'],
        ['Enregistrement', 'Data table, insertion', 'Écrit la ligne une fois le formulaire validé.'],
      ] },
    ] },
    { titre: 'Brancher le modèle', blocks: [
      { t: 'list', ordered: true, items: [
        'Dans la console Mistral (console.mistral.ai), créez une clé API et copiez-la.',
        'Dans n8n, double-cliquez sur **Modèle Mistral**, puis **Connect to Mistral Cloud**, et collez la clé.',
        'Dans la liste **Model**, gardez un modèle « small » : trier un message ne demande pas plus.',
      ] },
      { t: 'callout', tone: 'tip', title: 'La clé est un mot de passe', text: 'Ne la collez jamais dans une conversation, un document partagé ou une capture d’écran. En cas de doute, supprimez-la dans la console et créez-en une autre.' },
    ] },
    { titre: 'Essayer', blocks: [
      { t: 'p', text: 'Cliquez sur **Execute**. Le formulaire s’ouvre dans un nouvel onglet. Collez un message, envoyez, et attendez la page de vérification.' },
      { t: 'prompt', title: 'Message d’essai 1, facile', text: 'Bonjour, ma facture 2214 a été prélevée deux fois. Merci de me rembourser la différence.' },
      { t: 'capture', src: '/tutoriels/n8n-verification.webp', width: 1200, height: 970, alt: 'Page de formulaire intitulée Vérifiez la proposition de l’IA, avec la catégorie Réclamation et un résumé modifiable', caption: 'La page de vérification. Rien n’est enregistré avant le clic.' },
      { t: 'prompt', title: 'Message d’essai 2, piégeux', text: 'Bonjour, suite à votre devis je voudrais passer vous voir jeudi, mais surtout je n’ai toujours pas reçu la réparation promise en octobre.' },
      { t: 'p', text: 'Ce message contient un devis, un rendez-vous et une réclamation. Peu importe la catégorie proposée : c’est vous qui tranchez, et c’est à cela que sert l’étape de vérification.' },
      { t: 'capture', src: '/tutoriels/n8n-table.webp', width: 1440, height: 262, alt: 'Table Demandes de n8n avec une ligne : message, e-mail, catégorie Réclamation et résumé', caption: 'La ligne enregistrée dans la table Demandes.' },
    ] },
    { titre: 'Modifier une règle, puis publier', blocks: [
      { t: 'list', ordered: true, items: [
        'Ouvrez **Lecture par l’IA** et ajoutez une règle à la description de « categorie » : « En cas de doute, choisir Réclamation ».',
        'Dans **Vérification**, ajoutez vos propres catégories à la liste. Les deux endroits doivent contenir les mêmes mots.',
        'Relancez les deux messages d’essai.',
        'Cliquez sur **Publish**. Le formulaire répond désormais sans que l’éditeur soit ouvert, à l’adresse *Production URL* affichée dans l’étape **Demande**.',
      ] },
      { t: 'callout', tone: 'info', title: 'Visible depuis votre ordinateur seulement', text: 'L’adresse commence par localhost : vos collègues ne peuvent pas l’ouvrir. L’ouvrir à d’autres suppose un hébergement sécurisé, à voir avec votre service informatique ou l’offre en ligne de n8n.' },
      { t: 'callout', tone: 'tip', title: 'Dans ce montage, c’est le demandeur qui vérifie', text: 'La vérification s’affiche à la personne qui remplit le formulaire. C’est parfait quand vous saisissez vous-même les demandes reçues. Pour un formulaire public, la validation doit partir vers un membre de l’équipe.' },
    ] },
  ],
  donnees: [
    'n8n garde les flux, les clés et la table sur votre ordinateur, dans un volume Docker. Désinstaller avec l’option -v efface tout.',
    'Le texte de chaque demande part chez le fournisseur du modèle, ici Mistral. Dans la console, menu Privacy, coupez l’usage des données pour l’amélioration des modèles.',
    'n8n est distribué sous une licence *Sustainable Use* : usage interne autorisé, y compris en entreprise. Le proposer comme service à vos clients demande un accord commercial.',
  ],
  blocages: [
    { q: 'La commande d’installation s’arrête tout de suite.', a: 'Docker n’est pas lancé. Ouvrez Docker Desktop, attendez qu’il indique qu’il tourne, puis recommencez : relancer la commande ne casse rien.' },
    { q: '« Problem submitting response » après l’envoi du formulaire.', a: 'L’étape d’IA a échoué. Revenez dans l’éditeur et ouvrez l’étape en rouge : une clé absente, un quota dépassé ou un modèle qui a répondu hors format sont les trois causes habituelles.' },
    { q: 'L’enregistrement échoue.', a: 'Comparez le nom de la table et des colonnes à l’étape 3, lettre par lettre. « catégorie » avec un accent n’est pas « categorie ».' },
  ],
  suite: ['automatiser-sans-code', 'former-l-ia-a-une-tache', 'connecteurs-brancher-l-ia-sur-ses-outils'],
  sources: [
    { label: 'n8n, installation en une ligne', url: 'https://docs.n8n.io/deploy/host-n8n/install-options/one-line-setup.md' },
    { label: 'n8n, changements de la version 3', url: 'https://docs.n8n.io/changelog/v30-breaking-changes' },
    { label: 'n8n, licence', url: 'https://docs.n8n.io/n8n-community-license' },
  ],
  controle: 'Flux importé, exécuté et publié dans n8n 3.7.9 sous Docker, avec un modèle simulé à la place de Mistral. Captures prises pendant cet essai.',
  updated: '2027-01-02',
};
