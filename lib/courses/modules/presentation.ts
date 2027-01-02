import type { Module } from '../types';

/** T6 · Préparer une présentation. Tâche transverse. */
export const presentation: Module = {
  slug: 'preparer-une-presentation',
  code: 'T6',
  title: 'Préparer une présentation avec l’IA',
  minutes: 15,
  updated: '2026-12-28',
  summary: 'Partir du message à faire passer, construire un plan avec l’IA, puis garder pour vous ce qu’elle ne sait pas faire : choisir, assumer et dire.',
  objectives: [
    'Formuler le message principal et le public avant de demander un plan',
    'Obtenir un plan argumenté plutôt qu’une suite de diapositives génériques',
    'Répartir le contenu entre diapositives et notes de l’orateur',
    'Relire une présentation générée : chiffres, visuels, cohérence',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Leïla, responsable des ressources humaines dans une entreprise de 120 salariés',
      text: 'Leïla doit présenter en 15 minutes au comité de direction le bilan du télétravail après un an. Elle demande à un assistant « une présentation sur le télétravail ». Elle obtient douze diapositives correctes et interchangeables : avantages, inconvénients, chiffres nationaux, conclusion. Rien ne parle de son entreprise ni de la décision à prendre.',
    },
    { t: 'p', text: 'Une présentation réussie défend **un message** auprès d’**un public** pour obtenir **une décision ou une action**. L’IA ne connaît ni votre message ni votre public. Si vous ne les donnez pas, elle produit la présentation moyenne sur le sujet : propre, complète et sans prise.' },
    { t: 'h', text: 'Trois questions avant d’ouvrir l’outil' },
    { t: 'cards', items: [
      { title: 'Qui écoute ?', text: 'Ce que le public sait déjà, ce qui l’inquiète, le temps dont il dispose. Un comité de direction ne s’écoute pas comme une équipe.' },
      { title: 'Quel message ?', text: 'Une phrase que le public doit retenir. Exemple : « Le télétravail fonctionne, mais deux équipes ont besoin de règles plus claires. »' },
      { title: 'Quelle suite ?', text: 'La décision, l’accord ou l’action attendus à la fin : valider une charte, débloquer un budget, lancer un test.' },
    ] },
    { t: 'h', text: 'Voir faire : du sujet au plan' },
    {
      t: 'build', title: 'Du sujet au plan',
      base: 'Fais-moi une présentation sur le télétravail.',
      parts: [
        { label: 'Le public', text: 'Comité de direction, 15 minutes, 6 diapositives maximum.' },
        { label: 'Le message', text: 'Le dispositif fonctionne, mais deux équipes signalent des difficultés de coordination.' },
        { label: 'Les données', text: 'Enquête interne : 78 % de satisfaits. Ne crée aucun autre chiffre.' },
        { label: 'La suite', text: 'Objectif : faire valider une charte révisée.' },
      ],
      resultLabel: 'Le plan proposé',
      result: [
        { part: 0, before: '12 diapositives : définition, histoire, avantages, inconvénients…', after: '6 diapositives, un titre qui affirme une idée sur chacune' },
        { part: 2, before: 'Le télétravail en France : chiffres clés', after: 'Près de huit salariés sur dix sont satisfaits' },
        { part: 1, before: 'Avantages et inconvénients', after: 'Deux équipes ont besoin de règles plus claires' },
        { part: 3, before: 'Conclusion : un équilibre à trouver', after: 'Nous vous proposons de valider la charte révisée aujourd’hui' },
      ],
      caption: 'Exemple fictif. Lisez seulement les titres, à droite : avec les quatre précisions, ils racontent déjà toute l’histoire.',
    },
    { t: 'p', text: 'Le chiffre de 78 % vient ici de l’enquête interne de Leïla : c’est elle qui l’apporte. Une IA qui « complète » une présentation avec des statistiques nationales non sourcées vous expose devant votre public. Interdisez-le explicitement, et vérifiez.' },
    { t: 'callout', tone: 'tip', title: 'Des titres qui affirment', text: 'Remplacez les titres-étiquettes (« Résultats de l’enquête ») par des titres-phrases (« Huit salariés sur dix veulent garder le télétravail »). Si on ne lit que les titres, on doit comprendre l’argument. Demandez-le à l’IA, puis testez en ne lisant que les titres.' },
    {
      t: 'sort',
      title: 'Exercice 1 · Diapositive, notes ou rien ?',
      instructions: 'L’IA a produit beaucoup de contenu pour la présentation de Leïla. Rangez chaque élément.',
      columns: ['Sur la diapositive', 'Dans les notes de l’orateur', 'À retirer'],
      items: [
        { text: 'Le titre « Huit salariés sur dix veulent garder le télétravail »', col: 0, why: 'Un titre-phrase porte le message : il va à l’écran.' },
        { text: 'Un graphique simple des résultats de l’enquête interne', col: 0, why: 'Une donnée visuelle, issue d’une source que Leïla maîtrise.' },
        { text: 'Le détail de la méthode de l’enquête (dates, nombre de répondants)', col: 1, why: 'Utile si on vous le demande ; à l’écran, il alourdit. Une mention courte de la source peut figurer en bas de diapositive.' },
        { text: 'Trois paragraphes de texte sur l’histoire du télétravail en France', col: 2, why: 'Hors sujet pour un comité qui doit décider : à supprimer.' },
        { text: 'Une statistique nationale sans source ajoutée par l’IA', col: 2, why: 'Sans source vérifiée, elle n’a pas sa place. Si elle est utile, retrouvez-la chez l’organisme qui la produit.' },
        { text: 'Les exemples concrets de difficultés remontés par les deux équipes', col: 1, why: 'Ce que vous direz à l’oral pour illustrer ; à l’écran, un mot-clé suffit.' },
        { text: 'La proposition à valider, en une phrase', col: 0, why: 'La décision attendue doit être visible, en général sur la dernière diapositive.' },
      ],
    },
    { t: 'h', text: 'Générer les diapositives : utile, mais à relire' },
    { t: 'p', text: 'Les logiciels de présentation intègrent un assistant (Copilot dans PowerPoint, Gemini dans Google Slides) capable de créer des diapositives à partir d’un plan ou d’un document. C’est un gain de temps réel pour la mise en forme. Relisez quatre points :' },
    { t: 'list', ordered: true, items: [
      '**Les chiffres** : chacun doit venir de vos documents ou d’une source que vous avez ouverte.',
      '**Les visuels** : une image générée ou proposée doit être libre de droits et appropriée ; elle ne doit pas représenter de fausses personnes ou de faux lieux comme s’ils étaient réels.',
      '**La densité** : une idée par diapositive, peu de texte, une taille de police lisible au fond de la salle.',
      '**Votre voix** : les formules toutes faites (« Dans un monde en constante évolution… ») se remplacent par vos mots.',
    ] },
    {
      t: 'rewrite',
      title: 'Exercice 2 · Rédigez la demande de plan',
      instructions: 'Vous présentez dans dix jours, en 10 minutes, à l’équipe d’un service partenaire, un nouveau circuit de traitement des demandes qui réduit les délais. Écrivez la demande que vous feriez à l’IA pour obtenir un plan.',
      criteria: [
        { label: 'Préciser le public et la durée', keywords: ['minutes', 'équipe', 'partenaire', 'public', 'service'] },
        { label: 'Énoncer le message principal', keywords: ['message', 'délai', 'réduit', 'retenir', 'idée'] },
        { label: 'Dire ce qu’on attend du public à la fin', keywords: ['objectif', 'adhé', 'valid', 'action', 'décision', 'appliquer', 'obtenir'] },
        { label: 'Fixer le format (nombre de diapositives, titres-phrases)', keywords: ['diapositive', 'slide', 'titre', 'plan en'] },
        { label: 'Interdire d’inventer des chiffres', keywords: ['invente', 'chiffre', 'donnée', 'seulement', 'uniquement'] },
      ],
      model: 'Je présente dans dix jours, en 10 minutes, à l’équipe d’un service partenaire, notre nouveau circuit de traitement des demandes. Message à retenir : le circuit réduit le délai de traitement de 15 à 8 jours, à condition que les dossiers transmis soient complets. Objectif : que l’équipe adopte la nouvelle fiche de transmission dès le mois prochain. Propose un plan en 5 diapositives maximum, avec pour chacune un titre-phrase, le contenu à afficher et ce que je dois dire à l’oral. N’ajoute aucun chiffre en dehors de ceux que je donne.',
    },
    { t: 'keypoints', items: [
      'Donnez à l’IA un message, un public et une décision attendue, pas seulement un sujet.',
      'Demandez des titres-phrases : les titres seuls doivent raconter l’argument.',
      'Peu de texte à l’écran, le détail dans les notes de l’orateur.',
      'Aucun chiffre sans source que vous maîtrisez ; relisez visuels, densité et ton avant de présenter.',
    ] },
  ],
  quiz: [
    { q: 'Que faut-il donner en priorité à l’IA pour obtenir un plan utile ?', options: ['Le nombre de diapositives souhaité', 'Le message principal, le public et la décision attendue', 'Le modèle graphique de l’entreprise'], answer: 1, explain: 'Sans message ni public, l’IA produit une présentation générique sur le sujet.' },
    { q: 'Quel titre de diapositive est le plus efficace ?', options: ['« Résultats de l’enquête »', '« Partie 2 »', '« Huit salariés sur dix veulent garder le télétravail »'], answer: 2, explain: 'Un titre-phrase transmet le message même si on ne lit que lui.' },
    { q: 'L’assistant a ajouté une statistique nationale sans source sur une diapositive. Que faites-vous ?', options: ['Je la retire, ou je la remplace par un chiffre retrouvé chez l’organisme qui le produit', 'Je la garde, elle renforce l’argument', 'Je lui demande de confirmer et je la garde'], answer: 0, explain: 'Un chiffre non vérifié peut être faux ou périmé ; devant un public, c’est votre crédibilité qui est en jeu.' },
  ],
};
