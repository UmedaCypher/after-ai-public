import type { Course } from './types';

export const premiersPas: Course = {
  slug: 'l-ia-par-ou-commencer',
  title: "L'IA, par où commencer ?",
  level: 'Débutant',
  duration: '1 h',
  free: true,
  summary:
    "Ce qu'est l'IA générative, ce qu'elle sait faire, ses limites, et vos premiers usages en toute sécurité.",
  audience: "Toute personne qui n'a jamais ou presque jamais utilisé un assistant IA, quel que soit son métier.",
  outcomes: [
    "Expliquer simplement ce qu'est l'IA générative et comment elle fonctionne",
    'Distinguer les tâches où elle aide vraiment de celles où elle se trompe',
    'Mener une première conversation utile avec un assistant',
    'Rédiger une demande claire avec une méthode en quatre points',
    'Protéger vos données et vérifier ce que l’IA produit',
  ],
  modules: [
    // ─────────────────────────────────────────────── Module 1
    {
      slug: 'comprendre',
      title: "Comprendre l'IA générative",
      minutes: 10,
      summary: "Ce qu'il y a derrière ChatGPT, Claude ou Le Chat, expliqué sans technique.",
      objectives: [
        "Savoir ce que veut dire « IA générative »",
        "Comprendre, dans les grandes lignes, comment un assistant produit une réponse",
        'Connaître les cinq mots de vocabulaire indispensables',
      ],
      blocks: [
        { t: 'p', text: "Depuis fin 2022, des outils comme ChatGPT ont rendu l'intelligence artificielle accessible à tous. On les appelle des **assistants IA** ou des **IA génératives** : ils *génèrent* du contenu nouveau, du texte, des images ou du son, à partir d'une simple demande écrite en langage courant." },
        { t: 'p', text: "Avant, l'IA servait surtout à classer ou à prédire : trier les spams, recommander un film, détecter une fraude. L'IA générative, elle, **produit** : un courrier, un résumé, un tableau, une idée de slogan." },
        { t: 'h', text: 'Comment ça marche, en une minute' },
        { t: 'p', text: "Un assistant comme ChatGPT repose sur un **grand modèle de langage**. Ce modèle a « lu » une quantité immense de textes : livres, sites web, articles. De cette lecture, il a appris quels mots ont tendance à venir après d'autres mots, dans quel contexte." },
        { t: 'p', text: "Quand vous lui posez une question, il construit sa réponse **mot après mot**, en choisissant à chaque fois la suite la plus plausible. C'est un peu comme la saisie prédictive de votre téléphone, mais à une échelle et avec une finesse incomparables." },
        { t: 'callout', tone: 'info', title: 'À retenir', text: "L'IA ne « sait » pas les choses comme une personne. Elle produit des phrases **plausibles**. La plupart du temps elles sont justes, mais pas toujours : c'est la clé pour bien l'utiliser." },
        { t: 'h', text: 'Le vocabulaire indispensable' },
        { t: 'cards', items: [
          { title: 'Modèle', text: "Le « moteur » de l'IA, entraîné sur de grandes quantités de données. Exemples : GPT, Claude, Gemini, Mistral." },
          { title: 'Assistant', text: "L'application qui vous permet de discuter avec un modèle : ChatGPT, Claude, Gemini, Copilot, Le Chat." },
          { title: 'Prompt', text: "Votre demande, la consigne que vous écrivez à l'IA. Sa qualité change tout : c'est l'objet du module 4." },
          { title: 'Hallucination', text: "Quand l'IA invente une information fausse mais présentée avec assurance : un chiffre, une source, une loi." },
          { title: 'Contexte', text: "Tout ce que l'IA « voit » dans la conversation en cours : vos messages, ses réponses, les documents joints." },
        ] },
        { t: 'h', text: 'Pourquoi tout le monde en parle' },
        { t: 'p', text: "Ces outils savent déjà rédiger, résumer, traduire, reformuler ou analyser un document en quelques secondes. Beaucoup de métiers de bureau sont concernés : non pas parce que l'IA remplace les personnes, mais parce qu'elle **change la façon de faire certaines tâches**." },
        { t: 'keypoints', items: [
          "L'IA générative produit du contenu nouveau à partir d'une demande en langage courant.",
          'Elle fonctionne en prédisant la suite la plus plausible, mot après mot.',
          'Plausible ne veut pas dire vrai : il faut toujours garder un œil critique.',
        ] },
      ],
      quiz: [
        { q: "Que fait principalement une IA générative ?", options: ["Elle classe des données existantes", "Elle produit du contenu nouveau à partir d'une demande", "Elle cherche uniquement des pages sur Internet"], answer: 1, explain: "L'IA générative crée du texte, des images ou du son à partir de votre demande." },
        { q: "Comment un assistant construit-il sa réponse ?", options: ["Il recopie une réponse stockée dans une base", "Il demande à un humain en temps réel", "Il choisit, mot après mot, la suite la plus plausible"], answer: 2, explain: "Le modèle prédit la suite la plus probable, ce qui explique aussi ses erreurs." },
        { q: "Qu'est-ce qu'une « hallucination » ?", options: ["Une information inventée présentée comme vraie", "Une image générée par l'IA", "Un bug qui fait planter l'application"], answer: 0, explain: "L'IA peut inventer des faits, des chiffres ou des sources avec beaucoup d'assurance." },
      ],
    },

    // ─────────────────────────────────────────────── Module 2
    {
      slug: 'forces-et-limites',
      title: "Ce que l'IA sait faire, et ce qu'elle ne sait pas faire",
      minutes: 12,
      summary: 'Les usages où elle vous fait gagner du temps, et les pièges à connaître.',
      objectives: [
        'Repérer les tâches où un assistant IA est vraiment utile',
        'Connaître ses quatre grandes limites',
        'Adopter le bon réflexe : l’IA propose, vous décidez',
      ],
      blocks: [
        { t: 'p', text: "Un assistant IA est un excellent **premier jet** et un très bon **partenaire de réflexion**. Il est en revanche un mauvais juge et une source peu fiable s'il est utilisé seul." },
        { t: 'h', text: 'Là où il excelle' },
        { t: 'cards', items: [
          { title: 'Rédiger', text: 'Un e-mail, un courrier, une annonce, un compte rendu à partir de vos notes.' },
          { title: 'Résumer', text: 'Un long document, un rapport, un fil de discussion, en quelques points clés.' },
          { title: 'Reformuler', text: 'Rendre un texte plus clair, plus court, plus poli ou plus simple à lire.' },
          { title: 'Traduire', text: 'Dans la plupart des langues courantes, avec un ton adapté.' },
          { title: 'Trouver des idées', text: 'Des pistes de titres, d’arguments, de questions à poser, de plans.' },
          { title: 'Expliquer', text: 'Un terme technique, un concept, un document administratif, à votre niveau.' },
        ] },
        { t: 'h', text: 'Exemples concrets par métier' },
        { t: 'list', items: [
          '**Assistant ou assistante** : transformer des notes de réunion en compte rendu structuré.',
          '**Commercial** : préparer trois versions d’une relance client, plus ou moins directes.',
          '**Comptable** : expliquer une notion fiscale à un client avec des mots simples.',
          '**Responsable RH** : rédiger une première version d’offre d’emploi inclusive.',
          '**Artisan** : écrire la description de ses services pour son site ou Google.',
        ] },
        { t: 'h', text: 'Ses quatre grandes limites' },
        { t: 'cards', items: [
          { title: '1. Il peut inventer', text: "Des chiffres, des citations, des références juridiques ou des sources qui n'existent pas. Toujours vérifier ce qui compte." },
          { title: '2. Ses connaissances ont une date', text: "Un modèle est entraîné jusqu'à une certaine date. Sans accès au web, il ignore l'actualité récente." },
          { title: '3. Il ne connaît pas votre situation', text: "Il ne sait que ce que vous lui dites. Sans contexte, ses réponses restent génériques." },
          { title: '4. Il n’a pas de jugement', text: "Il ne porte pas la responsabilité d'une décision. Vous, si : la décision finale vous appartient." },
        ] },
        { t: 'callout', tone: 'warn', title: 'Attention aux calculs et aux faits précis', text: "Les assistants se trompent parfois sur des calculs simples, des dates ou des noms propres. Pour un montant, un délai légal ou une donnée chiffrée, vérifiez auprès d'une source officielle." },
        { t: 'h', text: 'Le bon réflexe' },
        { t: 'p', text: "Considérez l'IA comme un **stagiaire très rapide et très cultivé**, mais qui ne connaît pas votre entreprise et qui peut se tromper avec aplomb. Vous lui confiez le brouillon, vous gardez la relecture et la décision." },
        { t: 'keypoints', items: [
          "L'IA est excellente pour rédiger, résumer, reformuler, traduire et trouver des idées.",
          "Elle peut inventer, ignorer l'actualité et manque du contexte de votre situation.",
          "L'IA propose, vous décidez : la relecture reste indispensable.",
        ] },
      ],
      quiz: [
        { q: "Pour laquelle de ces tâches un assistant IA est-il le plus fiable ?", options: ["Donner le montant exact d'une aide publique cette année", "Transformer des notes en compte rendu clair", "Décider seul d'un licenciement"], answer: 1, explain: "Rédiger et structurer à partir de vos notes est son point fort. Les montants exacts sont à vérifier, et les décisions vous reviennent." },
        { q: "Pourquoi un assistant peut-il ignorer une actualité récente ?", options: ["Parce qu'il est volontairement censuré", "Parce que ses connaissances s'arrêtent à sa date d'entraînement", "Parce qu'il ne parle pas français"], answer: 1, explain: "Sans recherche web, il ne connaît que ce qu'il a appris jusqu'à sa date d'entraînement." },
        { q: "Quelle est la bonne posture face à une réponse de l'IA ?", options: ["La copier telle quelle, elle est toujours juste", "La refuser par principe", "S'en servir comme brouillon, puis relire et vérifier"], answer: 2, explain: "L'IA propose, vous décidez : relecture et vérification restent indispensables." },
      ],
    },

    // ─────────────────────────────────────────────── Module 3
    {
      slug: 'premiers-pas',
      title: 'Vos premiers pas avec un assistant',
      minutes: 12,
      summary: 'Choisir un outil, ouvrir un compte et mener votre première vraie conversation.',
      objectives: [
        'Connaître les principaux assistants disponibles en France',
        'Démarrer une conversation et la faire progresser',
        'Réaliser un premier exercice pratique de bout en bout',
      ],
      blocks: [
        { t: 'h', text: 'Quel assistant choisir ?' },
        { t: 'p', text: "Les principaux assistants proposent une version gratuite, suffisante pour débuter. Ils se ressemblent beaucoup : le plus important est d'en choisir un et de pratiquer." },
        { t: 'cards', items: [
          { title: 'ChatGPT', text: "Par OpenAI. Le plus connu, très polyvalent. Application web et mobile." },
          { title: 'Claude', text: "Par Anthropic. Reconnu pour la qualité de ses textes et l'analyse de longs documents." },
          { title: 'Le Chat', text: "Par Mistral AI, entreprise française. Interface en français, données hébergées en Europe selon l'éditeur." },
          { title: 'Gemini', text: "Par Google. Pratique si vous utilisez déjà Gmail, Docs ou Drive." },
          { title: 'Copilot', text: "Par Microsoft. Intégré à Windows, Edge et, avec un abonnement, à Word, Excel et Outlook." },
        ] },
        { t: 'callout', tone: 'tip', title: 'Notre conseil', text: "Choisissez-en un, utilisez-le une semaine sur de vraies tâches, puis comparez avec un second. Les offres et les fonctionnalités évoluent vite : vérifiez les conditions sur le site de chaque éditeur." },
        { t: 'h', text: 'Démarrer en trois étapes' },
        { t: 'list', ordered: true, items: [
          "Rendez-vous sur le site de l'assistant choisi ou téléchargez son application officielle.",
          'Créez un compte avec votre adresse e-mail. Pour un usage professionnel, voyez d’abord avec votre employeur s’il existe un outil autorisé.',
          "Écrivez votre première demande dans la zone de saisie, comme vous écririez à un collègue.",
        ] },
        { t: 'h', text: 'Une conversation, pas une recherche' },
        { t: 'p', text: "La grande différence avec un moteur de recherche : vous pouvez **poursuivre l'échange**. Si la réponse ne convient pas, ne recommencez pas de zéro, précisez ce qui ne va pas." },
        { t: 'chat', messages: [
          { role: 'user', text: "Écris un message pour prévenir mon équipe que la réunion de lundi est décalée à mardi 10 h." },
          { role: 'ai', text: "Bonjour à tous, la réunion prévue lundi est décalée au mardi à 10 h. Merci de mettre vos agendas à jour. Bonne journée !" },
          { role: 'user', text: "Plus chaleureux, et ajoute qu'on en profitera pour fêter l'arrivée de Sonia." },
          { role: 'ai', text: "Bonjour à tous ! Petit changement : notre réunion de lundi est décalée à mardi 10 h. Bonne nouvelle, on en profitera pour souhaiter la bienvenue à Sonia autour d'un café. À mardi !" },
        ] },
        { t: 'h', text: 'Exercice pratique' },
        { t: 'p', text: "Ouvrez l'assistant de votre choix dans un autre onglet et copiez la demande ci-dessous. Remplacez le texte entre crochets par une vraie situation de votre quotidien." },
        { t: 'prompt', title: 'À copier dans votre assistant', text: "Je travaille comme [votre métier]. Voici une tâche que je fais souvent : [décrivez-la en deux phrases]. Propose-moi trois façons concrètes dont un assistant IA pourrait m'aider sur cette tâche, en précisant pour chacune ce que je devrai vérifier moi-même." },
        { t: 'p', text: "Ensuite, demandez-lui de **détailler** l'idée qui vous parle le plus. Vous venez de mener votre première vraie conversation de travail avec une IA." },
        { t: 'keypoints', items: [
          'Les principaux assistants ont une version gratuite suffisante pour débuter.',
          "Une conversation se travaille : précisez, corrigez, demandez des variantes.",
          'Au travail, renseignez-vous sur les outils autorisés par votre employeur.',
        ] },
      ],
      quiz: [
        { q: "La réponse de l'assistant ne vous convient pas. Que faire ?", options: ["Fermer l'outil, il ne fonctionne pas", "Préciser dans la même conversation ce qui doit changer", "Recopier exactement la même question"], answer: 1, explain: "La force d'un assistant, c'est la conversation : vos précisions améliorent la réponse." },
        { q: "Avant d'utiliser un assistant pour votre travail, il est conseillé de…", options: ["Vérifier s'il existe un outil autorisé par votre employeur", "Désactiver votre antivirus", "Utiliser le compte d'un collègue"], answer: 0, explain: "Beaucoup d'entreprises définissent des outils et des règles d'usage : renseignez-vous." },
        { q: "Quel assistant est développé par une entreprise française ?", options: ["Gemini", "Copilot", "Le Chat de Mistral AI"], answer: 2, explain: "Mistral AI est une entreprise française, éditrice de l'assistant Le Chat." },
      ],
    },

    // ─────────────────────────────────────────────── Module 4
    {
      slug: 'bien-formuler',
      title: 'Bien formuler sa demande',
      minutes: 14,
      summary: 'La méthode en quatre points pour obtenir des réponses vraiment utiles.',
      objectives: [
        'Appliquer la méthode Contexte, Tâche, Format, Ton',
        'Transformer une demande vague en demande précise',
        "Savoir faire progresser une réponse par itérations",
      ],
      blocks: [
        { t: 'p', text: "La qualité de la réponse dépend surtout de la qualité de la demande. Une demande vague donne une réponse générique ; une demande précise donne une réponse directement utilisable." },
        { t: 'h', text: 'La méthode en quatre points' },
        { t: 'cards', items: [
          { title: 'C · Contexte', text: "Qui êtes-vous, pour qui est le résultat, quelle est la situation ? « Je suis gérante d'une boulangerie de 6 salariés… »" },
          { title: 'T · Tâche', text: "Que doit faire l'IA, exactement ? Un verbe d'action clair : rédige, résume, compare, propose, corrige." },
          { title: 'F · Format', text: "Sous quelle forme ? Longueur, liste à puces, tableau, nombre de propositions, objet d'e-mail." },
          { title: 'T · Ton', text: "Quel style ? Formel, chaleureux, direct, pédagogique, adapté à un client mécontent…" },
        ] },
        { t: 'h', text: 'Avant, après' },
        { t: 'compare',
          bad: { label: 'Demande vague', text: 'Écris un mail pour un client en retard de paiement.' },
          good: { label: 'Demande précise', text: "Je suis artisan plombier et je travaille seul. Un client fidèle n'a pas réglé une facture de 480 € échue depuis 3 semaines. Rédige un e-mail de relance de 6 lignes maximum, avec un objet, qui rappelle le montant et la date d'échéance et propose un paiement en deux fois. Ton cordial mais ferme : je veux garder ce client." } },
        { t: 'p', text: "La seconde demande prend trente secondes de plus à écrire, mais la réponse sera presque prête à envoyer." },
        { t: 'h', text: 'Trois astuces qui changent tout' },
        { t: 'list', items: [
          "**Donnez un exemple** du résultat attendu : « Voici un e-mail que j'aime bien, inspire-toi de son style. »",
          "**Demandez plusieurs versions** : « Propose trois titres différents » permet de choisir et de mélanger.",
          "**Laissez-le vous questionner** : « Avant de répondre, pose-moi les questions dont tu as besoin. »",
        ] },
        { t: 'h', text: 'Itérer plutôt que tout recommencer' },
        { t: 'p', text: "La première réponse est un point de départ. Affinez avec des consignes courtes : « plus court », « enlève le jargon », « ajoute un exemple chiffré », « reformule pour un public de non-spécialistes »." },
        { t: 'h', text: 'Exercice pratique' },
        { t: 'p', text: "Reprenez une tâche réelle de votre semaine et complétez ce modèle avant de le copier dans votre assistant." },
        { t: 'prompt', title: 'Modèle de demande à compléter', text: "Contexte : je suis [votre métier] et je m'adresse à [destinataire].\nTâche : [ce que l'IA doit faire, avec un verbe d'action].\nFormat : [longueur, structure, nombre de propositions].\nTon : [formel, chaleureux, direct…].\nAvant de répondre, pose-moi les questions qui te manquent." },
        { t: 'keypoints', items: [
          'Une bonne demande précise le contexte, la tâche, le format et le ton.',
          'Exemples, variantes et questions de l’IA améliorent nettement le résultat.',
          'Affinez par petites consignes plutôt que de tout recommencer.',
        ] },
      ],
      quiz: [
        { q: "Dans la méthode C-T-F-T, que désigne le « F » ?", options: ["La fiabilité de la source", "Le format attendu de la réponse", "La fréquence d'utilisation"], answer: 1, explain: "Format : longueur, structure, liste, tableau, nombre de propositions…" },
        { q: "Quelle demande obtiendra la réponse la plus utile ?", options: ["« Fais-moi une annonce. »", "« Annonce pour un poste. »", "« Rédige une annonce de 150 mots pour un poste de vendeur en boulangerie à Nantes, ton chaleureux, avec les horaires et les avantages. »"], answer: 2, explain: "Elle précise le contexte, la tâche, le format et le ton." },
        { q: "La réponse est trop longue et trop technique. Que faites-vous ?", options: ["Vous écrivez « plus court et sans jargon » dans la même conversation", "Vous fermez la conversation et recommencez de zéro", "Vous acceptez la réponse telle quelle"], answer: 0, explain: "Itérer avec des consignes courtes est le moyen le plus rapide d'obtenir ce que vous voulez." },
      ],
    },

    // ─────────────────────────────────────────────── Module 5
    {
      slug: 'en-securite',
      title: "Utiliser l'IA en toute sécurité",
      minutes: 12,
      summary: 'Protéger vos données, vérifier les réponses et rester dans les règles.',
      objectives: [
        'Savoir quelles informations ne jamais confier à un assistant grand public',
        'Vérifier une réponse avant de l’utiliser',
        'Connaître le cadre légal en quelques mots',
      ],
      blocks: [
        { t: 'h', text: 'Vos données : la règle numéro un' },
        { t: 'p', text: "Selon les outils et les réglages, ce que vous écrivez peut être conservé par l'éditeur et parfois utilisé pour améliorer ses modèles. Considérez qu'un assistant grand public n'est **pas un coffre-fort**." },
        { t: 'callout', tone: 'warn', title: 'Ne saisissez jamais dans un outil grand public', text: "Les données personnelles de clients ou de collègues (noms, adresses, santé, numéros), les mots de passe et codes d'accès, les informations confidentielles de votre entreprise (contrats, chiffres non publiés, projets), les documents couverts par le secret professionnel." },
        { t: 'p', text: "Besoin de travailler sur un document sensible ? **Anonymisez-le** d'abord : remplacez les noms par « Client A », supprimez les montants précis. Et vérifiez dans les paramètres de l'outil s'il est possible de désactiver l'utilisation de vos conversations pour l'entraînement." },
        { t: 'h', text: 'Vérifier avant d’utiliser' },
        { t: 'list', ordered: true, items: [
          '**Les faits** : chiffres, dates, noms, lois et références, à contrôler sur une source officielle.',
          '**Les sources** : si l’IA cite un article ou une étude, vérifiez qu’il existe vraiment.',
          '**Le ton et le sens** : relisez comme si vous signiez le texte, parce que c’est le cas.',
        ] },
        { t: 'h', text: 'Droits d’auteur et transparence' },
        { t: 'p', text: "Évitez de demander à l'IA de reproduire des textes ou des images protégés. Et soyez transparent quand c'est attendu : un client, un enseignant ou un employeur peut souhaiter savoir qu'un contenu a été produit avec l'aide de l'IA." },
        { t: 'h', text: 'Le cadre légal en bref' },
        { t: 'cards', items: [
          { title: 'RGPD', text: "Le règlement européen sur les données personnelles s'applique aussi quand vous utilisez une IA : on ne partage pas les données d'autrui sans base légale." },
          { title: 'AI Act', text: "Le règlement européen sur l'IA, entré en vigueur en 2024, s'applique par étapes. Il demande notamment aux organisations de former leurs équipes à un usage maîtrisé de l'IA." },
          { title: 'Règles internes', text: "Votre employeur peut fixer une charte d'usage : outils autorisés, données interdites, relecture obligatoire. Elle prime." },
        ] },
        { t: 'h', text: 'Vos cinq règles d’or' },
        { t: 'keypoints', items: [
          'Aucune donnée personnelle ou confidentielle dans un outil grand public.',
          'Anonymiser avant de partager un document.',
          'Vérifier les faits, les chiffres et les sources.',
          'Relire comme si vous signiez, car vous restez responsable.',
          "Respecter les règles de votre employeur et être transparent sur l'usage de l'IA.",
        ] },
      ],
      quiz: [
        { q: "Laquelle de ces informations pouvez-vous saisir sans risque dans un assistant grand public ?", options: ["La liste de vos clients avec leurs coordonnées", "Un texte de présentation de vos services, sans données personnelles", "Le mot de passe de votre messagerie"], answer: 1, explain: "Un texte public et sans données personnelles ne pose pas de problème." },
        { q: "L'IA cite une étude qui appuie parfaitement votre argument. Que faites-vous ?", options: ["Vous la citez directement", "Vous vérifiez que l'étude existe et dit bien cela", "Vous demandez à l'IA si elle est sûre et la croyez"], answer: 1, explain: "Les sources inventées sont une forme fréquente d'hallucination." },
        { q: "Vous devez faire résumer un contrat client par l'IA. Quelle est la bonne pratique ?", options: ["L'anonymiser et vérifier les règles de votre entreprise avant", "Le copier tel quel, c'est plus rapide", "Demander au client son mot de passe"], answer: 0, explain: "Anonymisez et respectez la charte de votre employeur, voire utilisez l'outil qu'il autorise." },
        { q: "Qui est responsable d'un e-mail envoyé après avoir été rédigé par l'IA ?", options: ["L'éditeur de l'outil", "Personne", "Vous, qui l'avez relu et envoyé"], answer: 2, explain: "L'IA est un outil : la responsabilité de ce que vous publiez ou envoyez reste la vôtre." },
      ],
    },
  ],
};
