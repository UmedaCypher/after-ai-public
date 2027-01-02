import type { Tutoriel } from './types';

export const chatgpt: Tutoriel = {
  slug: 'chatgpt', outil: 'ChatGPT', editeur: 'OpenAI', famille: 'assistants',
  titre: 'Analyser un tableau avec ChatGPT et contrôler ses chiffres',
  seoTitle: 'Tutoriel ChatGPT : analyser un fichier Excel',
  seoDescription: 'Un fichier de retours clients à télécharger, les demandes à copier et les bons résultats pour vérifier : apprenez à analyser un tableau avec ChatGPT.',
  resume: 'À la fin, vous savez tirer une synthèse d’un fichier et repérer un chiffre faux, parce que vous avez le corrigé.',
  minutes: 25,
  acces: 'Compte gratuit',
  besoin: ['Un navigateur et un compte ChatGPT, sur chatgpt.com', 'Un tableur (Excel, LibreOffice, Google Sheets) pour le contrôle', 'Le fichier d’entraînement de l’étape 2. L’envoi de fichiers est limité sur l’offre gratuite.'],
  etapes: [
    { titre: 'Régler vos données', blocks: [
      { t: 'list', ordered: true, items: [
        'Connectez-vous sur **chatgpt.com**.',
        'Ouvrez le menu de votre compte, puis **Paramètres**, puis **Gestion des données** (*Data controls*).',
        'Désactivez **Améliorer le modèle pour tous** (*Improve the model for everyone*) si vous ne voulez pas que vos conversations servent à l’entraînement.',
      ] },
    ] },
    { titre: 'Joindre le fichier et demander un constat', blocks: [
      { t: 'fichier', href: '/tutoriels/retours-clients.csv', nom: 'retours-clients.csv', text: '20 retours clients d’une boutique fictive : date, canal, motif, note sur 5, commentaire.' },
      { t: 'p', text: 'Glissez le fichier dans la zone de message, puis envoyez cette première demande. Elle ne demande aucune analyse : on vérifie d’abord que le fichier est bien lu.' },
      { t: 'prompt', title: 'Demande 1 : lire', text: 'Avant toute analyse, décris ce fichier : nombre de lignes de données, colonnes, période couverte, valeurs possibles de « motif » et de « canal ». Signale les cases vides ou étranges.' },
      { t: 'p', text: 'Vous devez obtenir **20 lignes**, 5 colonnes, des dates du 2 au 25 novembre 2026, quatre motifs et quatre canaux. Si ce n’est pas le cas, inutile d’aller plus loin.' },
    ] },
    { titre: 'Demander le calcul, avec la méthode', blocks: [
      { t: 'prompt', title: 'Demande 2 : compter', text: 'Calcule, à partir du fichier et non de mémoire :\n1. le nombre de retours et la note moyenne par motif, à deux décimales ;\n2. la note moyenne générale ;\n3. le nombre de notes inférieures ou égales à 2, par motif.\n\nPrésente un tableau, puis explique en une phrase comment tu as calculé chaque colonne.' },
      { t: 'p', text: 'La deuxième phrase compte autant que la première : une méthode écrite se contrôle, un chiffre seul se croit.' },
    ] },
    { titre: 'Comparer avec le corrigé', blocks: [
      { t: 'table', title: 'Les bons résultats', head: ['Motif', 'Retours', 'Note moyenne', 'Notes ≤ 2'], rows: [
        ['Livraison', '8', '2,13', '6'], ['Produit', '5', '3,60', '1'], ['Conseil', '4', '4,50', '0'], ['Facturation', '3', '2,67', '1'], ['Ensemble', '20', '3,05', '8'],
      ], note: 'Calculé directement à partir du fichier. La moyenne de Livraison vaut 2,125 : 2,12 et 2,13 sont tous deux acceptables selon l’arrondi.' },
      { t: 'p', text: 'Un écart ? Écrivez simplement « Recompte les lignes dont le motif est Livraison et liste-les ». Voir les lignes suffit presque toujours à trouver l’erreur.' },
      { t: 'callout', tone: 'tip', title: 'Avec vos propres fichiers, pas de corrigé', text: 'Choisissez **un** chiffre de la réponse et refaites-le dans votre tableur. Dans Excel en français, la moyenne de Livraison s’écrit =MOYENNE.SI(C2:C21;"Livraison";D2:D21).' },
    ] },
    { titre: 'Obtenir une synthèse qui ne déborde pas', blocks: [
      { t: 'prompt', title: 'Demande 3 : rédiger', text: 'Rédige une synthèse de 120 mots pour la responsable de la boutique.\n- Commence par le problème principal et son ampleur chiffrée.\n- Cite deux commentaires exacts, entre guillemets.\n- Sépare ce que montrent les données et ce que tu supposes.\n- Ne propose pas de cause si le fichier ne la montre pas.\n- Rappelle que l’échantillon compte 20 retours.' },
      { t: 'compare', bad: { label: 'À refuser', text: '« Les clients sont mécontents du transporteur, qui manque de personnel en novembre. »' }, good: { label: 'À accepter', text: '« La livraison concentre 6 des 8 notes les plus basses. Les commentaires parlent de retards et de colis non reçus. Le fichier ne dit pas pourquoi. »' } },
    ] },
    { titre: 'Garder la méthode dans un projet', blocks: [
      { t: 'list', ordered: true, items: [
        'Ouvrez **Projets** dans le menu de gauche et créez un projet « Retours clients ».',
        'Dans ses instructions, collez les demandes 1, 2 et 3, à exécuter dans cet ordre.',
        'Le mois suivant, ouvrez une conversation dans ce projet, joignez le nouveau fichier et écrivez « Nouveau mois, applique la méthode ».',
      ] },
      { t: 'p', text: 'Quand la méthode a donné un bon résultat plusieurs mois de suite, la section **Programmé** (*Scheduled*) permet de lancer une tâche à date fixe. Ce n’est pas la première étape : on programme ce qui marche déjà.' },
    ] },
  ],
  donnees: [
    'Sur les offres individuelles, vos conversations peuvent servir à améliorer les modèles tant que le réglage de l’étape 1 est actif.',
    'Un fichier de clients réels contient des données personnelles. Retirez noms, e-mails et numéros avant de le joindre, et demandez l’accord de votre organisation.',
  ],
  blocages: [
    { q: 'Les accents du fichier s’affichent mal dans Excel.', a: 'Passez par Données, puis « À partir d’un fichier texte/CSV », et choisissez l’encodage UTF-8 et le séparateur point-virgule.' },
    { q: 'ChatGPT répond sans ouvrir le fichier.', a: 'Écrivez « Ouvre le fichier joint et cite la ligne 12 avant de répondre ». La ligne 12 du tableau (en-tête compris) est celle du 12 novembre : « Toujours rien reçu après dix jours ».' },
    { q: 'L’envoi de fichier est refusé.', a: 'L’offre gratuite limite le nombre d’envois. Le fichier est petit : ouvrez-le et collez son contenu dans le message.' },
  ],
  suite: ['tableurs-et-chiffres', 'verifier-une-reponse', 'choisir-son-outil'],
  sources: [
    { label: 'OpenAI, premiers pas avec ChatGPT', url: 'https://learn.chatgpt.com/docs/get-started-with-chatgpt' },
    { label: 'OpenAI, projets et conversations', url: 'https://learn.chatgpt.com/docs/projects' },
    { label: 'OpenAI, tâches programmées', url: 'https://learn.chatgpt.com/docs/automations' },
    { label: 'OpenAI, gestion des données', url: 'https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt' },
  ],
  controle: 'Fonctions relevées dans la documentation d’OpenAI. Les résultats du corrigé ont été calculés à partir du fichier, sans IA.',
  updated: '2027-01-02',
};
