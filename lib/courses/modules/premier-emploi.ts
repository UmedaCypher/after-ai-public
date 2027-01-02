import type { Module } from '../types';

/** C6 · Premier emploi : se démarquer. Pour les jeunes diplômés et les publics des missions locales. */
export const premierEmploi: Module = {
  slug: 'premier-emploi-se-demarquer',
  code: 'C6',
  title: 'Premier emploi : se démarquer',
  minutes: 12,
  updated: '2026-12-28',
  summary: 'Quand les tâches de début de carrière s’automatisent, ce qui fait la différence pour décrocher un premier poste : des preuves, du jugement et un usage honnête de l’IA.',
  objectives: [
    'Comprendre pourquoi l’entrée dans l’emploi change dans les métiers exposés à l’IA',
    'Remplacer une candidature générique par des preuves concrètes',
    'Parler de son usage de l’IA en entretien avec honnêteté et précision',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Inès, 22 ans, titulaire d’un BTS communication, accompagnée par une mission locale',
      text: 'Inès a envoyé une quarantaine de candidatures pour des postes d’assistante communication. Elle n’a obtenu que deux entretiens. Ses lettres, rédigées avec un assistant IA, sont propres et bien tournées. Son conseiller remarque qu’elles ressemblent beaucoup à celles des autres candidats.',
    },
    { t: 'p', text: 'Beaucoup de premiers postes reposaient sur des tâches simples : premières versions de textes, recherches, mises en forme, synthèses. Ce sont justement celles que l’IA accélère le plus. Le premier emploi ne disparaît pas, mais **l’employeur attend davantage, plus tôt**.' },
    { t: 'callout', tone: 'info', title: 'Ce que montrent les données', text: 'Aux États-Unis, des chercheurs de Stanford (mise à jour d’août 2026) observent que l’emploi des 22-25 ans dans les métiers les plus exposés à l’IA se situe environ 19 % en dessous de celui des jeunes des métiers peu exposés. L’écart vient surtout d’embauches moins nombreuses, et il n’apparaît pas chez les salariés expérimentés. Ces résultats sont descriptifs et portent sur un autre pays : ils signalent une tendance à prendre au sérieux, pas une fatalité.' },
    { t: 'h', text: 'Ce qui fait la différence' },
    { t: 'cards', items: [
      { title: 'Des preuves plutôt que des promesses', text: 'Un projet réalisé, un stage décrit avec des résultats, un portfolio, une mission bénévole. Un recruteur croit ce qu’il peut voir.' },
      { title: 'Du jugement', text: 'Savoir dire pourquoi vous avez fait un choix, repérer une erreur, poser la bonne question. C’est ce que l’IA ne fournit pas à votre place.' },
      { title: 'Un usage maîtrisé de l’IA', text: 'Montrer que vous savez vous en servir pour gagner du temps, et surtout que vous vérifiez ce qu’elle produit.' },
      { title: 'La relation', text: 'Travailler en équipe, accueillir un public, tenir un engagement. Les employeurs interrogés par le Forum économique mondial (2025) placent l’empathie et l’écoute active parmi les dix compétences clés.' },
    ] },
    { t: 'p', text: '« Dynamique et passionnée par la communication, je souhaite relever de nouveaux défis » : des centaines de lettres commencent ainsi. Celle-ci ne demande pas plus de talent, seulement des faits.' },
    {
      t: 'anatomy', title: 'La lettre d’Inès, réécrite',
      segments: [
        { text: 'Pendant mon stage dans une association de quartier, j’ai relancé leur page Instagram :', label: 'Un fait vrai', note: 'Un lieu, une mission. Personne d’autre ne peut écrire cette phrase.' },
        { text: 'douze publications en deux mois, et le nombre d’inscrits à leur fête annuelle a doublé.', label: 'Un résultat', note: 'Mesurable et modeste. Inès peut montrer la page et raconter comment.' },
        { text: 'J’ai utilisé un assistant IA pour proposer des idées de visuels,', label: 'Un usage assumé de l’IA', note: 'Elle dit à quoi l’outil a servi. C’est un atout, pas un aveu.' },
        { text: 'mais les textes, je les ai écrits avec les bénévoles.', label: 'Son rôle exact', note: 'Ce qu’elle a fait elle-même, et avec qui. C’est ce que l’IA ne peut pas inventer sans que cela se voie en entretien.' },
      ],
      caption: 'Exemple fictif.',
    },
    { t: 'prompt', title: 'Préparer un entretien avec un assistant', text: 'Je postule à ce poste : [coller l’annonce, sans le nom de l’entreprise si vous préférez].\nVoici mes expériences : [stage, projets, bénévolat, emplois étudiants].\n1. Pose-moi, une par une, cinq questions qu’un recruteur pourrait me poser pour ce poste.\n2. Après chacune de mes réponses, dis-moi ce qui manque : un exemple concret, un résultat, mon rôle exact.\nNe rédige pas les réponses à ma place.' },
    {
      t: 'scenario',
      title: 'Exercice · L’entretien d’Inès',
      start: 'debut',
      steps: {
        debut: {
          text: 'Inès décroche un entretien dans une agence de communication. La recruteuse lit sa lettre, sourit et demande : « Vous l’avez écrite avec ChatGPT ? » Que répond Inès ?',
          choices: [
            { label: '« Non, je l’ai écrite toute seule. »', next: 'mensonge', feedback: 'Si ce n’est pas vrai, la suite de l’entretien risque de le montrer, et la confiance est perdue.' },
            { label: '« J’ai fait un premier jet avec un assistant, puis je l’ai réécrite avec mes exemples. Le passage sur l’association, c’est entièrement moi. »', next: 'honnete', feedback: 'Honnête et précis : Inès montre qu’elle sait utiliser l’outil et qu’elle garde la main sur le fond.', good: true },
            { label: '« Tout le monde fait ça aujourd’hui. »', next: 'esquive', feedback: 'Vrai peut-être, mais cela n’apprend rien sur Inès. La question était une occasion de se distinguer.' },
          ],
        },
        honnete: {
          text: 'La recruteuse enchaîne : « Justement, si je vous demande demain un article pour notre blog, comment vous y prenez-vous ? »',
          choices: [
            { label: '« Je le fais générer par l’IA, c’est plus rapide. »', next: 'fin-faible', feedback: 'La rapidité seule ne la distingue pas : n’importe qui peut le faire. Que devient la vérification ?' },
            { label: '« Je commence par vous demander le public visé et le message. Je peux m’aider d’un assistant pour le plan, puis j’écris, je vérifie chaque chiffre et je vous soumets une version. »', next: 'fin-ok', feedback: 'Exactement : Inès décrit une méthode, avec ses responsabilités à elle.', good: true },
          ],
        },
        mensonge: { text: 'Plus tard, la recruteuse demande de commenter une formule de la lettre qu’Inès ne sait pas expliquer. L’entretien se tend. Recommencez pour trouver un meilleur chemin.' },
        esquive: { text: 'La recruteuse note une réponse évasive et passe à autre chose. Inès a manqué l’occasion de montrer sa méthode. Recommencez pour trouver un meilleur chemin.' },
        'fin-faible': { text: 'La recruteuse reste sur sa faim : elle cherche quelqu’un qui apporte un regard, pas seulement un outil. Recommencez pour trouver un meilleur chemin.' },
        'fin-ok': { text: 'La recruteuse retient une candidate qui sait se servir de l’IA sans s’abriter derrière. Inès est convoquée pour un second entretien.' },
      },
    },
    { t: 'callout', tone: 'tip', title: 'Se faire accompagner', text: 'Les missions locales accompagnent les jeunes de 16 à 25 ans sortis du système scolaire : conseiller référent, aide à l’orientation et à la recherche d’emploi, ateliers collectifs, immersions professionnelles (info.gouv.fr, 2026). Montrez vos candidatures à votre conseiller avant de les envoyer.' },
    { t: 'keypoints', items: [
      'Les tâches simples de début de carrière s’automatisent : l’employeur attend davantage, plus tôt.',
      'Une candidature se démarque par un fait vrai, un résultat et votre rôle exact.',
      'En entretien, dire comment vous utilisez l’IA, et comment vous vérifiez, est un atout.',
      'Utilisez l’IA pour vous entraîner, pas pour écrire des réponses que vous ne sauriez pas défendre.',
    ] },
  ],
  quiz: [
    { q: 'Pourquoi l’entrée dans l’emploi devient-elle plus exigeante dans les métiers exposés à l’IA ?', options: ['Parce que les tâches simples confiées aux débutants sont celles que l’IA accélère le plus', 'Parce que les entreprises n’embauchent plus de jeunes du tout', 'Parce que les diplômes ne comptent plus'], answer: 0, explain: 'Les premiers postes reposaient souvent sur des tâches simples. L’employeur attend désormais plus de jugement dès le départ, ce qui ne signifie pas qu’il n’embauche plus.' },
    { q: 'Un recruteur vous demande si vous avez utilisé l’IA pour votre lettre. Quelle réponse est la plus solide ?', options: ['Nier, pour ne pas paraître paresseux', 'Expliquer honnêtement ce que l’outil a fait et ce que vous avez apporté', 'Répondre que tout le monde le fait'], answer: 1, explain: 'La transparence, précise, montre à la fois une compétence et votre capacité à garder la main sur le fond.' },
    { q: 'Quel élément rend une candidature la plus convaincante ?', options: ['Des adjectifs forts : dynamique, motivé, passionné', 'Une lettre longue et très bien tournée', 'Un exemple vrai, avec un résultat et votre rôle exact'], answer: 2, explain: 'Un fait vérifiable distingue une candidature ; les formules se ressemblent toutes, surtout quand elles sont générées.' },
  ],
};
