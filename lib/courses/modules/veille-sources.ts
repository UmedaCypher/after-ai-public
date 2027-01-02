import type { Module } from '../types';

/** T5 · Rechercher et faire de la veille avec des sources. Tâche transverse. */
export const veilleSources: Module = {
  slug: 'recherche-et-veille',
  code: 'T5',
  title: 'Rechercher et faire de la veille avec des sources',
  minutes: 15,
  updated: '2026-12-28',
  summary: 'Utiliser les assistants avec recherche web pour gagner du temps, tout en remontant aux sources primaires et en organisant une veille qui tient dans la durée.',
  objectives: [
    'Comprendre ce que fait un assistant quand il « cherche sur le web », et ses limites',
    'Distinguer source primaire, source secondaire et source à écarter',
    'Contrôler les citations d’une réponse en quelques minutes',
    'Mettre en place une veille simple avec des alertes et des sources officielles',
  ],
  blocks: [
    {
      t: 'situation',
      who: 'Mathieu, chargé d’affaires réglementaires dans une PME du numérique',
      text: 'Sa direction lui demande ce que le règlement européen sur l’intelligence artificielle change pour l’entreprise, et à quelle date. Mathieu interroge un assistant avec recherche web. La réponse arrive en vingt secondes, avec des numéros de sources entre crochets. Il hésite : peut-il la transmettre telle quelle ?',
    },
    { t: 'p', text: 'Un assistant avec recherche web lance des requêtes, lit quelques pages et rédige une synthèse en citant ce qu’il a lu. C’est un vrai progrès par rapport à un assistant qui répond de mémoire. Mais la citation ne garantit pas la fidélité : la source peut être secondaire, datée, mal comprise ou attribuée à la mauvaise phrase.' },
    {
      t: 'share', title: 'Cent réponses d’assistants sur l’actualité',
      groups: [
        { value: 45, label: 'comportent au moins un problème important', text: '**45 %** des réponses comportaient au moins un problème important.' },
        { value: 31, label: 'ont un problème sérieux de sources', text: '**31 %** avaient un problème sérieux de sources : citations absentes, trompeuses ou erronées. Un numéro entre crochets ne prouve donc rien tant que vous n’avez pas ouvert le lien.' },
      ],
      rest: 'Les autres points : aucun problème important relevé.',
      caption: 'Étude de l’Union européenne de radio-télévision (UER/EBU) et de la BBC, octobre 2025 : plus de 3 000 réponses de ChatGPT, Copilot, Gemini et Perplexity évaluées par 22 médias publics de 18 pays.',
    },
    { t: 'h', text: 'Remonter à la source primaire' },
    { t: 'p', text: 'La source primaire est le document d’origine : le texte publié au Journal officiel, la décision, la statistique de l’organisme qui la produit, le rapport lui-même. Pour le droit français, Légifrance ; pour le droit européen, EUR-Lex ; pour les chiffres, l’Insee, les services statistiques des ministères ou data.gouv.fr ; pour une entreprise, son propre site ou ses comptes publiés.' },
    {
      t: 'sort',
      title: 'Exercice 1 · Classez les sources',
      instructions: 'Mathieu a rassemblé ces documents. Rangez-les selon leur valeur pour sa note.',
      columns: ['Source primaire', 'Source secondaire, utile pour s’orienter', 'À écarter'],
      items: [
        { text: 'Le texte du règlement (UE) 2024/1689 sur EUR-Lex', col: 0, why: 'C’est le texte officiel, dans sa version publiée au Journal officiel de l’Union européenne.' },
        { text: 'Une page de la Commission européenne présentant le calendrier d’application', col: 0, why: 'L’institution qui porte le texte : une source officielle, à dater.' },
        { text: 'L’analyse d’un cabinet d’avocats publiée cette année', col: 1, why: 'Utile pour comprendre et repérer les points clés, mais chaque date se confirme dans le texte officiel.' },
        { text: 'Un article de presse spécialisée qui résume le texte', col: 1, why: 'Bon point d’entrée, mais c’est une lecture du texte, pas le texte.' },
        { text: 'Un message sur un réseau social, sans lien, qui annonce un report', col: 2, why: 'Aucune source vérifiable. Une annonce de report se confirme sur un site officiel.' },
        { text: 'Une page non datée qui reprend mot pour mot une réponse d’IA', col: 2, why: 'Ni auteur ni date ni source : c’est du contenu recopié, potentiellement faux et déjà périmé.' },
      ],
    },
    { t: 'h', text: 'Voir faire : une demande qui facilite la vérification' },
    { t: 'prompt', title: 'Demande type avec recherche web', text: 'Recherche sur le web : [question précise].\nPrivilégie les sources officielles : [Légifrance, EUR-Lex, site du ministère ou de l’organisme concerné].\nPour chaque affirmation, donne le lien exact vers la page et la date de la source.\nSépare ce qui vient d’un texte officiel de ce qui vient d’un commentaire ou d’un article.\nSignale toute information qui a pu changer récemment, et dis-le si tu ne trouves pas de source fiable.' },
    { t: 'p', text: 'Ensuite, **ouvrez chaque lien**. Vérifiez trois choses : la page existe, elle dit bien ce que la réponse lui attribue, et elle est à jour. Les modes de « recherche approfondie » proposés par plusieurs assistants produisent des rapports plus longs et plus sourcés : la vérification est la même, simplement plus longue.' },
    {
      t: 'spot',
      title: 'Exercice 2 · Contrôlez la réponse sourcée',
      instructions: 'Voici la réponse reçue par Mathieu. Comparez-la au texte officiel et au calendrier publié par l’Union européenne, puis touchez les phrases fausses.',
      segments: [
        { text: 'Le règlement sur l’intelligence artificielle (règlement (UE) 2024/1689) a été publié au Journal officiel de l’Union européenne le 12 juillet 2024 [1].' },
        { text: 'Il a été adopté par le Conseil de l’Europe [1].', wrong: 'Confusion d’institution. Le règlement a été adopté par le Parlement européen et le Conseil de l’Union européenne. Le Conseil de l’Europe, organisation distincte, a adopté en 2024 une convention-cadre sur l’IA, qui est un autre texte.' },
        { text: 'Il est entré en vigueur le 1er août 2024, et les pratiques interdites, comme la notation sociale, s’appliquent depuis le 2 février 2025 [2].' },
        { text: 'Les obligations de transparence sur les contenus générés figurent à l’article 52 [2].', wrong: 'Ancienne numérotation. L’article 52 était celui de la proposition de 2021 ; dans le texte adopté, les obligations de transparence sont à l’article 50. Un assistant mélange facilement les versions successives d’un texte.' },
        { text: 'Ces obligations de transparence s’appliquent depuis le 2 août 2026 [3].' },
        { text: 'Les obligations des systèmes à haut risque s’appliquent elles aussi depuis le 2 août 2026 [3].', wrong: 'Information périmée. Le règlement (UE) 2026/1744 dit « omnibus numérique sur l’IA », publié en juillet 2026, a reporté ces obligations (au 2 décembre 2027 pour les systèmes à haut risque de l’annexe III). Le calendrier initial circule encore largement.' },
      ],
      lesson: 'Chaque phrase fausse portait un numéro de source : la présence d’une citation ne prouve rien. Seule la lecture du texte officiel, dans sa version à jour, permet de trancher. Sur un sujet qui bouge, vérifiez aussi qu’aucun texte modificatif n’est venu changer les dates.',
    },
    { t: 'h', text: 'Organiser une veille qui tient' },
    { t: 'p', text: 'Une recherche ponctuelle répond à une question. Une veille vous prévient quand la réponse change. Elle repose sur peu d’outils, choisis une fois pour toutes :' },
    { t: 'cards', items: [
      { title: 'Les sources officielles', text: 'Lettres d’information et flux RSS des organismes qui font foi dans votre domaine : ministère, autorité de régulation, institution européenne, organisme statistique.' },
      { title: 'Les alertes', text: 'Une alerte par mot-clé dans un moteur de recherche (Google Alerts, par exemple) ou dans une base spécialisée signale les nouvelles pages. À filtrer : beaucoup de bruit.' },
      { title: 'L’assistant, pour trier', text: 'Collez les nouveautés de la semaine et demandez un tri par importance pour votre activité, avec le lien de chaque élément. Vous lisez ensuite les sources retenues.' },
    ] },
    { t: 'callout', tone: 'tip', title: 'Une note de veille vérifiable', text: 'Pour chaque information retenue : la source primaire, sa date, et la date à laquelle vous l’avez consultée. Votre lecteur peut contrôler, et vous saurez quoi revérifier dans six mois.' },
    { t: 'keypoints', items: [
      'Un assistant avec recherche web gagne du temps, mais une citation n’est pas une preuve : ouvrez chaque lien.',
      'Remontez à la source primaire (texte officiel, organisme producteur) et vérifiez qu’elle est à jour.',
      'Les erreurs typiques : mauvaise institution, ancienne version d’un texte, calendrier périmé.',
      'Une veille durable combine sources officielles, alertes ciblées et tri assisté, avec des dates partout.',
    ] },
  ],
  quiz: [
    { q: 'La réponse d’un assistant cite une source entre crochets. Qu’est-ce que cela garantit ?', options: ['Que l’information est exacte', 'Rien de plus qu’une piste : il faut ouvrir la source et vérifier ce qu’elle dit', 'Que la source est officielle'], answer: 1, explain: 'Les citations peuvent être absentes, trompeuses ou mal attribuées : c’était le cas de 31 % des réponses dans l’étude UER/BBC de 2025.' },
    { q: 'Quelle est la source primaire pour une date d’application d’un règlement européen ?', options: ['Un article de presse spécialisée', 'La réponse d’un assistant avec recherche web', 'Le texte publié au Journal officiel de l’Union européenne, consultable sur EUR-Lex'], answer: 2, explain: 'Le texte officiel fait foi, en tenant compte des éventuels textes modificatifs.' },
    { q: 'Pourquoi un assistant peut-il donner un calendrier faux tout en citant une source réelle ?', options: ['Parce que la source est ancienne ou que le texte a été modifié depuis', 'Parce que les calendriers officiels ne sont pas publics', 'Cela ne peut pas arriver si la source est réelle'], answer: 0, explain: 'Une source réelle mais périmée, ou une ancienne version du texte, produit une réponse fausse et bien sourcée en apparence.' },
    { q: 'Quel est le meilleur usage de l’IA dans une veille hebdomadaire ?', options: ['Lui confier la veille sans relire', 'Trier les nouveautés collectées et donner le lien de chacune, avant votre lecture des sources retenues', 'Remplacer les alertes et les lettres d’information'], answer: 1, explain: 'L’IA aide à hiérarchiser ; la collecte repose sur des sources choisies, et la décision sur votre lecture.' },
  ],
};
