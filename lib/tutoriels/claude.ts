import type { Tutoriel } from './types';

export const claude: Tutoriel = {
  slug: 'claude', outil: 'Claude', editeur: 'Anthropic', famille: 'assistants',
  titre: 'Créer un projet Claude qui rédige vos comptes rendus',
  seoTitle: 'Tutoriel Claude : créer son premier projet',
  seoDescription: 'Apprendre Claude en créant un projet qui transforme vos notes en compte rendu : réglages, consignes à copier, notes d’essai et contrôle du résultat.',
  resume: 'À la fin, vous collez des notes en vrac et Claude rend un compte rendu dans votre format, sans inventer ce qui manque.',
  minutes: 25,
  acces: 'Compte gratuit',
  besoin: ['Un navigateur et une adresse e-mail', 'Un compte Claude gratuit, sur claude.ai. L’offre gratuite permet de créer jusqu’à cinq projets ; l’usage y est limité par tranches de cinq heures et par semaine.'],
  etapes: [
    { titre: 'Régler vos données avant de commencer', blocks: [
      { t: 'list', ordered: true, items: [
        'Ouvrez **claude.ai** et créez votre compte.',
        'Cliquez sur votre nom ou vos initiales, puis **Settings** (Paramètres), puis **Privacy** (Confidentialité).',
        'Désactivez **Help Improve our AI models** si vous ne voulez pas que vos nouvelles conversations servent à entraîner les modèles.',
      ] },
      { t: 'p', text: 'Ce réglage vaut pour les offres individuelles. Selon la langue de votre compte, les menus s’affichent en français ou en anglais.' },
    ] },
    { titre: 'Faire un premier essai, sans consigne', blocks: [
      { t: 'p', text: 'Commencez par une demande volontairement courte. Elle servira de point de comparaison.' },
      { t: 'prompt', title: 'À coller dans une nouvelle conversation', text: 'Fais un compte rendu de ces notes :\n\nréu mardi, Samira, Paul, Inès\n- portes ouvertes le 14 mars, salle ok (Paul a confirmé)\n- traiteur : deux devis reçus, 640 et 710, on prend le moins cher\n- affiches : Inès envoie la maquette vendredi ??\n- budget total pas encore validé\n- parking à voir avec la mairie' },
      { t: 'p', text: 'Regardez ce que Claude a fait du « ?? » et du parking, qui n’a pas de responsable. C’est là que les comptes rendus dérapent : une hypothèse devient une décision.' },
    ] },
    { titre: 'Créer le projet', blocks: [
      { t: 'p', text: 'Un **projet** garde vos consignes et vos documents. Chaque conversation ouverte dedans les applique sans que vous ayez à les répéter.' },
      { t: 'list', ordered: true, items: [
        'Ouvrez **Projects** (Projets) dans la barre de gauche, ou l’adresse claude.ai/projects.',
        'Cliquez sur **+ New Project**. Nommez-le « Comptes rendus ». Si une option **Project coordinator** apparaît, désactivez-la : un projet classique suffit.',
        'Cliquez sur **Set project instructions**, collez les consignes ci-dessous, puis **Save instructions**.',
      ] },
      { t: 'prompt', title: 'Consignes du projet', text: 'Tu transformes des notes de réunion en compte rendu.\n\nFormat, toujours dans cet ordre :\n1. Objet, date, participants\n2. Décisions prises (une ligne chacune)\n3. Actions : tableau avec Action, Responsable, Échéance\n4. Points ouverts\n\nRègles :\n- N’utilise que les notes fournies.\n- Une information absente s’écrit « Non précisé ». Ne la devine jamais.\n- Un point marqué d’un « ? » ou sans accord explicite va dans Points ouverts, pas dans Décisions.\n- 250 mots au maximum, phrases courtes, pas de formule de politesse.\n\nTermine par « À confirmer : » et la liste des questions à poser aux participants.' },
    ] },
    { titre: 'Donner un exemple de votre format', blocks: [
      { t: 'p', text: 'Un bon exemple vaut dix consignes. Dans le panneau des connaissances du projet, à droite, cliquez sur **+** et ajoutez un compte rendu que vous jugez réussi, après en avoir retiré les noms et les informations sensibles.' },
      { t: 'prompt', title: 'Ligne à ajouter aux consignes', text: 'Le document « modele-compte-rendu » montre le ton et la mise en page attendus. Reprends sa forme, jamais son contenu.' },
    ] },
    { titre: 'Tester avec des notes difficiles', blocks: [
      { t: 'p', text: 'Ouvrez une conversation **dans le projet** et collez les mêmes notes qu’à l’étape 2, sans rien ajouter. Comparez point par point.' },
      { t: 'checklist', title: 'Le compte rendu est bon si…', instructions: 'Cochez en relisant le résultat à côté des notes.', items: [
        'Le traiteur à 640 figure dans les décisions',
        'La maquette d’Inès est dans les points ouverts ou les questions, pas dans les décisions',
        'Le responsable du parking est « Non précisé »',
        'Le budget n’est pas présenté comme validé',
        'Aucune date complète n’a été inventée pour « mardi » ou « vendredi »',
      ] },
      { t: 'callout', tone: 'tip', title: 'Un critère échoue ?', text: 'Ne corrigez pas le texte : corrigez la consigne du projet, puis recommencez dans une nouvelle conversation. L’erreur disparaîtra aussi des prochains comptes rendus.' },
    ] },
    { titre: 'Passer à vos propres notes', blocks: [
      { t: 'p', text: 'Reprenez les notes d’une réunion récente et peu sensible. Relisez le résultat avec une personne qui y était : elle verra en une minute ce qui manque.' },
      { t: 'prompt', title: 'Relance utile', text: 'Relis ton compte rendu en le comparant aux notes, ligne par ligne. Liste ce que tu as ajouté, interprété ou laissé de côté.' },
    ] },
  ],
  donnees: [
    'Sur les offres individuelles, le réglage **Help Improve our AI models** décide si vos nouvelles conversations servent à l’entraînement. Le couper ne retire pas ce qui a déjà servi à un entraînement commencé.',
    'Une conversation signalée par les contrôles de sécurité peut tout de même être utilisée pour améliorer ces contrôles.',
    'Au travail, demandez d’abord quel outil votre organisation autorise, et retirez les noms et les données sensibles des notes.',
  ],
  blocages: [
    { q: 'Je ne trouve pas les projets dans le menu.', a: 'L’interface de Claude évolue et deux versions coexistent. Ouvrez directement claude.ai/projects : l’adresse fonctionne dans les deux.' },
    { q: 'Claude oublie les consignes du projet.', a: 'Vérifiez que la conversation a bien été ouverte depuis la page du projet. Une conversation existante se déplace avec le menu « ··· » puis « Add to project ».' },
    { q: 'J’ai atteint la limite d’utilisation.', a: 'L’offre gratuite a un plafond toutes les cinq heures et un autre par semaine. Ouvrez une nouvelle conversation par réunion plutôt qu’un très long fil : chaque message y consomme moins.' },
  ],
  suite: ['reunions-comptes-rendus', 'creer-son-assistant', 'verifier-une-reponse'],
  sources: [
    { label: 'Claude, créer et gérer des projets', url: 'https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects' },
    { label: 'Claude, réglages de confidentialité', url: 'https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings' },
    { label: 'Claude, offres', url: 'https://claude.com/pricing' },
  ],
  controle: 'Menus et limites relevés dans l’aide officielle de Claude.',
  updated: '2027-01-02',
};
