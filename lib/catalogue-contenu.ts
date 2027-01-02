/**
 * Contenu propre à chaque fiche de formation, pour les lecteurs, Google et les assistants IA.
 *
 * Règle : rien de générique. Chaque réponse vient des modules de la formation (lib/courses/modules) ; une phrase qui
 * pourrait figurer sur une autre fiche n'a pas sa place ici, sinon les pages redeviennent des doublons.
 * Ne jamais laisser entendre une certification, une prise en charge CPF ou un résultat garanti.
 */
export interface ContenuFiche {
  /** Titre pour Google, 44 caractères au plus (« · Institut 1801 » s'ajoute). */
  seoTitle: string;
  /** Description pour Google, 120 à 160 caractères. */
  seoDescription: string;
  /** Première question : elle ouvre la page, avec une réponse directe. Les suivantes ferment la page. */
  questions: { q: string; a: string }[];
  /** Modules dont la situation de départ est présentée. Un module n'est présenté que sur une seule fiche. */
  cas: string[];
}

export const contenus: Record<string, ContenuFiche> = {
  // ─────────────────────────────── Fondamentaux
  'comprendre-l-ia-et-son-metier': {
    seoTitle: 'Formation : l’IA et l’avenir de son métier',
    seoDescription: 'Lisez votre poste tâche par tâche : ce que l’IA accélère, transforme ou laisse inchangé, et les compétences à développer. Formation en ligne de 54 min.',
    questions: [
      { q: 'Comment savoir ce que l’IA change dans son métier ?', a: 'En regardant les tâches, pas l’intitulé du poste. Vous listez votre semaine, puis vous classez chaque tâche : accélérée, transformée ou inchangée. La valeur se déplace alors vers le contrôle, le jugement et la relation. Vos priorités d’apprentissage découlent de cet inventaire.' },
      { q: 'Un métier « exposé » à l’IA va-t-il disparaître ?', a: 'L’exposition mesure ce qu’un outil pourrait techniquement faire sur certaines tâches. Elle ne compte pas des suppressions d’emplois. La formation apprend à lire ces études et à distinguer un chiffre solide d’un chiffre mal cité.' },
      { q: 'Quelles compétences prennent de la valeur ?', a: 'Les employeurs citent d’abord la pensée analytique, l’adaptabilité, la créativité et la culture technologique. Vous apprenez à prouver les vôtres par un exemple précis tiré de votre travail, plus convaincant qu’un mot-clé sur un CV.' },
    ],
    cas: ['competences-qui-prennent-de-la-valeur', 'lire-son-metier-en-taches'],
  },
  'maitriser-les-outils-ia': {
    seoTitle: 'Formation ChatGPT et outils IA au travail',
    seoDescription: 'ChatGPT, Claude, Copilot, Le Chat : choisir le bon assistant, bien formuler, vérifier, écrire et résumer. Dix modules, 2 h 10, en ligne, pour débutants.',
    questions: [
      { q: 'ChatGPT, Claude, Copilot ou Le Chat : lequel choisir au travail ?', a: 'Regardez d’abord ce que deviennent vos données, ensuite la qualité des réponses. Un outil grand public ne reçoit rien de personnel ni de confidentiel. Un outil professionnel ou interne peut traiter des documents de travail, dans le respect de la charte. Les offres changent vite : la formation enseigne une méthode de choix, pas un classement.' },
      { q: 'Par quels usages commencer au quotidien ?', a: 'Par quelques tâches qui reviennent souvent : un courriel délicat, un document long à résumer, des notes à mettre en forme. Vous gardez ensuite les demandes qui fonctionnent sous forme de modèles à trous, à réutiliser sans y laisser de donnée personnelle.' },
      { q: 'Quelle différence avec le parcours gratuit ?', a: 'Le parcours gratuit « L’IA, par où commencer ? » pose les bases. Cette formation en reprend les notions essentielles, puis ajoute le choix de l’outil, la vérification des réponses, les biais, l’écriture professionnelle, l’analyse de documents et la bibliothèque de demandes.' },
    ],
    cas: ['bibliotheque-de-demandes'],
  },
  'utiliser-l-ia-en-securite': {
    seoTitle: 'Formation IA et confidentialité au travail',
    seoDescription: 'Quelles données confier à une IA, comment repérer une réponse inventée, quel outil autoriser ? Quatre modules et six exercices, 51 min, à suivre en ligne.',
    questions: [
      { q: 'Quelles données ne faut-il jamais donner à une IA ?', a: 'Dans un outil grand public, aucune donnée personnelle ni information confidentielle : nom d’un client, tableau d’absences, contrat, dossier médical. Retirez ce qui identifie une personne ou une entreprise avant de partager un document, ou utilisez l’outil que votre organisation a validé.' },
      { q: 'Comment repérer une réponse inventée ?', a: 'L’assurance du ton ne prouve rien. Contrôlez à la source primaire les chiffres, les dates, les noms, les références et les liens. Une source que vous n’avez pas ouverte n’est pas une source. Vous pouvez aussi autoriser l’assistant à répondre « je ne sais pas ».' },
      { q: 'Qui est responsable d’un texte rédigé avec l’IA ?', a: 'La personne qui le signe ou l’envoie. Relisez-le comme si vous l’aviez écrit seul, et suivez les règles de votre employeur sur les outils autorisés et la transparence.' },
    ],
    cas: ['choisir-son-outil', 'verifier-une-reponse'],
  },

  // ─────────────────────────────── Par métier
  'ia-metiers-administratifs': {
    seoTitle: 'Formation IA pour assistants administratifs',
    seoDescription: 'Courriers, comptes rendus, tableaux, classement et relances : l’IA sur les tâches d’un poste administratif. Neuf modules, 15 exercices, 2 h 26, en ligne.',
    questions: [
      { q: 'Que peut faire l’IA pour un assistant administratif ?', a: 'Elle prépare les premiers jets : courriers, comptes rendus, synthèses, modèles de relance. Elle aide aussi à écrire une formule de tableur ou à automatiser une saisie répétitive. Vous gardez la relecture, la validation et le suivi, ainsi que tout ce qui repose sur votre connaissance de l’entreprise.' },
      { q: 'Le métier d’assistante administrative est-il menacé par l’IA ?', a: 'Il figure parmi les plus exposés, car une grande part du travail est écrite et répétitive. Les tâches changent plus que le métier : la relation, l’arbitrage et l’organisation prennent de la valeur. Un module entier suit une assistante et redessine son poste avec elle.' },
      { q: 'Faut-il choisir cette formation ou « Automatiser ses tâches administratives » ?', a: 'Celle-ci couvre l’ensemble du poste et convient aux débutants. L’autre, plus courte et de niveau intermédiaire, se concentre sur la construction d’automatisations et suppose que vous utilisez déjà un assistant IA.' },
    ],
    cas: ['metier-assistant-administratif'],
  },
  'ia-relation-client': {
    seoTitle: 'Formation IA pour la relation client',
    seoDescription: 'Répondre plus vite sans promettre à tort, traiter une réclamation, configurer un assistant sur sa base de connaissances. Sept modules, 1 h 51, en ligne.',
    questions: [
      { q: 'Comment utiliser l’IA dans un service client ?', a: 'Donnez-lui la politique de l’entreprise (retours, délais, gestes commerciaux) et demandez un brouillon limité à ces informations. Le conseiller relit chaque engagement avant l’envoi. Les demandes simples s’automatisent, celles qui demandent du jugement ou de l’écoute restent à une personne.' },
      { q: 'Faut-il dire au client qu’il parle à une IA ?', a: 'Oui pour un agent conversationnel : depuis le 2 août 2026, le règlement européen sur l’IA impose qu’il se présente comme tel. La formation montre aussi comment prévoir un passage simple vers un conseiller humain.' },
      { q: 'L’IA peut-elle répondre seule à une réclamation ?', a: 'Mieux vaut l’éviter. Elle aide à rester factuel et à structurer la réponse, mais un refus, une réclamation grave ou une personne en détresse demandent qu’un conseiller écrive ou assume la réponse. Le client conserve aussi son droit à la médiation de la consommation.' },
    ],
    cas: ['metier-relation-client'],
  },
  'ia-comptabilite-gestion': {
    seoTitle: 'Formation IA comptabilité et gestion',
    seoDescription: 'Pièces, rapprochements, analyses : ce que l’IA accélère et ce qu’un comptable doit toujours contrôler. Sept modules, 13 exercices, 1 h 56, en ligne.',
    questions: [
      { q: 'Que peut-on confier à l’IA en comptabilité ?', a: 'L’extraction d’informations, une proposition de catégorie, l’écriture d’une formule, le résumé d’un document financier ou le brouillon d’un commentaire de gestion. Un humain contrôle et valide, et la pièce justificative fait foi. Pour un calcul, laissez le tableur exécuter la formule au lieu de croire le résultat donné par l’assistant.' },
      { q: 'La facturation électronique change-t-elle le travail du comptable ?', a: 'Oui. Toutes les entreprises concernées doivent recevoir des factures électroniques depuis le 1er septembre 2026. Les PME et microentreprises devront en émettre au 1er septembre 2027. La saisie recule, l’analyse et le conseil aux clients progressent.' },
      { q: 'Peut-on utiliser ChatGPT avec des données de clients ?', a: 'Pas dans un outil grand public : le secret professionnel s’applique. Les données de clients restent dans l’outil validé par le cabinet ou l’entreprise. Les exercices utilisent des chiffres fictifs, pour s’entraîner sans risque.' },
    ],
    cas: ['metier-comptabilite-gestion'],
  },
  'ia-ressources-humaines': {
    seoTitle: 'Formation IA et ressources humaines',
    seoDescription: 'Offres d’emploi, entretiens, tri de CV : ce que l’IA apporte aux RH et ce que la loi encadre. Huit modules, 11 exercices, 2 h 03, à suivre en ligne.',
    questions: [
      { q: 'A-t-on le droit de trier des CV avec l’IA ?', a: 'Le tri de candidatures est classé à haut risque par le règlement européen sur l’IA. Les obligations correspondantes sont reportées au 2 décembre 2027, mais le Code du travail et le RGPD s’appliquent déjà. Il faut informer les candidats et le CSE, documenter les critères et garder un véritable examen humain.' },
      { q: 'Quels usages de l’IA sont utiles au quotidien en RH ?', a: 'L’écrit d’abord : offres d’emploi, réponses aux salariés, trames d’entretien, synthèses de documents sans données nominatives. Choisir et évaluer des personnes reste une responsabilité humaine.' },
      { q: 'Comment rédiger une offre d’emploi non discriminante avec l’IA ?', a: 'Décrivez le poste, les compétences et les contraintes réelles, sans critère personnel. Puis demandez à l’assistant de signaler les formulations qui écarteraient quelqu’un sans raison liée au travail. Un module est consacré aux biais et à leur détection.' },
    ],
    cas: ['metier-ressources-humaines'],
  },
  'ia-managers': {
    seoTitle: 'Formation IA pour les managers',
    seoDescription: 'Usages cachés, charte, contrôle qualité, temps gagné à répartir : manager une équipe qui utilise l’IA. Six modules, 14 exercices, 1 h 37, en ligne.',
    questions: [
      { q: 'Comment manager une équipe qui utilise l’IA ?', a: 'Fixez d’abord ce qui est permis et avec quel outil. Proportionnez ensuite le contrôle au risque : relecture simple, relecture par un collègue ou validation. Évaluez le résultat et le jugement, pas le volume produit. Le temps gagné se mesure, puis se répartit de façon explicite avec l’équipe.' },
      { q: 'Que faire si des collaborateurs utilisent l’IA en cachette ?', a: 'Écoutez ce que l’outil leur apporte, proposez une solution autorisée et rappelez des règles claires sur les données. Une interdiction générale pousse surtout les usages à se cacher davantage.' },
      { q: 'L’IA aide-t-elle autant les débutants que les experts ?', a: 'Elle aide surtout les débutants. Les collaborateurs expérimentés deviennent les garants de la qualité : ils repèrent ce qui sonne juste mais ne l’est pas. La formation montre comment reconnaître ce rôle dans l’organisation.' },
    ],
    cas: ['manager-une-equipe-avec-l-ia'],
  },
  'ia-communication-marketing': {
    seoTitle: 'Formation IA communication et marketing',
    seoDescription: 'Décliner un contenu sans perdre sa voix, créer des visuels, signaler ce qui est généré. Dix modules, 19 exercices, 2 h 41, à suivre en ligne.',
    questions: [
      { q: 'Comment produire des contenus avec l’IA sans perdre sa voix ?', a: 'Rassemblez d’abord les faits validés et quelques textes qui vous ressemblent. L’assistant décline ensuite un même message par canal. Aucune allégation, aucun chiffre, aucune citation ne sort de la liste des faits. Votre travail se déplace vers la ligne éditoriale, le choix et la vérification.' },
      { q: 'Faut-il signaler une image générée par IA ?', a: 'Depuis le 2 août 2026, une image réaliste de personnes, de lieux ou d’événements réels, appelée hypertrucage, doit être signalée comme générée. Pour un partenariat rémunéré avec un créateur de contenu, la mention « Images virtuelles » concerne aussi les visages et les silhouettes générés.' },
      { q: 'Une image créée par IA est-elle protégée par le droit d’auteur ?', a: 'Sans apport créatif humain significatif, elle risque de n’être protégée par aucun droit, et elle peut reproduire une œuvre qui l’est. Évitez donc d’en faire un logo destiné à être déposé.' },
    ],
    cas: ['metier-communication-marketing', 'creer-des-visuels-simples'],
  },
  'ia-commerciaux': {
    seoTitle: 'Formation IA pour les commerciaux',
    seoDescription: 'Préparer un rendez-vous, prospecter dans les règles, rédiger propositions et relances avec l’IA. Huit modules, 15 exercices, 2 h 06, à suivre en ligne.',
    questions: [
      { q: 'Comment un commercial peut-il utiliser l’IA ?', a: 'Pour réduire le temps passé loin des clients : recherche avant un rendez-vous, compte rendu, relance, trame de proposition. Séparez toujours les faits des hypothèses dans une préparation. Aucune référence client, aucun chiffre et aucun engagement ne doit être inventé par l’outil.' },
      { q: 'La prospection par courriel avec l’IA est-elle légale ?', a: 'L’IA ne change pas les règles. Auprès de professionnels, le message doit être en rapport avec leur fonction et offrir un droit d’opposition. Auprès de particuliers, il faut un consentement préalable, sauf pour proposer des produits analogues à des clients existants.' },
      { q: 'Peut-on copier son CRM dans un assistant IA ?', a: 'Pas dans un outil non autorisé. Vous pouvez préparer une trame avec une situation anonymisée, puis compléter dans votre CRM. Les notes doivent rester factuelles et objectives.' },
    ],
    cas: ['metier-commercial'],
  },
  'ia-juridique': {
    seoTitle: 'Formation IA pour juristes',
    seoDescription: 'Repérer une jurisprudence inventée, résumer un dossier, protéger le secret professionnel. Six modules, dix exercices, 1 h 31, pour les métiers du droit.',
    questions: [
      { q: 'Peut-on faire une recherche juridique avec l’IA ?', a: 'Comme point de départ seulement. Une référence donnée par l’IA est une piste : elle se lit en entier sur Légifrance ou Judilibre avant d’être citée. L’IA est plus fiable pour résumer un document que vous lui fournissez, ou pour préparer un premier jet à contrôler.' },
      { q: 'Que risque-t-on à citer une décision inventée par l’IA ?', a: 'Dans l’affaire Mata v. Avianca, jugée à New York en 2023, des avocats ont cité six décisions inexistantes et ont été condamnés à 5 000 dollars d’amende. En France, des juridictions rappellent déjà des avocats à l’ordre. La formation propose une méthode de contrôle des références.' },
      { q: 'Comment préserver le secret professionnel ?', a: 'Anonymisez les faits, utilisez l’outil autorisé et ne déposez jamais un dossier nominatif dans un service grand public. Le Conseil national des barreaux a adopté en mars 2026 un guide sur la déontologie et l’IA, présenté dans le module consacré aux métiers du droit.' },
    ],
    cas: ['metier-droit'],
  },
  'coder-avec-l-ia': {
    seoTitle: 'Formation développer avec l’IA',
    seoDescription: 'Cadrer une demande de code, relire ce que produit l’IA, encadrer un agent, protéger ses secrets. Cinq modules, neuf exercices, 1 h 21, à suivre en ligne.',
    questions: [
      { q: 'Le code généré par l’IA est-il fiable ?', a: 'Il peut fonctionner du premier coup et rester dangereux. Relisez les entrées, les secrets, les dépendances et la configuration avant d’intégrer. Chaque nouvelle dépendance se vérifie sur son dépôt officiel. Celui qui fusionne le code en répond, quel que soit son auteur.' },
      { q: 'Comment bien demander du code à un assistant ?', a: 'Indiquez le contexte, les contraintes de sécurité, le périmètre à ne pas dépasser et les tests attendus. Une demande d’une ligne laisse l’assistant décider seul de ce que vous auriez voulu discuter.' },
      { q: 'Et pour un développeur déjà expérimenté ?', a: 'La formation « L’IA pour les développeurs : cas avancés » va plus loin : refonte d’un code hérité, évaluation d’une fonction IA avant sa mise en production et enquête sur un incident.' },
    ],
    cas: ['developper-avec-l-ia'],
  },

  // ─────────────────────────────── Automatiser
  'automatiser-ses-taches-administratives': {
    seoTitle: 'Formation automatisation administrative',
    seoDescription: 'Construire une automatisation sans développeur : connecteurs, déclencheur, contrôle humain, agents IA. Cinq modules, dix exercices, 1 h 32, en ligne.',
    questions: [
      { q: 'Qu’apprend-on dans une formation à l’automatisation administrative ?', a: 'À construire un scénario en trois temps : un déclencheur, des actions, un contrôle. Vous apprenez à brancher l’IA sur vos outils, à lui enseigner la tâche avant de l’automatiser, puis à placer une validation humaine avant tout envoi, paiement ou suppression. Aucune programmation n’est demandée.' },
      { q: 'Quelle différence entre une automatisation et un agent IA ?', a: 'Une automatisation suit un scénario fixé d’avance. Un agent choisit lui-même ses actions : il ouvre des pages, remplit des formulaires, envoie des messages. Ce qu’il lit peut devenir une consigne, d’où des accès réduits au minimum et une confirmation avant chaque engagement.' },
      { q: 'Faut-il lire le guide gratuit avant ?', a: 'C’est un bon point de départ. Le guide aide à choisir la première tâche à automatiser. La formation prend la suite : elle fait construire, tester et surveiller le scénario, avec dix exercices.' },
    ],
    cas: ['automatiser-sans-code', 'comprendre-les-agents-ia'],
  },
  'devenir-un-professionnel-augmente': {
    seoTitle: 'Formation productivité et méthode avec l’IA',
    seoDescription: 'Assistants personnalisés, connecteurs, chaînes d’outils : passer de l’essai à une méthode de travail avec l’IA. Neuf modules, 19 exercices, 2 h 39.',
    questions: [
      { q: 'Comment passer de quelques essais à une vraie méthode de travail avec l’IA ?', a: 'Partez du livrable, remontez les étapes et attribuez un outil à chacune. Chaque étape produit une sortie que l’on peut vérifier : une liste, un tableau, un brouillon. Un point d’arrêt précède toute publication ou tout envoi. Une chaîne qui fonctionne se garde et se réutilise.' },
      { q: 'À qui s’adresse cette formation ?', a: 'À des personnes qui utilisent déjà un assistant par moments et répètent leurs consignes à chaque fois. Elle réunit l’inventaire des tâches, la bibliothèque de demandes, les assistants personnalisés, les connecteurs, l’automatisation et les agents.' },
      { q: 'Faut-il l’accord de son employeur pour connecter une IA à sa messagerie ?', a: 'Oui, au travail. Un connecteur donne à l’assistant les mêmes droits que votre compte. Vérifiez s’il lit, écrit ou agit, limitez les accès et coupez ceux qui ne servent plus.' },
    ],
    cas: ['combiner-plusieurs-outils', 'connecteurs-brancher-l-ia-sur-ses-outils'],
  },
  'creer-son-assistant-ia': {
    seoTitle: 'Formation : créer son assistant IA',
    seoDescription: 'Écrire des instructions claires, choisir les documents, tester avant d’utiliser : créez un assistant IA pour une tâche récurrente. Quatre modules, 1 h 09.',
    questions: [
      { q: 'Comment créer un assistant IA personnalisé ?', a: 'Choisissez une seule tâche récurrente, puis écrivez cinq rubriques : rôle, mission, contexte, format et limites. Ajoutez les documents de référence utiles. Testez ensuite avec un cas incomplet : un bon assistant signale ce qui manque au lieu de l’inventer.' },
      { q: 'Peut-on y déposer des documents internes ?', a: 'Seulement ceux que vous accepteriez de voir révélés aux utilisateurs de l’assistant. Les instructions et les fichiers peuvent ressortir dans une réponse : n’y mettez ni secret, ni donnée personnelle.' },
      { q: 'Comment améliorer un assistant qui se trompe ?', a: 'Corrigez la méthode plutôt que la réponse : chaque erreur devient une consigne supplémentaire. Jugez ensuite sur plusieurs cas variés, avec une grille de critères, et non à l’impression.' },
    ],
    cas: ['creer-son-assistant', 'former-l-ia-a-une-tache'],
  },

  // ─────────────────────────────── Carrière
  'preparer-une-reconversion': {
    seoTitle: 'Formation reconversion et IA',
    seoDescription: 'Faut-il changer de métier à cause de l’IA ? Faites le point, repérez vos compétences transférables et bâtissez un plan. Quatre modules, 1 h 02, en ligne.',
    questions: [
      { q: 'Faut-il se reconvertir à cause de l’IA ?', a: 'Pas forcément. Vérifiez d’abord ce qui change vraiment dans votre métier, tâche par tâche : s’adapter suffit parfois. Si une reconversion se justifie, une piste réaliste réutilise votre expérience et se confronte au terrain avant tout engagement.' },
      { q: 'Quels dispositifs peuvent financer une reconversion ?', a: 'Le CPF, le bilan de compétences, la période de reconversion et le projet de transition professionnelle ont chacun leurs conditions. La formation explique à quoi ils servent, pour vous aider à préparer votre demande. Elle n’est pas elle-même finançable par le CPF.' },
      { q: 'À qui parler avant de se décider ?', a: 'Au conseil en évolution professionnelle, gratuit et confidentiel. Vous y arriverez avec un inventaire de vos tâches, une liste de compétences transférables et une ou deux pistes à faire valider.' },
    ],
    cas: ['projet-de-reconversion'],
  },
  'debuter-sa-carriere': {
    seoTitle: 'Premier emploi et IA : la formation',
    seoDescription: 'Se démarquer quand toutes les lettres se ressemblent, parler de l’IA en entretien, prouver ses compétences. Six modules, 1 h 25, pour jeunes diplômés.',
    questions: [
      { q: 'L’IA rend-elle le premier emploi plus difficile à obtenir ?', a: 'Une partie des tâches simples confiées aux débutants s’automatise, et les employeurs attendent davantage, plus tôt. La formation aide à répondre à cette attente : montrer un fait vrai, un résultat et votre rôle exact, au lieu d’une lettre bien tournée mais interchangeable.' },
      { q: 'Faut-il dire en entretien que l’on utilise l’IA ?', a: 'Oui, si vous savez expliquer comment vous l’utilisez et comment vous vérifiez. C’est un atout concret. N’apprenez pas en revanche une réponse écrite par l’outil que vous ne sauriez pas défendre.' },
      { q: 'Que montrer quand on n’a pas d’expérience ?', a: 'Un projet d’études, un stage, un engagement associatif ou un emploi saisonnier, décrit avec précision. Une compétence se prouve par un exemple, même modeste.' },
    ],
    cas: ['premier-emploi-se-demarquer'],
  },
  'chercher-un-emploi-avec-l-ia': {
    seoTitle: 'Chercher un emploi avec l’IA : formation',
    seoDescription: 'Décoder une annonce, adapter son CV sans mentir, répéter un entretien avec un recruteur simulé. Six modules, six exercices, 1 h 30, niveau débutant.',
    questions: [
      { q: 'Comment faire son CV avec ChatGPT sans mentir ?', a: 'Donnez à l’assistant vos expériences réelles et l’annonce, puis demandez-lui de signaler les compétences manquantes au lieu de les ajouter. Remplacez les formules creuses par des faits précis et chiffrés. Retirez vos coordonnées avant de coller votre CV dans un outil grand public.' },
      { q: 'L’IA peut-elle simuler un entretien d’embauche ?', a: 'Oui. Elle anticipe les questions et joue le recruteur, puis commente vos réponses. Structurez chaque exemple en quatre temps : situation, mission, action, résultat. Entraînez-vous à voix haute, et préparez aussi vos propres questions.' },
      { q: 'Faut-il déjà savoir utiliser un assistant IA ?', a: 'Non. Le premier module, en accès libre, montre comment ouvrir un assistant et mener une première conversation. Une version gratuite suffit pour tous les exercices.' },
    ],
    cas: ['chercher-emploi-avec-ia', 'preparer-entretien-ia'],
  },

  // ─────────────────────────────── Par tâche
  'comptes-rendus-de-reunion': {
    seoTitle: 'Formation compte rendu de réunion avec l’IA',
    seoDescription: 'De l’ordre du jour au compte rendu envoyé le jour même : notes, transcription, accord des participants, relecture. Trois modules, 45 min, en ligne.',
    questions: [
      { q: 'Comment faire un compte rendu de réunion avec l’IA ?', a: 'Donnez vos notes à l’assistant et demandez les décisions, les actions, les responsables et les échéances. Exigez « aucune information absente des notes » et la mention « à préciser » pour les trous. Relisez, puis envoyez le jour même : c’est là que le gain est le plus visible.' },
      { q: 'Peut-on enregistrer une réunion pour la transcrire ?', a: 'Avec l’accord des participants et un outil autorisé par votre organisation. Sinon, prenez des notes : elles suffisent pour obtenir un compte rendu structuré.' },
      { q: 'L’IA peut-elle aussi préparer la réunion ?', a: 'Oui. À partir de l’objectif et de la durée, elle propose un ordre du jour minuté. Vous décidez des sujets à retirer, ce que l’outil ne peut pas savoir à votre place.' },
    ],
    cas: ['reunions-comptes-rendus'],
  },
  'ecrire-plus-vite-et-mieux': {
    seoTitle: 'Formation écrire avec l’IA au travail',
    seoDescription: 'Courriels, courriers, traductions : obtenir un bon premier jet en quatre consignes, puis le relire vraiment. Quatre modules, 49 min, à suivre en ligne.',
    questions: [
      { q: 'Comment écrire un courriel professionnel avec l’IA ?', a: 'Précisez quatre éléments : le contexte, l’objectif, le ton et la longueur. Ajustez ensuite par petites demandes au lieu de tout réécrire. Avant l’envoi, relisez les faits, les promesses et le style, car c’est vous qui signez.' },
      { q: 'Peut-on envoyer une traduction faite par l’IA ?', a: 'Pour un échange courant, oui, après contrôle. Faites retraduire le texte vers le français et vérifiez d’abord les chiffres, les dates, les négations et les verbes d’engagement. Un document engageant se fait relire par un natif ou un professionnel.' },
      { q: 'Comment éviter un texte qui sonne « robot » ?', a: 'Donnez un exemple de votre façon d’écrire, demandez des phrases courtes et supprimez les formules que vous n’emploieriez pas à l’oral. Gardez ensuite la demande qui a bien fonctionné comme modèle.' },
    ],
    cas: ['ecrire-courriels-courriers', 'traduire-et-rediger-en-langue-etrangere'],
  },
  'analyser-documents-et-chiffres': {
    seoTitle: 'Formation analyse de données avec l’IA',
    seoDescription: 'Résumer un document long, faire parler un tableau Excel et refaire les bons calculs avant de transmettre. Trois modules, sept exercices, 50 min, en ligne.',
    questions: [
      { q: 'Peut-on faire confiance à une IA pour analyser un tableau Excel ?', a: 'Pas sans contrôle : une même analyse peut mêler des chiffres justes et faux, avec le même ton. Demandez à l’assistant d’écrire la formule, puis laissez le tableur calculer. Refaites au moins le total, une variation et une part avant de transmettre.' },
      { q: 'Comment vérifier le résumé d’un long document ?', a: 'Demandez où se trouve chaque point important, puis ouvrez ces passages. Contrôlez en priorité les chiffres, les dates et les réserves, qui disparaissent facilement dans un texte court.' },
      { q: 'Quelle erreur de calcul revient le plus souvent ?', a: 'La mauvaise base. Une variation se divise par la valeur de départ ; une part se divise par le total de la même période. Un exercice fait retrouver ces erreurs dans une analyse pourtant bien écrite.' },
    ],
    cas: ['tableurs-et-chiffres'],
  },
  'rechercher-et-verifier-l-information': {
    seoTitle: 'Formation recherche et veille avec l’IA',
    seoDescription: 'Chercher avec une IA, ouvrir les sources, repérer celles qui sont inventées ou périmées, installer une veille. Deux modules, six exercices, 30 min.',
    questions: [
      { q: 'Peut-on se fier aux sources citées par une IA ?', a: 'Une citation n’est pas une preuve. Ouvrez chaque lien, puis remontez au texte officiel ou à l’organisme qui a produit le chiffre, et vérifiez qu’il est à jour. Les erreurs typiques sont une mauvaise institution, une ancienne version d’un texte ou un calendrier périmé.' },
      { q: 'Comment faire une veille avec l’IA ?', a: 'Combinez des sources officielles, des alertes ciblées et un tri assisté. Inscrivez une date sur chaque information retenue : c’est ce qui permet, trois mois plus tard, de savoir ce qui vaut encore.' },
      { q: 'Que demander pour obtenir moins d’inventions ?', a: 'Exigez une source pour chaque affirmation et autorisez l’assistant à répondre « je ne sais pas ». Cela réduit les inventions sans les supprimer, et la vérification reste nécessaire.' },
    ],
    cas: ['recherche-et-veille'],
  },

  // ─────────────────────────────── Décideurs et secteur public
  'ia-agents-service-public': {
    seoTitle: 'Formation IA pour agents publics',
    seoDescription: 'Courriers, notes, accueil des usagers : l’IA dans une collectivité, avec les règles du service public. Douze modules, 12 exercices, 2 h 50, en ligne.',
    questions: [
      { q: 'Comment un agent public peut-il utiliser l’IA ?', a: 'Sur l’écrit d’abord : courriers, notes, comptes rendus, projets de texte et reformulation en langage clair. Chaque usage garde une vérification adaptée au risque. L’accueil et les moments humains ne se délèguent pas. Commencez par deux tâches, mesurez le résultat, puis partagez-le avec vos collègues.' },
      { q: 'Une collectivité peut-elle décider à l’aide d’un algorithme ?', a: 'Une décision individuelle fondée sur un algorithme doit être transparente et explicable. L’agent doit pouvoir examiner réellement le dossier et s’écarter de la suggestion. Un outil qui évalue l’accès à une aide demande une analyse approfondie avant l’achat.' },
      { q: 'L’IA peut-elle répondre aux questions des usagers ?', a: 'Elle peut préparer une réponse en langage clair si vous lui donnez la règle et exigez « uniquement les informations de la fiche ». Un refus ou une situation de détresse reste l’affaire d’une personne.' },
    ],
    cas: ['agent-public-semaine-outillee', 'repondre-clients-usagers'],
  },
  'piloter-l-ia-dans-sa-pme': {
    seoTitle: 'Formation IA pour dirigeants de PME',
    seoDescription: 'Par quoi commencer, quelles obligations, quel outil acheter, comment embarquer l’équipe : piloter l’IA dans une PME. Neuf modules, 21 exercices, 2 h 27.',
    questions: [
      { q: 'Par où commencer avec l’IA dans une PME ?', a: 'Par une tâche, pas par un plan général. Quatre critères aident à la choisir : le volume, la présence de texte, la possibilité de vérifier et l’autorisation d’utiliser les données. Un premier chantier limité, mesuré avant et après, apporte plus qu’une feuille de route abstraite.' },
      { q: 'Quelles sont les obligations d’une PME qui utilise l’IA ?', a: 'Le RGPD dès qu’il y a des données personnelles, et le règlement européen sur l’IA : usages interdits depuis février 2025, transparence depuis août 2026, mesures pour développer la maîtrise de l’IA par le personnel. À partir de 50 salariés, le CSE peut aussi devoir être consulté.' },
      { q: 'Comment rédiger une charte IA d’entreprise ?', a: 'Deux pages et six rubriques suffisent : données, outils, vérification, transparence, responsabilité et formation. Chaque règle doit pouvoir se vérifier sur un cas concret. « Utiliser l’IA de façon responsable » n’est pas une règle.' },
    ],
    cas: ['rediger-une-charte-ia', 'embarquer-les-equipes'],
  },
  'elus-decideurs-ia-emploi-territoire': {
    seoTitle: 'Formation IA pour élus et collectivités',
    seoDescription: 'Lire l’effet de l’IA sur l’emploi local, connaître les obligations, acheter un outil : sept modules pour élus et cadres territoriaux, 1 h 40. Sur devis.',
    questions: [
      { q: 'Comment mesurer l’effet de l’IA sur l’emploi d’un territoire ?', a: 'Croisez trois couches : l’exposition des métiers, la structure de l’emploi local et les besoins de recrutement. La zone d’emploi de l’Insee est l’échelle pertinente. Une exposition mesure un potentiel technique sur des tâches, pas des suppressions d’emplois, et une moyenne nationale ne se transpose pas telle quelle.' },
      { q: 'Quelles règles pour acheter un outil d’IA en commande publique ?', a: 'Écrivez d’abord le besoin. Depuis le 1er avril 2026, la dispense de procédure s’applique sous 60 000 € HT pour les fournitures et services, en valeur estimée sur toute la durée. Hébergement, réutilisation des données, réversibilité et coût complet doivent figurer au contrat.' },
      { q: 'Un élu peut-il valider un outil qui note des dossiers ?', a: 'Pas sur la seule promesse d’un gain de temps. L’outil doit rester explicable, et l’agent doit pouvoir s’écarter de la note proposée. Un module entier examine le cas d’un outil qui pré-instruit des demandes d’aide.' },
    ],
    cas: ['ia-emploi-territoire-donnees', 'ia-services-publics', 'acheter-un-outil-ia'],
  },
  'accompagner-ses-publics-face-a-l-ia': {
    seoTitle: 'Formation IA pour conseillers emploi',
    seoDescription: 'Missions locales, France Travail, insertion : utiliser l’IA en entretien et l’apprendre à ses publics sans danger. Neuf modules, dix exercices, 2 h 15.',
    questions: [
      { q: 'Comment un conseiller emploi peut-il utiliser l’IA ?', a: 'Pour préparer ses entretiens, ses ateliers et ses écrits à partir de profils anonymisés. Elle aide aussi à lire un métier en tâches pour mieux orienter. Le temps gagné sur la préparation revient à l’échange avec la personne accompagnée.' },
      { q: 'Que dire à un candidat dont le CV a été « fait par ChatGPT » ?', a: 'Interdire ne marche pas, accompagner l’usage fonctionne mieux. Reprenez trois règles avec la personne : rien d’inventé, tout vérifier, protéger ses données. Repartez ensuite d’expériences vraies pour réécrire le CV ensemble.' },
      { q: 'La formation aide-t-elle à animer un atelier ?', a: 'Oui. Un module prépare un atelier court sur l’IA et la recherche d’emploi. L’objectif est de réduire l’écart entre ceux qui maîtrisent déjà ces outils et ceux qui n’osent pas les ouvrir.' },
    ],
    cas: ['conseiller-emploi-accompagner'],
  },

  // ─────────────────────────────── Cas avancés par métier
  'ia-graphistes': {
    seoTitle: 'Formation IA pour graphistes',
    seoDescription: 'Décliner une affiche en 24 formats, livrer une image générée que l’imprimeur accepte, prévoir les droits. Cas avancés, quatre modules, 1 h 45, en ligne.',
    questions: [
      { q: 'Peut-on imprimer une image générée par IA ?', a: 'Oui, à condition de faire le calcul avant de la présenter : les pixels divisés par les pouces donnent la résolution. Un agrandissement par IA invente du détail, qui se relit à 100 %. Composez en calques, gardez le texte en vectoriel et faites valider la couleur sur le profil de l’imprimeur.' },
      { q: 'Comment décliner une campagne en série avec l’IA ?', a: 'Regroupez les formats par proportions pour composer quelques gabarits. Étendre un fond fonctionne bien, reconstruire un sujet non. Les variantes de texte relèvent de la fusion de données, qui n’invente rien.' },
      { q: 'Peut-on céder les droits d’une image générée ?', a: 'Ne cédez pas une exclusivité sur ce qui n’est pas protégeable. Prévenez aussi le client que le fichier peut porter des métadonnées indiquant son origine. Le module aborde ces deux points avant la livraison.' },
    ],
    cas: ['graphiste-decliner-une-campagne', 'graphiste-image-generee-fichier-imprimable'],
  },
  'ia-photographes': {
    seoTitle: 'Formation IA pour photographes',
    seoDescription: 'Trier 1 800 images sans perdre la bonne, poser un produit réel dans un décor généré, prouver qu’il est intact. Cas avancés, trois modules, 1 h 25.',
    questions: [
      { q: 'Le tri de photos par IA est-il fiable ?', a: 'Il fait gagner du temps, mais le chiffre à surveiller est la part de vos bonnes photos qu’il écarte. Des yeux fermés, un flou ou un contre-jour font parfois l’image. Réglez l’outil pour garder trop, puis choisissez vous-même.' },
      { q: 'Peut-on générer le décor d’une photo de produit ?', a: 'Oui, si aucun pixel du produit ne passe par la génération, l’agrandissement ou l’harmonisation. Choisissez le décor avant la prise de vue, car il dicte la lumière, et photographiez l’ombre de contact. Un calque témoin en mode Différence prouve que l’objet n’a pas changé.' },
      { q: 'Quelle retouche reste acceptable en reportage ?', a: 'Elle dépend de la commande. En documentaire, aucun remplissage génératif. Pour une série, travaillez une image de référence par scène de lumière, puis synchronisez et contrôlez les masques.' },
    ],
    cas: ['photographe-trier-un-reportage', 'photographe-produit-decor-genere'],
  },
  'ia-designers-ux': {
    seoTitle: 'Formation IA pour designers UX et UI',
    seoDescription: 'Coder des entretiens sans citation inventée, prototyper avec son propre design system, contrôler les états. Cas avancés, quatre modules, 1 h 45, en ligne.',
    questions: [
      { q: 'Peut-on analyser des entretiens utilisateurs avec l’IA ?', a: 'Oui, en demandant un codage sur une grille fermée, puis en construisant vous-même la synthèse. Chaque citation doit se retrouver mot à mot dans la transcription, sinon elle sort. Recodez un entretien à l’aveugle : vous testerez la grille autant que l’outil.' },
      { q: 'Comment obtenir un prototype fidèle à son design system ?', a: 'Reliez l’assistant à votre bibliothèque de composants : il réutilise. Devant une simple capture, il imite. Écrivez l’inventaire des états avant la demande, et exigez la liste des valeurs hors variables.' },
      { q: 'Des utilisateurs simulés peuvent-ils remplacer des entretiens ?', a: 'Non. Ils aident à préparer un guide, mais ils effacent l’inattendu, qui fait l’intérêt du terrain. De même, un prototype généré valide un parcours, jamais un code.' },
    ],
    cas: ['ux-analyser-des-entretiens', 'ux-prototyper-avec-son-design-system'],
  },
  'ia-monteurs-video': {
    seoTitle: 'Formation IA pour monteurs vidéo',
    seoDescription: 'Dérusher par la transcription sans trahir un propos, sous-titrer pour être lu, enchaîner ses outils. Cas avancés, quatre modules, 1 h 45, en ligne.',
    questions: [
      { q: 'Comment dérusher une interview avec l’IA ?', a: 'Travaillez sur la transcription pour trouver les passages, puis écoutez pour décider. Demandez toujours la phrase qui précède et celle qui suit : une coupe peut inverser le sens d’un témoignage. Chaque intervenant voit ses extraits montés avant le public.' },
      { q: 'Les sous-titres automatiques suffisent-ils ?', a: 'Transcrire n’est pas sous-titrer. Deux secondes à l’écran permettent de lire une vingtaine de signes. Condensez la forme sans changer la position de la personne, signalez les sons utiles et visionnez le film sans le son avant de livrer.' },
      { q: 'Peut-on recréer une voix ou une ambiance manquante ?', a: 'Prolonger une ambiance, oui. Fabriquer une parole, non. La formation fixe ces limites et organise une chaîne d’outils avec des points de contrôle.' },
    ],
    cas: ['monteur-derusher-par-la-transcription', 'monteur-sous-titrer-pour-etre-lu'],
  },
  'ia-developpeurs-cas-avances': {
    seoTitle: 'Formation IA avancée pour développeurs',
    seoDescription: 'Refondre un code hérité, évaluer une fonction IA avant production, enquêter sur un incident. Trois études de cas, dix exercices, 2 h 05, en ligne.',
    questions: [
      { q: 'Comment refondre un code hérité avec un agent IA ?', a: 'Écrivez les tests sur l’ancien code, avant la refonte, et interdisez à l’agent de les modifier. Un comportement étrange se fige d’abord, se discute ensuite. Comparez les deux versions sur des milliers de cas : dans l’exercice, huit tests verts cachaient 188 écarts sur 20 000.' },
      { q: 'Comment évaluer une fonction IA avant sa mise en production ?', a: 'Fixez le seuil avant d’écrire la consigne, avec la personne qui subira les erreurs. Notez par code quand c’est possible. Un cas critique raté bloque la sortie, quel que soit le score moyen. Sur 50 cas, 92 % signifie « entre 81 % et 98 % ».' },
      { q: 'Peut-on confier un incident de production à un assistant ?', a: 'Il lit les traces et propose des hypothèses, chacune avec le test qui l’éliminerait. Figez les preuves avant tout redémarrage. Les commandes qui modifient la production restent entre vos mains.' },
    ],
    cas: ['dev-reprendre-un-code-herite', 'dev-evaluer-une-fonction-ia', 'dev-enqueter-sur-un-incident'],
  },
  'ia-ingenieurs': {
    seoTitle: 'Formation IA pour ingénieurs',
    seoDescription: 'Extraire des exigences sans oubli, dépouiller un essai, préparer une AMDEC utile avec l’IA. Trois études de cas, dix exercices, 2 h 05, en ligne.',
    questions: [
      { q: 'L’IA peut-elle extraire les exigences d’un cahier des charges ?', a: 'Oui, en deux temps : extraire mot à mot, réécrire ensuite. Les oublis ne se voient pas, il faut donc les mesurer sur un échantillon. Une valeur absente se demande au client, elle ne se devine pas. Chaque exigence garde sa source et sa méthode de vérification.' },
      { q: 'Comment vérifier un calcul d’essai fait par l’IA ?', a: 'Contrôlez dans l’ordre l’unité, l’ordre de grandeur, une valeur connue, puis un cas témoin construit indépendamment du script. Un R² de 0,9999 ne dit rien de la justesse : dans l’exercice, il accompagne un module d’Young quatre fois trop faible.' },
      { q: 'Peut-on faire une AMDEC avec l’IA ?', a: 'L’assistant est meilleur pour questionner votre tableau que pour le remplir. Donnez-lui des fonctions précises et un contexte réel, sinon le résultat reste générique. Les notes viennent de l’historique et du groupe de travail.' },
    ],
    cas: ['ingenieur-du-cahier-des-charges-aux-exigences', 'ingenieur-depouiller-un-essai', 'ingenieur-preparer-une-amdec'],
  },
  'ia-chercheurs': {
    seoTitle: 'Formation IA pour chercheurs et doctorants',
    seoDescription: 'Trier 2 400 références sans perdre l’essentiel, trouver son vrai n, contrôler une bibliographie. Trois études de cas, huit exercices, 1 h 40, en ligne.',
    questions: [
      { q: 'Peut-on faire une revue de littérature avec l’IA ?', a: 'Elle peut aider au tri, si vous mesurez ce qu’elle écarte. Le rappel passe d’abord : une étude perdue coûte plus qu’une lecture inutile. Le silence d’un résumé n’est jamais un motif d’exclusion. Décrivez ensuite l’outil, la consigne, la mesure et le rôle de chacun.' },
      { q: 'Peut-on confier une analyse statistique à un assistant ?', a: 'Donnez le plan d’expérience avant les données, et demandez un script plutôt qu’un résultat. Cherchez surtout ce qui a reçu le traitement : c’est votre n. Trois souris et quinze cellules ne font pas quinze observations indépendantes.' },
      { q: 'Comment contrôler une bibliographie complétée par l’IA ?', a: 'Trois fois : la référence existe, c’est bien la bonne, et elle appuie réellement la phrase. Un DOI valide peut mener à un autre article. La formation présente aussi les règles de l’ICMJE et de l’ANR sur la déclaration des outils.' },
    ],
    cas: ['chercheur-revue-de-litterature', 'chercheur-analyser-ses-donnees', 'chercheur-ecrire-et-evaluer'],
  },
  'ia-analystes-donnees': {
    seoTitle: 'Formation IA et SQL pour data analysts',
    seoDescription: 'Expliquer une variation par le calcul, démasquer une requête SQL qui tourne mais donne un chiffre faux. Cas avancés, trois modules, 1 h 35, en ligne.',
    questions: [
      { q: 'Peut-on se fier à une requête SQL écrite par l’IA ?', a: 'Une requête qui s’exécute n’est pas une requête juste. Une jointure peut multiplier les lignes sans aucun message d’erreur. Donnez le grain de chaque table, agrégez avant de joindre et exigez des contrôles capables d’échouer.' },
      { q: 'L’IA peut-elle expliquer la baisse d’un indicateur ?', a: 'Elle produit volontiers cinq causes plausibles, sans lien avec vos données. Vérifiez d’abord la mesure, puis séparez l’effet de structure de l’effet de taux : leur somme doit redonner l’écart. Un total peut reculer alors que tous les segments progressent.' },
      { q: 'Que dire quand la cause reste inconnue ?', a: 'Dites où se trouve l’écart et reconnaissez que vous ne savez pas encore pourquoi. Vous vous entraînez à rédiger une note qui sépare ce qui est calculé de ce qui est probable.' },
    ],
    cas: ['analyste-expliquer-une-variation', 'analyste-verifier-une-requete-generee'],
  },
  'ia-architecture-travaux': {
    seoTitle: 'Formation IA architecture et BTP',
    seoDescription: 'Tester un gabarit contre un règlement d’urbanisme, comparer des devis au même périmètre, rédiger un constat. Cas avancés, trois modules, 1 h 30, en ligne.',
    questions: [
      { q: 'L’IA peut-elle lire un règlement d’urbanisme ?', a: 'Elle peut en extraire les règles avec leur article. Le danger vient ensuite : des règles exactes, lues séparément, donnent une conclusion fausse. Testez un gabarit simple contre toutes les règles à la fois, avec le lexique du document. « Rien trouvé » ne veut pas dire « autorisé ».' },
      { q: 'Comment comparer des devis de travaux avec l’IA ?', a: 'Construisez la grille à partir du descriptif, jamais des devis. Un poste absent n’est ni gratuit ni compris. Ramenez les offres au même périmètre avant de regarder les prix : un écart de 2 % fondé sur des estimations ne désigne pas un gagnant.' },
      { q: 'Et pour un constat de chantier ?', a: 'Un constat décrit un fait, daté et situé. La cause se recherche séparément. L’assistant aide à la mise en forme, mais ce qui n’est pas au procès-verbal sera difficile à réclamer ensuite.' },
    ],
    cas: ['architecte-du-reglement-au-gabarit', 'conducteur-de-travaux-comparer-des-devis'],
  },
  'ia-journalistes': {
    seoTitle: 'Formation IA pour journalistes',
    seoDescription: 'Enquêter dans 1 400 pages avec la preuve à l’appui, vérifier une image peut-être générée, protéger une source. Cas avancés, trois modules, 1 h 30.',
    questions: [
      { q: 'Comment enquêter dans des documents avec l’IA ?', a: 'L’outil dit où lire, pas quoi écrire. Exigez le numéro de page pour chaque affirmation : pas de page, pas de phrase. Vérifiez la base avant tout pourcentage, hors taxes ou toutes taxes comprises. Une pièce absente du dossier est aussi une piste.' },
      { q: 'Comment savoir si une image a été générée par IA ?', a: 'Commencez par vous demander si elle montre ce que dit la légende. Cherchez ensuite l’origine, le lieu, la date et l’intégrité, dans cet ordre. Deux indices indépendants valent mieux que le score d’un détecteur, et l’absence de signature ne prouve rien.' },
      { q: 'Peut-on déposer un document confidentiel dans un assistant ?', a: 'Pas dans un service en ligne. La protection de la source se décide avant le choix de l’outil. Et si le doute persiste après l’enquête, « nous ne savons pas » est une réponse publiable.' },
    ],
    cas: ['journaliste-enqueter-dans-des-documents', 'journaliste-verifier-une-image'],
  },
  'ia-traducteurs': {
    seoTitle: 'Formation post-édition pour traducteurs',
    seoDescription: 'Trouver l’erreur grave dans un texte fluide, tenir un glossaire sur 80 000 mots, défendre un devis de post-édition. Cas avancés, trois modules, 1 h 30.',
    questions: [
      { q: 'Comment post-éditer une traduction faite par IA ?', a: 'Lisez la source avant la cible, car une phrase fluide ne prouve pas que le sens est juste. Les nombres, les unités et les négations passent en premier. Classez ensuite les erreurs par type et par gravité : une seule erreur critique peut suffire à refuser un texte.' },
      { q: 'Comment garder une terminologie cohérente ?', a: 'Le modèle choisit le mot probable, pas celui du client. Une bonne fiche de glossaire dit aussi quand ne pas employer le terme. Contrôlez tous les segments avec un script, sans jamais faire de remplacement global.' },
      { q: 'Comment justifier le prix d’une post-édition ?', a: 'Le temps va à la recherche des erreurs, pas à leur correction. Un texte où « il n’y a presque rien à corriger » demande donc toujours une lecture complète. La formation aide à construire cet argumentaire.' },
    ],
    cas: ['traducteur-post-editer-sans-rater-l-erreur', 'traducteur-tenir-la-terminologie'],
  },
  'ia-formateurs': {
    seoTitle: 'Formation IA pour formateurs',
    seoDescription: 'Concevoir à partir du geste attendu, entraîner avec un client simulé, tester une correction par IA. Cas avancés, trois modules, neuf exercices, 1 h 25.',
    questions: [
      { q: 'Comment concevoir une formation avec l’IA ?', a: 'Partez du geste que les participants devront faire, puis de la preuve qui le montrera, puis du contenu. Un assistant livre vite un programme complet, mais un objectif sans verbe observable ne s’évalue pas. La même grille sert à l’entrée et à la sortie.' },
      { q: 'Peut-on corriger des copies avec l’IA ?', a: 'Comparez d’abord copie par copie, jamais les seules moyennes, et comptez les décisions qui changent autour du seuil. Le plus sûr est de confier le retour écrit à l’assistant et de garder la note. En Europe, les systèmes qui évaluent les acquis sont classés à haut risque.' },
      { q: 'Comment créer un client simulé pour un jeu de rôle ?', a: 'Donnez-lui une situation, un caractère et surtout des raisons de résister. Un interlocuteur qui cède à la première réponse n’entraîne personne. Testez-le avec de mauvaises réponses avant de le proposer au groupe.' },
    ],
    cas: ['formateur-concevoir-a-partir-du-geste', 'formateur-corriger-avec-une-ia'],
  },
  'automatiser-demandes-gmail-jira-n8n': {
    seoTitle: 'Formation n8n, Gmail et Jira : niveau expert',
    seoDescription: 'Trois workflows n8n à coller : lire une boîte Gmail, classer avec une IA, créer le ticket Jira, demander un avis en cas de doute. 2 h 25, en ligne.',
    questions: [
      { q: 'Comment créer un ticket Jira à partir d’un e-mail Gmail avec n8n ?', a: 'Un déclencheur Gmail relève les messages portant un libellé, un registre écarte ceux déjà vus, un modèle d’IA les classe et n8n crée le ticket. Avant la création, on cherche dans Jira une étiquette tirée de l’identifiant du message : une étape rejouée ne crée alors pas de doublon. Les trois workflows à coller sont fournis.' },
      { q: 'Combien coûte une automatisation n8n avec une IA ?', a: 'En janvier 2027, n8n Cloud commence à 20 € par mois en facturation annuelle, pour 2 500 exécutions. Pour 1 000 e-mails courts, l’analyse revient à environ 12 $ avec Claude Opus 5.6 et 0,30 $ avec Haiku 5.5. Le premier poste de dépense reste le temps de validation et d’entretien.' },
      { q: 'L’IA répond-elle seule aux clients ?', a: 'Non. Le circuit dépose un brouillon dans Gmail, une personne l’envoie. Les messages douteux sont soumis à une validation, et une absence de réponse n’est jamais prise pour un accord.' },
      { q: 'Le montage a-t-il été testé ?', a: 'Oui, dans n8n 3.7.9, avec des serveurs factices à la place de Gmail, de Jira et du modèle. La logique, les reprises et les validations ont été vérifiées. La qualité du classement se mesure avec vos propres messages : la grille est fournie.' },
    ],
    cas: ['expert-demandes-architecture', 'expert-demandes-fiabilite'],
  },
  'automatiser-rapport-excel-powerpoint': {
    seoTitle: 'Automatiser un rapport Excel en PowerPoint',
    seoDescription: 'D’Excel à PowerPoint en une commande : contrôle des fichiers, calcul, commentaire par IA vérifié, graphique modifiable, dépôt dans Drive. 2 h 15, en ligne.',
    questions: [
      { q: 'Peut-on générer un PowerPoint automatiquement à partir d’Excel ?', a: 'Oui. Un script lit les classeurs, calcule les indicateurs et remplit un modèle PowerPoint dont chaque zone porte un nom. Les textes restent modifiables et le graphique reste un graphique PowerPoint. Tous les scripts sont fournis et expliqués.' },
      { q: 'Comment éviter que l’IA invente des chiffres dans un rapport ?', a: 'En lui interdisant d’en écrire. Le modèle rédige avec des noms entre accolades, un script met les valeurs calculées à leur place et vérifie le sens de chaque évolution. Une personne relit ensuite les affirmations, que le script ne sait pas juger.' },
      { q: 'Faut-il savoir programmer ?', a: 'Non, mais il faut accepter d’ouvrir un terminal et de relire des scripts d’une page. Claude Code ou Codex se charge de les adapter à vos colonnes, à partir de demandes fournies dans la formation.' },
      { q: 'Claude Code ou Codex : lequel choisir ?', a: 'La chaîne fonctionne avec l’un ou l’autre : même consigne, même format de réponse, un seul réglage à changer. La formation propose de comparer les deux sur trois mois passés avant de choisir.' },
    ],
    cas: ['expert-rapport-donnees', 'expert-rapport-commentaire'],
  },
  'automatiser-production-visuels-adobe': {
    seoTitle: 'Automatiser la production InDesign avec l’IA',
    seoDescription: 'Du ticket Jira aux visuels livrés : tableau de production, fusion de données InDesign, contrôle de chaque page, planche de validation. 2 h 05, en ligne.',
    questions: [
      { q: 'Comment automatiser la création de visuels dans InDesign ?', a: 'Avec la fusion de données : un gabarit par format, un tableau avec une ligne par visuel. La formation y ajoute ce qui manque au panneau d’InDesign : un contrôle du tableau avant la fusion et une relecture automatique de chaque page après l’export.' },
      { q: 'Claude peut-il piloter InDesign ?', a: 'Le connecteur Adobe for creativity permet à Claude de lancer une fusion de données à partir d’un gabarit et d’un tableau, avec un abonnement comprenant InDesign. Les fichiers passent alors par les serveurs d’Adobe. La formation détaille les réglages à surveiller, comme la résolution de 72 points par pouce par défaut.' },
      { q: 'L’IA crée-t-elle les visuels ?', a: 'Non. Une personne dessine le gabarit et valide le lot. L’IA lit le ticket et signale les informations manquantes, des scripts contrôlent les textes et les prix.' },
      { q: 'Qu’est-ce qui n’a pas été essayé ?', a: 'Les scripts ont été exécutés, mais sur des exports simulés : InDesign, le connecteur Adobe et l’API n’ont pas été lancés. Leurs étapes viennent des documentations et sont signalées comme telles. Un lot d’essai est prévu avant votre première campagne.' },
    ],
    cas: ['expert-visuels-brief', 'expert-visuels-controle'],
  },
};
