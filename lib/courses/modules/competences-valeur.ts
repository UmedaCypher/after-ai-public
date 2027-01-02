import type { Module } from '../types';

/** C2 · Les compétences qui prennent de la valeur. Données du Forum économique mondial vérifiées le 28 décembre 2026. */
export const competencesValeur: Module = {
  slug: 'competences-qui-prennent-de-la-valeur',
  code: 'C2',
  title: 'Les compétences qui prennent de la valeur',
  minutes: 12,
  updated: '2026-12-28',
  summary: 'Quelles compétences les employeurs jugent de plus en plus importantes avec l’IA, et lesquelles vous avez déjà sans le savoir.',
  objectives: [
    'Connaître les compétences que les employeurs placent en tête pour 2030',
    'Distinguer ce que l’IA prend en charge facilement de ce qui reste humain',
    'Faire le point sur ses propres compétences, avec des exemples concrets',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Céline, 47 ans, gestionnaire administrative dans une entreprise de transport',
      text: 'Depuis que son service utilise un assistant IA pour les courriers et les tableaux de suivi, Céline a l’impression que « ce qu’elle sait faire ne vaut plus rien ». Sa conseillère lui propose plutôt de regarder ce que l’on attend d’elle aujourd’hui, et ce qu’elle fait déjà sans le nommer.',
    },
    { t: 'p', text: 'Quand une tâche devient facile à confier à une machine, la valeur se déplace vers ce qui l’entoure : **décider quoi demander, vérifier le résultat, gérer les cas difficiles, parler aux gens**. Les compétences qui prennent de la valeur sont souvent celles que l’on n’écrit pas sur un CV.' },
    { t: 'h', text: 'Ce que disent les employeurs' },
    { t: 'p', text: 'Dans le « Future of Jobs Report 2025 » du Forum économique mondial, la **pensée analytique** arrive en tête des compétences jugées essentielles : environ sept employeurs sur dix la citent. Suivent la **résilience, la flexibilité et l’agilité**, le leadership et l’influence, la **pensée créative**, la motivation et la connaissance de soi. L’**empathie et l’écoute active** figurent aussi parmi les dix premières.' },
    { t: 'p', text: 'Les compétences dont l’importance progresse le plus vite d’ici 2030 sont, selon le même rapport, l’**IA et les données**, les réseaux et la cybersécurité, et la **culture technologique**, suivies de la pensée créative, de la résilience et de la **curiosité et de l’apprentissage tout au long de la vie**.' },
    { t: 'callout', tone: 'info', title: 'À lire avec recul', text: 'Ces classements reposent sur une enquête auprès de grands employeurs dans le monde. Ils indiquent une tendance générale, pas les besoins exacts de votre bassin d’emploi. Croisez-les avec les offres réelles de votre secteur.' },
    { t: 'h', text: 'Quatre familles à renforcer' },
    { t: 'cards', items: [
      { title: 'Juger et vérifier', text: 'Analyser une situation, repérer une erreur, comparer des options. L’IA produit vite ; quelqu’un doit trier et trancher.' },
      { title: 'La relation humaine', text: 'Écouter, rassurer, négocier, expliquer une décision difficile. Le Forum économique mondial estime que l’IA générative ne peut pas se substituer aux compétences fondées sur l’interaction humaine, comme l’empathie et l’écoute active.' },
      { title: 'La culture technologique', text: 'Savoir utiliser les outils courants, dont les assistants IA, sans en être dépendant : formuler une demande, vérifier, protéger les données.' },
      { title: 'S’adapter et apprendre', text: 'Changer d’outil ou de procédure sans perdre pied, apprendre seul quelque chose de nouveau. C’est la compétence qui rend toutes les autres durables.' },
    ] },
    {
      t: 'sort',
      title: 'Exercice 1 · Où va la valeur ?',
      instructions: 'Voici des activités du poste de Céline. Rangez-les selon l’évolution probable de leur valeur.',
      columns: ['Valeur en hausse', 'Plus facilement confiée à l’IA'],
      items: [
        { text: 'Mettre en forme un courrier type', col: 1, why: 'Un assistant le fait en quelques secondes ; il reste à relire.' },
        { text: 'Calmer un client mécontent d’un retard de livraison', col: 0, why: 'Écoute, empathie, recherche de solution : c’est la relation humaine.' },
        { text: 'Repérer une incohérence dans un tableau de suivi généré automatiquement', col: 0, why: 'Juger et vérifier : plus il y a de contenus produits automatiquement, plus cette compétence compte.' },
        { text: 'Recopier des données d’un bon de livraison dans un tableur', col: 1, why: 'Saisie répétitive : déjà largement automatisable.' },
        { text: 'Expliquer une nouvelle procédure à un collègue réticent', col: 0, why: 'Pédagogie et influence : des compétences en hausse selon les employeurs.' },
        { text: 'Rédiger un premier résumé d’un long compte rendu', col: 1, why: 'Un premier jet est facile à obtenir ; vérifier qu’il est fidèle reste votre travail.' },
        { text: 'Proposer une meilleure organisation des tournées après un incident', col: 0, why: 'Pensée analytique et créative appliquée à une situation réelle.' },
      ],
    },
    { t: 'h', text: 'Nommer ce que vous savez faire' },
    { t: 'p', text: 'Beaucoup de personnes sous-estiment leurs compétences parce qu’elles les exercent « naturellement ». Un assistant IA peut aider à les mettre en mots, à partir d’exemples vrais que vous lui donnez.' },
    { t: 'prompt', title: 'Mettre en mots ses compétences', text: 'Voici trois situations réelles de mon travail : [décrire, sans nom de personne ni d’entreprise].\nPour chacune, indique les compétences que j’ai mobilisées, en utilisant des termes compréhensibles par un recruteur.\nN’ajoute aucune compétence que mes exemples ne montrent pas. Si un exemple est trop vague, pose-moi une question au lieu de deviner.' },
    {
      t: 'views', title: 'Le même poste, avant et après l’avoir raconté',
      labels: ['Sur son CV', 'Après ses exemples'],
      lines: [
        [{ a: 'Gestion administrative', b: 'Vérification des tableaux de suivi des livraisons' }],
        [{ a: 'Accueil téléphonique', b: 'Traitement des réclamations clients, une vingtaine par semaine' }],
        [{ a: '', b: 'Formation de deux collègues au nouvel outil de facturation' }],
      ],
      notes: ['Deux lignes que l’on retrouve sur des milliers de CV. Céline ne voit pas ce qu’elle pourrait ajouter.', 'Trois preuves : elle vérifie, elle gère des situations difficiles, elle apprend et transmet. Rien n’a été inventé, tout était dans ses exemples.'],
      caption: 'Exemple fictif. La troisième ligne n’existait pas : Céline n’avait jamais pensé que cela comptait.',
    },
    {
      t: 'checklist',
      title: 'Exercice 2 · Votre auto-évaluation',
      instructions: 'Cochez chaque affirmation pour laquelle vous pouvez donner un exemple précis tiré de votre expérience (travail, bénévolat, vie personnelle). Les cases vides indiquent vos priorités.',
      items: [
        'J’ai déjà repéré une erreur dans un document, un calcul ou une information avant qu’elle ne pose problème.',
        'J’ai déjà géré une personne mécontente ou inquiète et trouvé une issue.',
        'J’ai déjà expliqué quelque chose de compliqué à quelqu’un qui ne connaissait pas le sujet.',
        'J’ai déjà changé de façon de travailler (outil, procédure, équipe) en quelques semaines.',
        'J’ai déjà appris seul une compétence nouvelle (logiciel, langue, technique).',
        'J’ai déjà utilisé un assistant IA et vérifié sa réponse avant de m’en servir.',
        'J’ai déjà proposé une amélioration qui a été adoptée.',
      ],
    },
    { t: 'keypoints', items: [
      'Quand une tâche s’automatise, la valeur se déplace vers le jugement, la vérification et la relation.',
      'Les employeurs placent en tête la pensée analytique, l’adaptabilité, la créativité et la culture technologique.',
      'Une compétence se prouve par un exemple précis, pas par un mot-clé.',
      'L’IA peut aider à nommer vos compétences, à condition de partir de faits vrais.',
    ] },
  ],
  quiz: [
    { q: 'Selon le Forum économique mondial (2025), quelle compétence les employeurs jugent-ils le plus souvent essentielle ?', options: ['La saisie rapide', 'La pensée analytique', 'La maîtrise d’un logiciel précis'], answer: 1, explain: 'Environ sept employeurs sur dix la citent comme essentielle.' },
    { q: 'Pourquoi la capacité à vérifier prend-elle de la valeur ?', options: ['Parce que les contenus produits par l’IA doivent être contrôlés avant usage', 'Parce que l’IA ne fait jamais d’erreur', 'Parce que les employeurs n’utilisent plus d’outils numériques'], answer: 0, explain: 'Plus il y a de contenus produits automatiquement, plus il faut quelqu’un pour les relire, les corriger et en répondre.' },
    { q: 'Quelle formulation montre le mieux une compétence sur un CV ?', options: ['« Excellent relationnel »', '« Polyvalent et dynamique »', '« Traitement d’une vingtaine de réclamations clients par semaine »'], answer: 2, explain: 'Un fait précis et vérifiable convainc davantage qu’un adjectif.' },
  ],
};
