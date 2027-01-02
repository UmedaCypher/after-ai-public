import type { Tutoriel } from './types';

export const mistral: Tutoriel = {
  slug: 'mistral', outil: 'Mistral Vibe (ex-Le Chat)', editeur: 'Mistral AI', famille: 'assistants',
  titre: 'Tirer une note sourcée de vos documents avec Mistral',
  seoTitle: 'Tutoriel Mistral Vibe, ex-Le Chat',
  seoDescription: 'Le Chat de Mistral s’appelle désormais Vibe. Créez une bibliothèque de documents, obtenez une note avec ses sources et réglez la confidentialité.',
  resume: 'À la fin, vous avez une bibliothèque de documents et une note d’une page dont chaque affirmation renvoie à sa source.',
  minutes: 25,
  acces: 'Compte gratuit',
  besoin: ['Un compte Mistral gratuit', 'Deux ou trois documents publics sur un même sujet, en PDF ou Word : un rapport, une délibération, un communiqué'],
  etapes: [
    { titre: 'Ouvrir Vibe et couper l’entraînement', blocks: [
      { t: 'p', text: 'L’assistant de Mistral s’appelait Le Chat. Il s’appelle aujourd’hui **Vibe**, avec deux modes : **Work** pour les documents et le travail de bureau, **Code** pour les développeurs.' },
      { t: 'list', ordered: true, items: [
        'Ouvrez **chat.mistral.ai/work** et créez votre compte.',
        'Vérifiez que le sélecteur de mode affiche **Work**.',
        'Dans un autre onglet, ouvrez **admin.mistral.ai**. Sous **Manage**, choisissez **Vibe**, puis **Privacy**, et désactivez **Allow your interactions to be used to train our models**.',
      ] },
      { t: 'callout', tone: 'warn', title: 'Ce réglage est actif par défaut', text: 'Pour un compte individuel, vos échanges peuvent servir à l’entraînement tant que vous ne l’avez pas coupé. Sur téléphone, il se trouve dans Settings, puis Data & Account Controls, sous le nom « Enable data sharing ».' },
    ] },
    { titre: 'Créer une bibliothèque', blocks: [
      { t: 'list', ordered: true, items: [
        'Dans la barre de gauche, ouvrez **Libraries** (Bibliothèques), puis **New Library**.',
        'Donnez-lui un nom précis, par exemple « Plan vélo 2027, documents publics ».',
        'Glissez vos fichiers (100 Mo chacun au plus) et attendez la fin du traitement.',
        'Pour une page web, cliquez sur **Webpage**, collez l’adresse, puis **Index**. Seul le texte de cette page est lu, pas les images ni les pages liées.',
      ] },
    ] },
    { titre: 'Poser une question dont vous connaissez la réponse', blocks: [
      { t: 'p', text: 'Avant de faire confiance à la bibliothèque, testez-la. Ouvrez un document, repérez un chiffre ou une date, puis interrogez Vibe dessus. Dans la conversation, cliquez sur **+**, puis **Libraries**, et choisissez la vôtre.' },
      { t: 'prompt', title: 'Question de contrôle', text: 'En t’appuyant uniquement sur la bibliothèque : [votre question]. Cite le passage exact et le nom du document. Si la réponse n’y est pas, écris « Absent des documents ».' },
      { t: 'p', text: 'Posez ensuite une question dont la réponse **n’est pas** dans les documents. La bonne réponse est « Absent des documents ». C’est le test le plus instructif des deux.' },
    ] },
    { titre: 'Demander la note', blocks: [
      { t: 'prompt', title: 'Demande à adapter', text: 'À partir de la bibliothèque seulement, rédige une note d’une page pour [destinataire], qui doit décider de [décision].\n\n1. L’essentiel en trois phrases\n2. Faits et chiffres utiles, chacun avec sa source\n3. Points sur lesquels les documents se contredisent ou se taisent\n4. Questions à trancher\n\n500 mots au maximum. Aucune recommandation : je la rédigerai. C’est un brouillon, n’envoie et ne partage rien.' },
      { t: 'p', text: 'La réponse porte des numéros de note. Cliquez sur **Sources**, en bas du message, pour voir chaque référence.' },
    ] },
    { titre: 'Contrôler, puis corriger', blocks: [
      { t: 'checklist', title: 'Contrôle en cinq minutes', instructions: 'Ouvrez les documents à côté de la note.', items: [
        'J’ai ouvert la source des trois chiffres les plus importants',
        'Chaque chiffre a gardé son année et son périmètre',
        'Une proposition n’est pas devenue une décision',
        'La rubrique 3 mentionne au moins un silence ou un désaccord réel',
      ] },
      { t: 'p', text: 'Demandez les corrections dans la même conversation. Ouvrez ensuite la note dans **Canvas** pour la modifier vous-même ou la copier.' },
    ] },
    { titre: 'Réutiliser la bibliothèque', blocks: [
      { t: 'p', text: 'Ajoutez les nouveaux documents au fil du temps. Une bibliothèque est privée par défaut. Si vous la partagez, choisissez **Viewer** (peut l’utiliser) plutôt que **Collaborator** (peut aussi modifier et supprimer). Une suppression est définitive, pour tout le monde.' },
    ] },
  ],
  donnees: [
    'Comptes individuels : l’usage des échanges pour l’entraînement est actif par défaut et se coupe (étape 1). Offre Enterprise : il est coupé par défaut.',
    'Le réglage de Vibe et celui de l’API Mistral sont séparés. Si vous utilisez aussi une clé API, coupez les deux.',
    'Mistral AI est une entreprise française. Cela ne dispense pas de vérifier le contrat et l’accord de votre organisation avant d’y déposer un document interne.',
  ],
  blocages: [
    { q: 'L’ajout de documents est suspendu.', a: 'Chaque document consomme une part d’une réserve mensuelle, commune à toutes vos bibliothèques. Elle se recharge chaque mois ; les bibliothèques existantes continuent de fonctionner.' },
    { q: 'Vibe cite un document sans rapport.', a: 'Une bibliothèque trop large mélange les sujets. Faites-en une par dossier, ou interrogez un seul fichier avec + puis Upload Files.' },
    { q: 'Je ne vois pas Work.', a: 'Ouvrez la barre latérale avec Ctrl+Maj+B (Cmd+Maj+B sur Mac). Le sélecteur de mode s’y trouve.' },
  ],
  suite: ['recherche-et-veille', 'verifier-une-reponse', 'ai-act-et-rgpd'],
  sources: [
    { label: 'Mistral, premiers pas avec Vibe Work', url: 'https://docs.mistral.ai/vibe/work/get-started' },
    { label: 'Mistral, bibliothèques', url: 'https://docs.mistral.ai/le-chat/knowledge-integrations/libraries' },
    { label: 'Mistral, refuser l’entraînement', url: 'https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training' },
  ],
  controle: 'Menus et limites relevés dans la documentation de Mistral.',
  updated: '2027-01-02',
};
