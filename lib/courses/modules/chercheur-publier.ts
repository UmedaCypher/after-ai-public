import type { Module } from '../types';

/** A16 · Chercheur : écrire, évaluer et répondre avec l'IA. Règles des revues et de l'ANR : revue trimestrielle. */
export const chercheurPublier: Module = {
  slug: 'chercheur-ecrire-et-evaluer',
  code: 'A16',
  title: 'Chercheur : écrire un article, évaluer celui des autres, et rester irréprochable',
  minutes: 30,
  updated: '2027-01-02',
  summary: 'Vérifier une bibliographie ligne à ligne, faire critiquer son manuscrit, connaître les règles de l’ICMJE et de l’ANR, et répondre aux relecteurs.',
  objectives: [
    'Contrôler qu’une référence existe et qu’elle soutient la phrase qui la cite',
    'Utiliser un assistant comme relecteur exigeant avant la soumission',
    'Distinguer ce qui est permis à un auteur, à un relecteur et à un évaluateur de projet',
    'Rédiger une déclaration d’usage précise',
  ],
  blocks: [
    { t: 'situation', who: 'Hélène, maîtresse de conférences en sciences de l’environnement', text: 'Le manuscrit part ce soir. Un coauteur a « complété la bibliographie » avec un assistant. Hélène vérifie une référence au hasard : les auteurs existent, la revue aussi, le DOI fonctionne… et mène à un article sur un autre sujet. Elle en vérifie dix. Deux n’existent pas, et une troisième dit le contraire de la phrase qu’elle appuie.' },
    { t: 'p', text: 'Ce cas n’a rien d’exceptionnel. Une étude parue dans *Nature* en 2026, portant sur 5,5 millions d’articles et prépublications (arXiv, bioRxiv, SSRN, PubMed Central), estime à **plus de 100 000** les références inventées pour la seule année 2025. Une autre analyse en a trouvé cent dans **53 articles acceptés** à la conférence NeurIPS 2025, relus chacun par trois à cinq experts. L’évaluation par les pairs ne les arrête pas.' },
    { t: 'h', text: 'Contrôler une bibliographie' },
    { t: 'p', text: 'Il y a trois questions, et l’existence n’est que la première. Dans l’étude sur NeurIPS, les deux tiers des références fautives étaient entièrement fabriquées ; les autres mélangeaient du vrai et du faux, par exemple un vrai article avec de mauvais auteurs, ou un identifiant valide détourné.' },
    { t: 'table', title: 'Les trois niveaux de contrôle', head: ['Niveau', 'Question', 'Comment', 'Peut-on déléguer ?'], rows: [
      ['Existence', 'Cet article existe-t-il ?', 'Ouvrir le DOI, comparer titre, auteurs, année', 'En partie : un script interroge Crossref'],
      ['Identité', 'Est-ce bien celui-là ?', 'Comparer la notice à celle de votre gestionnaire', 'En partie, en relisant les écarts'],
      ['Appui', 'Dit-il ce que ma phrase affirme ?', 'Lire le passage et noter la page', 'Non : c’est votre métier d’auteur'],
    ] },
    { t: 'list', items: [
      'Ne laissez entrer une référence dans le manuscrit **que par votre gestionnaire** (Zotero, par exemple), à partir du DOI ou de la notice d’éditeur.',
      'Gardez une note par citation : la phrase de l’article, la page, et ce qu’elle appuie chez vous.',
      'Un assistant qui « retrouve la source » d’une phrase écrite avant elle inverse la logique. Cherchez l’article, lisez-le, écrivez ensuite.',
    ] },
    { t: 'prompt', title: 'Demande · La citation appuie-t-elle la phrase ?', text: 'Voici une phrase de mon manuscrit et le PDF de l’article qu’elle cite.\n1. Copie mot à mot le passage de l’article le plus proche de ma phrase, avec sa page.\n2. Compare : population, lieu, grandeur mesurée, sens de l’effet, degré de certitude.\n3. Conclus par : appuie, appuie en partie, n’appuie pas, ou contredit.\n4. Si « en partie », dis ce que ma phrase affirme de trop.\nSi le passage n’existe pas, écris « aucun passage ». Ne reformule pas ma phrase.' },
    { t: 'compare', bad: { label: 'Ce que dit le manuscrit', text: 'Le couvert végétal réduit l’érosion des sols de 60 % [12].' }, good: { label: 'Ce que dit l’article 12', text: 'Sur trois parcelles en pente forte, le couvert végétal a réduit l’érosion de 20 à 60 % selon la saison.' } },
    { t: 'p', text: 'La référence existe, le chiffre aussi, et la phrase est fausse. C’est l’erreur la plus répandue, et la seule qu’aucun script ne verra. Notez qu’elle existait bien avant l’IA : l’assistant la rend seulement plus rapide à commettre et plus rapide à trouver.' },
    { t: 'h', text: 'Un relecteur avant les relecteurs' },
    { t: 'p', text: 'Ne demandez pas « améliore mon article » : vous obtiendrez une prose plus lisse et des affirmations plus fortes. Demandez une **critique**, avec un rôle précis, puis corrigez vous-même. Avant d’envoyer un manuscrit non publié à un outil, vérifiez qu’il est validé par votre établissement et que vos coauteurs sont d’accord.' },
    { t: 'prompt', title: 'Demande · Rapport de relecture sévère', text: 'Tu es relecteur pour une revue de mon domaine. Tu cherches à comprendre ce qui ferait refuser ce manuscrit.\n1. En trois phrases, ce que l’article prétend montrer.\n2. Les trois objections les plus graves, chacune avec la ligne concernée et ce qui la lèverait (analyse, contrôle, nuance).\n3. Chaque phrase de la discussion qui dépasse les résultats, avec le tableau ou la figure correspondante.\n4. Les explications concurrentes non discutées.\nNe commente pas le style. N’invente pas de référence : si un travail te semble manquer, décris le thème à chercher.\nTermine par la question la plus embarrassante à poser en conférence.' },
    { t: 'h', text: 'Qui a le droit de faire quoi ?' },
    { t: 'p', text: 'Les règles dépendent de votre rôle du moment. Le même chercheur peut faire relire son propre article par un outil le matin, et commettre une faute grave en y déposant celui d’un confrère l’après-midi.' },
    { t: 'table', title: 'Selon votre rôle', head: ['Rôle', 'Permis', 'Interdit ou exclu', 'À déclarer'], rows: [
      ['Auteur (ICMJE)', 'Aide à l’écriture et à l’analyse, sous votre responsabilité', 'Citer l’IA comme autrice', 'L’outil et l’usage'],
      ['Relecteur de revue (ICMJE)', 'Ce que la revue autorise', 'Déposer le manuscrit dans un outil où la confidentialité n’est pas assurée, sans accord explicite des auteurs', 'L’outil et l’usage, à toute étape'],
      ['Déposant à l’ANR', 'Aide à la rédaction, à l’état de l’art, à l’idéation', 'IA auteur ou coauteur', 'L’usage, en distinguant ces trois cas'],
      ['Évaluateur pour l’ANR', 'Traduction, aide à la rédaction, recherche d’informations avec une IA « de confiance » et souveraine', 'Déposer une proposition dans une IA publique ; faire évaluer ou résumer le projet à votre place', 'Selon la charte'],
    ], note: 'Sources : recommandations de l’ICMJE ; charte de l’ANR sur l’IA du 10 juin 2026, qui précise qu’elle pourra évoluer. Vérifiez aussi les instructions de la revue visée.' },
    { t: 'callout', tone: 'info', title: 'Ce que l’ANR fait de votre déclaration', text: 'Selon la charte, l’information donnée par les déposants n’est pas transmise aux évaluateurs. Elle sert à suivre les pratiques. Déclarer honnêtement ne pénalise donc pas votre dossier devant le comité.' },
    { t: 'sort', title: 'Exercice 1 · Permis ou non ?', instructions: 'Appliquez le tableau à la semaine d’Hélène.', columns: ['Permis', 'Permis si déclaré', 'À ne pas faire'], items: [
      { text: 'Faire corriger l’anglais de son article par un assistant', col: 1, why: 'Aide à la rédaction : déclarez l’outil et l’usage, selon les consignes de la revue.' },
      { text: 'Coller un manuscrit reçu pour évaluation dans un assistant grand public, pour en tirer un résumé', col: 2, why: 'Rupture de confidentialité : le texte appartient à des auteurs qui n’ont pas donné leur accord.' },
      { text: 'Demander à un assistant d’expliquer un test statistique, sans citer le manuscrit évalué', col: 0, why: 'Aucune information confidentielle ne sort. Selon la revue, mentionnez-le si cela a nourri votre rapport.' },
      { text: 'Faire rédiger par une IA l’avis sur un projet ANR, puis le relire', col: 2, why: 'La charte exclut que l’IA évalue tout ou partie de la proposition.' },
      { text: 'Utiliser un assistant pour structurer l’état de l’art de son propre projet ANR', col: 1, why: 'Cas prévu par la charte, à déclarer. Chaque référence reste à lire.' },
    ] },
    { t: 'h', text: 'Déclarer sans formule creuse' },
    { t: 'rewrite', title: 'Exercice 2 · La déclaration d’usage', instructions: 'Hélène a utilisé un assistant pour corriger l’anglais et pour critiquer la discussion. L’analyse statistique a été écrite avec l’aide d’un assistant de code, puis relue par un coauteur. Réécrivez la déclaration.', start: 'Les auteurs ont utilisé l’IA pour améliorer la qualité du manuscrit et assument l’entière responsabilité du contenu.', criteria: [
      { label: 'Nom de l’outil et version ou période', keywords: ['version', 'modèle', '[outil', '2026', '2027'] },
      { label: 'Usages précis, partie par partie', keywords: ['anglais', 'langue', 'discussion', 'analyse', 'code', 'script'] },
      { label: 'Vérification faite, et par qui', keywords: ['relu', 'vérifié', 'coauteur', 'initiales', 'exécuté'] },
      { label: 'Ce qui n’a pas été confié à l’IA', keywords: ['aucune', 'n’a pas', 'ni ', 'sans'] },
    ], model: 'Les auteurs ont utilisé [outil, version] entre novembre 2026 et janvier 2027 pour corriger la langue de l’ensemble du texte et pour relever des objections à la discussion ; les modifications ont été rédigées par les auteurs. Le script d’analyse a été écrit avec [assistant de code, version], puis relu et exécuté de façon indépendante par un coauteur ; il est disponible dans le dépôt. Aucune référence, donnée ni figure n’a été générée par IA. Les auteurs répondent de l’ensemble du contenu.' },
    { t: 'h', text: 'Répondre aux relecteurs' },
    { t: 'p', text: 'Ici, l’assistant excelle dans un rôle modeste : découper. Trois rapports emmêlés deviennent une liste de demandes distinctes, regroupées par thème, avec les contradictions entre relecteurs. La réponse sur le fond reste la vôtre. Un assistant tend à tout accepter, et à promettre des analyses que vous n’avez pas faites.' },
    { t: 'scenario', title: 'Exercice 3 · Le relecteur n° 2', start: 'a', steps: {
      a: { text: 'Le relecteur 2 demande une analyse par saison. Vous n’avez que deux hivers de données. L’assistant rédige : « Nous remercions le relecteur et avons ajouté l’analyse demandée. »', choices: [
        { label: 'Garder la phrase et faire l’analyse plus tard', next: 'z', feedback: 'Vous affirmez une chose fausse à un éditeur.' },
        { label: 'Expliquer pourquoi deux hivers ne suffisent pas, et montrer les données brutes par saison', next: 'b', feedback: 'Un désaccord argumenté est une réponse recevable.', good: true },
      ] },
      b: { text: 'Le relecteur 1 demandait, lui, de raccourcir la section saisonnière. Que faites-vous de la contradiction ?', choices: [
        { label: 'La signaler à l’éditeur et proposer une annexe', next: 'c', feedback: 'Il arbitrera, et les deux relecteurs verront leur remarque traitée.', good: true },
        { label: 'Répondre à chacun séparément sans rien dire', next: 'z', feedback: 'Chaque relecteur lit en général l’ensemble des réponses.' },
      ] },
      c: { text: 'L’éditeur accepte l’annexe. L’article passe avec une phrase de plus sur les limites, et elle est vraie.' },
      z: { text: 'L’éditeur découvre l’écart et renvoie le manuscrit. Reprenez la situation.' },
    } },
    { t: 'keypoints', items: [
      'Existence, identité, appui : une référence se contrôle trois fois.',
      'On cite ce que l’on a lu, entré par le gestionnaire de références.',
      'Demandez des objections, pas des améliorations.',
      'Le manuscrit ou le projet d’un autre ne se dépose pas dans un outil public.',
      'Une bonne déclaration nomme l’outil, l’usage, la vérification et ce qui a été exclu.',
    ] },
  ],
  quiz: [
    { q: 'Le DOI d’une référence s’ouvre correctement. Que reste-t-il à vérifier ?', options: ['Rien, elle existe', 'Que c’est le bon article et qu’il appuie votre phrase', 'Le facteur d’impact de la revue'], answer: 1, explain: 'Un identifiant valide peut mener à un autre article, et un vrai article peut dire autre chose que votre phrase.' },
    { q: 'Vous évaluez un manuscrit et voulez un avis sur son anglais. Que faites-vous ?', options: ['Vous le collez dans votre assistant habituel', 'Vous n’en collez que la moitié', 'Vous consultez les règles de la revue, et ne déposez rien sans garantie de confidentialité ou accord des auteurs'], answer: 2, explain: 'C’est la position de l’ICMJE. Un extrait reste un texte confidentiel.' },
    { q: 'Que demande l’ANR à un déposant qui a utilisé une IA générative ?', options: ['De l’indiquer, en distinguant rédaction, état de l’art et idéation', 'De la citer comme coautrice', 'Rien, tant que le texte est relu'], answer: 0, explain: 'La charte du 10 juin 2026 prévoit cette déclaration. Elle n’est pas transmise aux évaluateurs.' },
    { q: 'Quel est le risque principal de « améliore ma discussion » ?', options: ['Un texte trop court', 'Des conclusions plus affirmatives que les résultats', 'Un changement de police'], answer: 1, explain: 'La fluidité s’obtient souvent en supprimant les réserves. Demandez plutôt les phrases qui dépassent les résultats.' },
  ],
};
