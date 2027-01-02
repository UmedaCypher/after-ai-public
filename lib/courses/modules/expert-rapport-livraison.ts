import type { Module } from '../types';
import { cloturerPy, livrerSh, presenterPy, rapportSh } from './expert-code/rapport';

/** E6 · Le rapport mensuel : PowerPoint, Drive, planification. Scripts exécutés le 2 janvier 2027. */
export const expertRapportLivraison: Module = {
  slug: 'expert-rapport-livraison',
  code: 'E6',
  title: 'Remplir le PowerPoint, le déposer et clôturer le mois',
  minutes: 30,
  updated: '2027-01-02',
  summary: 'Un modèle PowerPoint dont chaque zone porte un nom, un graphique qui reste modifiable, la livraison dans Drive, la planification et la clôture.',
  objectives: [
    'Préparer un modèle PowerPoint que la chaîne sait remplir',
    'Réunir les étapes en une commande qui s’arrête à la première erreur',
    'Lire et déposer les fichiers dans Google Drive sans donner de clé',
    'Planifier le passage et clôturer le mois après validation',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Inès, le 3 du mois à 8 h 10',
      text: 'Les chiffres sont justes et le commentaire est vérifié. Reste la partie que le comité voit. L’an dernier, un outil lui avait produit des diapositives sous forme d’images : impossible de corriger une virgule. Elle veut un vrai PowerPoint, à la charte de l’entreprise, dans lequel le directeur pourra encore changer un titre cinq minutes avant la réunion.',
    },
    {
      t: 'image',
      src: '/academie/expert/rapport-powerpoint.webp', width: 1734, height: 975,
      alt: 'Diapositive produite par la chaîne : titre, trois chiffres clés, trois commentaires et un graphique en barres qui compare novembre et décembre pour trois agences.',
      caption: 'La diapositive sortie de la chaîne pendant nos essais. Les textes se modifient et le graphique s’ouvre comme un graphique ordinaire. Données fictives. Le deuxième commentaire contient l’affirmation contestable du module précédent.',
    },
    { t: 'h', text: 'Préparer le modèle' },
    { t: 'p', text: 'Partez de votre présentation habituelle, à votre charte. Ne demandez pas à une IA de la dessiner. La seule préparation consiste à **donner un nom à chaque zone** que le script remplira.' },
    { t: 'list', ordered: true, items: [
      'Ouvrez la présentation et enregistrez-la sous le nom modele.pptx dans le dossier du projet.',
      'Affichez le volet Sélection : onglet Accueil, Organiser, Volet Sélection.',
      'Double-cliquez sur chaque élément de la liste pour le renommer : titre, periode, point_1, point_2, point_3, ca_total, evol_total, taux_marge.',
      'Insérez un graphique en barres à deux séries, mettez-le en forme, et nommez-le graphique_agences.',
      'Laissez un texte d’exemple dans chaque zone. Le script reprend la police, la taille et la couleur de ce texte.',
    ] },
    {
      t: 'table',
      title: 'Les noms attendus',
      head: ['Nom dans PowerPoint', 'Rempli par', 'Taille à prévoir'],
      rows: [
        ['titre', 'Le commentaire vérifié', '90 caractères'],
        ['periode', 'Le mois demandé', '« Septembre 2026 »'],
        ['point_1 à point_3', 'Le commentaire vérifié', '160 caractères chacun'],
        ['ca_total, evol_total, taux_marge', 'Le calcul', 'Le plus grand nombre que vous puissiez atteindre'],
        ['graphique_agences', 'Le calcul', 'Deux séries, trois agences'],
      ],
      note: 'Tout fait du calcul peut être affiché : nommez une zone evol_nantes et elle se remplira sans toucher au script.',
    },
    { t: 'code', title: 'presenter.py', text: presenterPy },
    { t: 'p', text: 'À la fin, le script compare les zones remplies aux zones attendues. Si quelqu’un a supprimé ou renommé une forme dans le modèle, il s’arrête et la nomme. Le fichier produit se termine par **a-valider** : son nom dit ce qu’il est. À côté, le fichier a-verifier rassemble les alertes du calcul et les questions du modèle, sous forme de liste à cocher.' },
    { t: 'callout', tone: 'warn', title: 'Trois surprises de PowerPoint', text: 'Une zone placée dans un **groupe** n’est pas trouvée : dégroupez-la. Une zone dont le texte d’exemple a été effacé fait échouer le script, faute de mise en forme à reprendre. Et le script ne mesure pas le rendu : après un changement de police, ouvrez le fichier pour vérifier que rien ne déborde.' },
    { t: 'h', text: 'Une seule commande' },
    { t: 'code', title: 'rapport.sh', text: rapportSh },
    { t: 'p', text: 'La ligne set -euo pipefail arrête la chaîne dès qu’une étape échoue. La ligne rm -rf sortie efface le passage précédent. Nous l’avons ajoutée après un essai parlant : la rédaction avait échoué, mais l’ancien PowerPoint était toujours dans le dossier, prêt à être envoyé au comité avec les chiffres de la veille.' },
    { t: 'h', text: 'Brancher Google Drive' },
    { t: 'p', text: 'Installez Google Drive pour ordinateur : le Drive apparaît comme un dossier de votre poste. Le script suivant y prend les classeurs, travaille en local, puis dépose le résultat. Marquez le dossier comme disponible hors connexion, sinon un fichier peut ne pas être encore téléchargé au moment de la lecture. L’emplacement exact varie selon le poste : sur macOS, faites glisser le dossier dans le Terminal pour lire son chemin.' },
    { t: 'code', title: 'livrer.sh', text: livrerSh },
    { t: 'code', title: 'Lancer le mois de décembre', text: 'DRIVE="$HOME/Mon Drive/Rapports" bash livrer.sh 2026-12' },
    {
      t: 'table',
      title: 'Drive : trois façons de faire',
      head: ['Méthode', 'Pour', 'Contre'],
      rows: [
        ['Dossier synchronisé, retenue ici', 'Aucune clé, vos droits habituels', 'Un ordinateur doit être allumé'],
        ['Nœuds Google Drive dans n8n', 'Tourne sans votre poste', 'n8n Cloud n’exécute pas ces scripts : il faut un serveur'],
        ['Connecteur Drive dans Claude', 'Pratique pour chercher ou lire un document', 'Peut refuser de modifier un fichier qu’il n’a pas créé, et passe par un modèle à chaque étape'],
      ],
      note: 'Nos essais portent sur un dossier local ordinaire, pas sur un vrai compte Drive.',
    },
    { t: 'h', text: 'Planifier le passage' },
    { t: 'p', text: 'Sous macOS ou Linux, cron suffit. Sans mois précisé, le script prend le mois écoulé. Sous Windows, le Planificateur de tâches peut lancer la commande dans WSL. Le passage a lieu un jour fixe, et il échoue proprement si une agence est en retard : c’est une bonne nouvelle, vous saurez laquelle.' },
    { t: 'code', title: 'crontab : le 3 du mois à 7 h 30', text: '30 7 3 * * cd "$HOME/rapport-mensuel" && DRIVE="$HOME/Mon Drive/Rapports" bash livrer.sh >> journal.txt 2>&1' },
    { t: 'callout', tone: 'tip', title: 'Les deux oublis de cron', text: 'Cron ne connaît ni votre clé d’API ni l’emplacement de vos programmes : indiquez-les en haut du fichier crontab. Et il ne prévient personne. Regardez journal.txt, ou ajoutez l’envoi d’un message en cas d’échec. Nous avons vérifié les scripts, pas cette planification sur votre système.' },
    {
      t: 'cards',
      items: [
        { title: 'Tâche planifiée dans le cloud de Claude Code', text: 'Elle tourne sans votre ordinateur, mais c’est un aperçu de recherche en janvier 2027. Tous vos connecteurs y sont inclus par défaut, elle agit sous votre identité, et un passage peut être marqué réussi alors qu’un outil manquait. Retirez les connecteurs inutiles et contrôlez le résultat, pas le statut.' },
        { title: 'Votre poste ou un petit serveur', text: 'Moins élégant, mais chaque étape laisse une trace, l’échec est franc et aucun agent n’a d’initiative. Pour un rapport de direction, c’est ce que nous conseillons.' },
      ],
    },
    { t: 'h', text: 'Valider, puis clôturer' },
    {
      t: 'flow',
      title: 'Le dernier quart d’heure',
      nodes: [
        { label: 'À valider', icon: 'document' },
        { label: 'Relecture', icon: 'humain', kind: 'humain' },
        { label: 'Comité', icon: 'envoi' },
        { label: 'Clôture', icon: 'valide' },
      ],
      steps: [
        { at: 0, text: 'Le fichier est dans Drive, avec le mois et la mention « a-valider ».' },
        { at: 1, text: 'Inès relit les mots, regarde les débordements, puis traite une à une les lignes du fichier a-verifier.', sample: '[ ] Question. Quelle activité explique la hausse de Nantes ?', gate: 'Le rapport est validé' },
        { at: 2, text: 'Elle l’enregistre sous son nom définitif et l’envoie elle-même.' },
        { at: 3, text: 'Elle clôture le mois. Décembre devient la base de comparaison de janvier.', sample: 'python3 cloturer.py 2026-12' },
      ],
      caption: 'La clôture vient après la validation. Elle engage le rapport du mois suivant.',
    },
    { t: 'code', title: 'cloturer.py', text: cloturerPy },
    { t: 'p', text: 'Le script refuse de clôturer deux fois le même mois, et refuse aussi si le dossier de sortie contient un autre mois. Si une agence corrige ses chiffres après coup, décidez d’une règle avec votre direction : publier un rectificatif, ou reporter la correction. Ne réécrivez pas l’historique en silence.' },
    {
      t: 'scenario',
      title: 'Exercice 1 · Le 3 janvier, 8 h 10',
      start: 'debut',
      steps: {
        debut: {
          text: 'Le journal indique « Rennes : fichier absent ». Le comité se réunit à 10 h. Que faites-vous ?',
          choices: [
            { label: 'Retirer Rennes du contrat pour débloquer la chaîne', next: 'faux', feedback: 'Le rapport sortira avec un total amputé d’un tiers, sans que rien l’indique.' },
            { label: 'Appeler Rennes, puis relancer la commande', next: 'recu', feedback: 'Oui. La chaîne a dit qui appeler, et la relancer prend une minute.', good: true },
          ],
        },
        faux: { text: 'À 10 h 20, le directeur demande pourquoi le groupe recule de 30 %. Recommencez.' },
        recu: {
          text: 'Le fichier arrive à 8 h 40. Le rapport sort, avec une alerte : Vente augmente de 46 % sur un mois. Ensuite ?',
          choices: [
            { label: 'Vérifier avec les agences avant d’envoyer', next: 'avoir', feedback: 'Oui. L’alerte est faite pour cela.', good: true },
            { label: 'Envoyer, puisque les contrôles sont passés', next: 'sansverif', feedback: 'Le contrôle dit que le fichier est bien formé, pas que l’activité est réelle.' },
          ],
        },
        sansverif: { text: 'Une facture avait été saisie deux fois avec deux dates différentes. Le comité a applaudi pour rien. Recommencez.' },
        avoir: {
          text: 'C’était une double saisie. Rennes corrige, vous relancez, le rapport est juste. À quel moment clôturez-vous décembre ?',
          choices: [
            { label: 'Tout de suite, pour ne pas oublier', next: 'tot', feedback: 'Si le comité demande une correction, l’historique sera déjà faux.' },
            { label: 'Après la validation du comité', next: 'fin', feedback: 'Oui, l’historique contient alors ce qui a été publié.', good: true },
          ],
        },
        tot: { text: 'Le comité corrige un chiffre à 10 h 30. L’historique contient l’ancien. Recommencez.' },
        fin: { text: 'Rapport juste, comité informé, mois clôturé. Il est 11 h, et vous avez votre journée.' },
      },
    },
    {
      t: 'checklist',
      title: 'Exercice 2 · Votre première édition',
      instructions: 'Faites tourner la chaîne en parallèle de votre méthode habituelle pendant deux mois.',
      items: [
        'Nommer les zones du modèle et produire un rapport avec des données fictives.',
        'Supprimer une zone exprès : le script doit la nommer et s’arrêter.',
        'Rejouer un mois déjà publié et comparer chaque chiffre.',
        'Chronométrer la relecture, seule part du travail qui reste manuelle.',
        'Ouvrir le fichier sur l’ordinateur de la salle de réunion, pour vérifier les polices.',
        'Écrire sur une page qui relance la chaîne en votre absence.',
      ],
    },
    { t: 'keypoints', items: [
      'Le modèle vient de votre charte. Le script remplit des zones nommées.',
      'Le graphique reste un vrai graphique, modifiable dans PowerPoint.',
      'On efface la sortie précédente avant chaque passage.',
      'Un dossier Drive synchronisé évite d’ouvrir un accès de plus.',
      'La clôture suit la validation, jamais l’inverse.',
    ] },
  ],
  quiz: [
    { q: 'Comment le script sait-il où écrire le titre ?', options: ['Il cherche le plus gros texte', 'Il cherche la forme nommée « titre » dans le volet Sélection', 'Il crée une nouvelle zone'], answer: 1, explain: 'Chaque zone à remplir porte un nom. Les autres ne sont pas touchées.' },
    { q: 'Pourquoi effacer le dossier sortie au début ?', options: ['Pour gagner de la place', 'Pour qu’un ancien rapport ne soit pas pris pour le nouveau après un échec', 'Parce que PowerPoint l’exige'], answer: 1, explain: 'Après un échec, aucun fichier ne doit ressembler à un résultat.' },
    { q: 'Quand lancer la clôture du mois ?', options: ['Dès que le fichier est produit', 'Après la validation du rapport', 'Au début du mois suivant, automatiquement'], answer: 1, explain: 'L’historique doit contenir les chiffres réellement publiés.' },
    { q: 'Une tâche cloud est marquée « réussie ». Que vérifier ?', options: ['Rien', 'Le fichier produit, car le statut peut cacher un outil manquant', 'Le prix de l’abonnement'], answer: 1, explain: 'Contrôlez le résultat attendu : le fichier existe, il porte le bon mois, ses chiffres concordent.' },
  ],
};
