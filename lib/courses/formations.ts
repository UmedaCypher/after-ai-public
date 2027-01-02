import type { Course } from './types';
import { pick } from './library';

/**
 * Formations assemblées à partir de la bibliothèque de modules (codes F de la feuille de route).
 * Les formations payantes laissent leur premier module en essai libre ; les suivants s'ouvrent avec un lien d'accès (lib/academie/acces-rules.ts).
 */
export const utiliserAuTravail: Course = {
  slug: 'utiliser-l-ia-au-travail',
  title: 'Utiliser l’IA au travail',
  level: 'Débutant',
  duration: '2 h 10',
  free: false,
  summary: 'Le socle pour se servir d’un assistant IA chaque semaine, en sécurité : bien demander, vérifier, écrire, résumer.',
  audience: 'Salariés, agents publics et indépendants qui travaillent sur ordinateur, quel que soit leur métier.',
  outcomes: [
    'Rédiger des demandes claires et réutilisables',
    'Vérifier une réponse et repérer une hallucination',
    'Choisir un outil adapté à la confidentialité de ses données',
    'Écrire et résumer plus vite sans perdre en qualité',
  ],
  modules: pick('comprendre', 'forces-et-limites', 'bien-formuler', 'en-securite', 'verifier-une-reponse', 'choisir-son-outil',
    'biais-ethique-responsabilite', 'ecrire-courriels-courriers', 'resumer-analyser-document', 'bibliotheque-de-demandes'),
};

/** F04 · Formation courte « tâche ». */
export const comptesRendus: Course = {
  slug: 'comptes-rendus-de-reunion',
  title: 'Comptes rendus de réunion avec l’IA',
  level: 'Tous niveaux',
  duration: '45 min',
  free: false,
  summary: 'Préparer, transcrire et rédiger des comptes rendus fidèles le jour même, en respectant les règles.',
  audience: 'Toute personne qui anime ou suit des réunions et doit en rendre compte.',
  outcomes: ['Préparer un ordre du jour minuté', 'Obtenir un compte rendu structuré à partir de notes', 'Savoir quand enregistrer, et quand prendre des notes', 'Vérifier un compte rendu avant envoi'],
  modules: pick('en-securite', 'verifier-une-reponse', 'reunions-comptes-rendus'),
};

/** F18 · L'IA pour les agents du service public. */
export const agentsPublics: Course = {
  slug: 'ia-agents-service-public',
  title: 'L’IA pour les agents du service public',
  level: 'Débutant',
  duration: '2 h 50',
  free: false,
  summary: 'Courriers, notes, comptes rendus, accueil des usagers : utiliser l’IA dans une collectivité ou une administration, avec les garde-fous du service public.',
  audience: 'Agents des collectivités, intercommunalités et administrations, de tous services.',
  outcomes: [
    'Gagner du temps sur l’écrit administratif, avec relecture adaptée au risque',
    'Répondre aux usagers en langage clair, à partir des sources officielles',
    'Protéger les données des usagers et choisir un outil autorisé',
    'Connaître les règles propres au service public face aux algorithmes',
  ],
  modules: pick('comprendre', 'forces-et-limites', 'bien-formuler', 'en-securite', 'verifier-une-reponse', 'choisir-son-outil',
    'ecrire-courriels-courriers', 'resumer-analyser-document', 'reunions-comptes-rendus', 'repondre-clients-usagers',
    'ia-services-publics', 'agent-public-semaine-outillee'),
};

/** F22 · Accompagner ses publics face à l'IA. */
export const accompagnerPublics: Course = {
  slug: 'accompagner-ses-publics-face-a-l-ia',
  title: 'Accompagner ses publics face à l’IA',
  level: 'Débutant',
  duration: '2 h 15',
  free: false,
  summary: 'Pour les conseillers emploi et insertion : utiliser l’IA dans son accompagnement et apprendre à ses publics à s’en servir sans danger.',
  audience: 'Conseillers de France Travail, des missions locales, des PLIE, de Cap emploi et des structures d’insertion.',
  outcomes: [
    'Préparer ses entretiens et ateliers plus vite, sans exposer les données des personnes',
    'Lire un métier en tâches pour orienter',
    'Aider à construire des candidatures vraies et valorisées',
    'Animer un atelier « L’IA pour sa recherche d’emploi »',
  ],
  modules: pick('comprendre', 'forces-et-limites', 'bien-formuler', 'en-securite', 'verifier-une-reponse',
    'lire-son-metier-en-taches', 'chercher-emploi-avec-ia', 'preparer-entretien-ia', 'conseiller-emploi-accompagner'),
};

/** F23 · Chercher un emploi avec l'IA. */
export const chercherUnEmploi: Course = {
  slug: 'chercher-un-emploi-avec-l-ia',
  title: 'Chercher un emploi avec l’IA',
  level: 'Débutant',
  duration: '1 h 30',
  free: false,
  summary: 'Décoder les annonces, adapter son CV sans mentir, préparer ses entretiens avec un recruteur simulé.',
  audience: 'Demandeurs d’emploi, jeunes en recherche et personnes en reconversion, accompagnés ou non.',
  outcomes: [
    'Décoder une offre d’emploi',
    'Adapter son CV avec des faits vrais et précis',
    'S’entraîner à l’entretien avec un retour sur ses réponses',
    'Protéger ses données personnelles',
  ],
  modules: pick('premiers-pas', 'bien-formuler', 'en-securite', 'verifier-une-reponse', 'chercher-emploi-avec-ia', 'preparer-entretien-ia'),
};

// ─────────────────────────────── Catalogue complet (feuille de route F03 à F27)

/** Durée lisible à partir des minutes des modules. */
function dur(slugs: string[]): string {
  const m = pick(...slugs).reduce((s, x) => s + x.minutes, 0);
  const h = Math.floor(m / 60);
  const r = m % 60;
  return h ? `${h} h${r ? ` ${String(r).padStart(2, '0')}` : ''}` : `${m} min`;
}

export function course(c: Omit<Course, 'modules' | 'duration' | 'free'> & { slugs: string[] }): Course {
  const { slugs, ...rest } = c;
  return { ...rest, free: false, duration: dur(slugs), modules: pick(...slugs) };
}

/** F03 */
export const comprendreSonMetier = course({
  slug: 'comprendre-l-ia-et-son-metier', title: 'Comprendre l’IA et ses conséquences sur son métier', level: 'Tous niveaux',
  summary: 'Ce que disent vraiment les études, son métier lu tâche par tâche, et les compétences qui prennent de la valeur.',
  audience: 'Salariés, indépendants et demandeurs d’emploi qui veulent savoir ce que l’IA change concrètement dans leur travail.',
  outcomes: ['Distinguer un chiffre solide d’un chiffre mal cité sur l’IA et l’emploi', 'Lire son métier en tâches accélérées, transformées ou inchangées', 'Repérer les compétences à développer', 'Savoir où s’informer sans céder à l’alarmisme'],
  slugs: ['forces-et-limites', 'ia-et-emploi-etudes', 'lire-son-metier-en-taches', 'competences-qui-prennent-de-la-valeur'],
});

/** F05 */
export const ecrirePlusVite = course({
  slug: 'ecrire-plus-vite-et-mieux', title: 'Écrire plus vite et mieux avec l’IA', level: 'Tous niveaux',
  summary: 'Courriels, courriers et textes en langue étrangère : des demandes précises, une relecture adaptée, des modèles réutilisables.',
  audience: 'Toute personne qui écrit beaucoup dans son travail : assistants, gestionnaires, agents, cadres.',
  outcomes: ['Formuler une demande d’écriture précise', 'Rédiger et reformuler courriels et courriers', 'Traduire et rédiger en langue étrangère avec les bonnes précautions', 'Constituer sa bibliothèque de demandes'],
  slugs: ['bien-formuler', 'ecrire-courriels-courriers', 'traduire-et-rediger-en-langue-etrangere', 'bibliotheque-de-demandes'],
});

/** F06 */
export const analyserDocuments = course({
  slug: 'analyser-documents-et-chiffres', title: 'Analyser documents et chiffres avec l’IA', level: 'Tous niveaux',
  summary: 'Résumer un document long, analyser un tableau de données et vérifier chaque résultat avant de s’en servir.',
  audience: 'Gestionnaires, chargés de mission, cadres et agents qui lisent des dossiers et manipulent des chiffres.',
  outcomes: ['Obtenir un résumé fidèle d’un document long', 'Faire analyser un tableau et contrôler les calculs', 'Repérer une erreur ou une invention dans une réponse'],
  slugs: ['verifier-une-reponse', 'resumer-analyser-document', 'tableurs-et-chiffres'],
});

/** F07 */
export const rechercherVerifier = course({
  slug: 'rechercher-et-verifier-l-information', title: 'Rechercher et vérifier l’information avec l’IA', level: 'Tous niveaux',
  summary: 'Faire une recherche ou une veille avec un assistant IA, remonter aux sources et repérer les inventions.',
  audience: 'Toute personne qui s’informe pour son travail : chargés d’études, communicants, juristes, agents, dirigeants.',
  outcomes: ['Mener une recherche avec sources citées', 'Remonter à la source primaire', 'Repérer une source inventée ou mal citée', 'Mettre en place une veille simple'],
  slugs: ['verifier-une-reponse', 'recherche-et-veille'],
});

/** F08 */
export const creerAssistant = course({
  slug: 'creer-son-assistant-ia', title: 'Créer son assistant IA', level: 'Intermédiaire',
  summary: 'Configurer un assistant personnalisé pour une tâche qui revient souvent, avec des instructions et des documents de référence.',
  audience: 'Utilisateurs réguliers d’un assistant IA qui veulent gagner du temps sur des tâches récurrentes.',
  outcomes: ['Écrire des instructions claires et testables', 'Choisir les documents à confier, et ceux à garder', 'Tester et améliorer son assistant', 'Réutiliser ses meilleures demandes'],
  slugs: ['bien-formuler', 'creer-son-assistant', 'former-l-ia-a-une-tache', 'bibliotheque-de-demandes'],
});

/** F09 */
export const automatiserTaches = course({
  slug: 'automatiser-ses-taches-administratives', title: 'Automatiser ses tâches administratives', level: 'Intermédiaire',
  summary: 'Des automatisations simples, sans développeur, avec un point de contrôle humain là où il le faut.',
  audience: 'Indépendants, dirigeants de TPE, assistants et gestionnaires qui répètent les mêmes tâches chaque semaine.',
  outcomes: ['Repérer une tâche qui mérite d’être automatisée', 'Brancher l’IA sur ses outils et la former avant d’automatiser', 'Construire un scénario déclencheur, action, contrôle', 'Comprendre ce qu’un agent IA peut faire, et ses risques', 'Protéger les données traitées'],
  slugs: ['en-securite', 'connecteurs-brancher-l-ia-sur-ses-outils', 'former-l-ia-a-une-tache', 'automatiser-sans-code', 'comprendre-les-agents-ia'],
});

/** F10 */
export const iaAdministratif = course({
  slug: 'ia-metiers-administratifs', title: 'L’IA pour les métiers administratifs', level: 'Débutant',
  summary: 'Courriers, comptes rendus, tableaux, classement et relances : l’IA sur les tâches d’un poste administratif, semaine après semaine.',
  audience: 'Assistants administratifs et de direction, secrétaires, gestionnaires, office managers.',
  outcomes: ['Gagner du temps sur l’écrit et les comptes rendus', 'Analyser un tableau sans erreur', 'Automatiser une tâche répétitive', 'Bâtir son plan personnel'],
  slugs: ['bien-formuler', 'en-securite', 'verifier-une-reponse', 'ecrire-courriels-courriers', 'resumer-analyser-document', 'reunions-comptes-rendus', 'tableurs-et-chiffres', 'automatiser-sans-code', 'metier-assistant-administratif'],
});

/** F11 */
export const iaRelationClient = course({
  slug: 'ia-relation-client', title: 'L’IA pour la relation client', level: 'Débutant',
  summary: 'Réponses écrites, réclamations, base de connaissances et assistant dédié : gagner du temps en gardant la main sur la relation.',
  audience: 'Conseillers clientèle, chargés de support, téléconseillers, responsables de service client.',
  outcomes: ['Rédiger des réponses justes et dans le bon ton', 'Savoir quand passer la main à un humain', 'Configurer un assistant à partir de sa base de connaissances', 'Respecter les règles d’information du client'],
  slugs: ['bien-formuler', 'en-securite', 'verifier-une-reponse', 'ecrire-courriels-courriers', 'repondre-clients-usagers', 'creer-son-assistant', 'metier-relation-client'],
});

/** F12 */
export const iaComptabilite = course({
  slug: 'ia-comptabilite-gestion', title: 'L’IA pour la comptabilité et la gestion', level: 'Intermédiaire',
  summary: 'Pièces, rapprochements, analyses et notes de synthèse : ce que l’IA accélère, ce qu’il faut toujours contrôler.',
  audience: 'Comptables, assistants comptables, gestionnaires de paie, contrôleurs de gestion.',
  outcomes: ['Analyser des chiffres et contrôler chaque calcul', 'Résumer un document financier fidèlement', 'Automatiser une tâche sans perdre la traçabilité', 'Préserver le secret professionnel'],
  slugs: ['bien-formuler', 'en-securite', 'verifier-une-reponse', 'resumer-analyser-document', 'tableurs-et-chiffres', 'automatiser-sans-code', 'metier-comptabilite-gestion'],
});

/** F13 */
export const iaRh = course({
  slug: 'ia-ressources-humaines', title: 'L’IA pour les ressources humaines', level: 'Tous niveaux',
  summary: 'Offres d’emploi, recrutement, entretiens et administration du personnel : des usages utiles et un cadre strict.',
  audience: 'Chargés et responsables RH, recruteurs, gestionnaires de formation, dirigeants de TPE qui gèrent le personnel.',
  outcomes: ['Rédiger des offres claires et non discriminantes', 'Connaître les règles du recrutement assisté par IA', 'Repérer et limiter les biais', 'Gagner du temps sur l’écrit RH'],
  slugs: ['bien-formuler', 'en-securite', 'verifier-une-reponse', 'biais-ethique-responsabilite', 'ecrire-courriels-courriers', 'resumer-analyser-document', 'chercher-emploi-avec-ia', 'metier-ressources-humaines'],
});

/** F14 */
export const iaCommunication = course({
  slug: 'ia-communication-marketing', title: 'L’IA pour la communication et le marketing', level: 'Intermédiaire',
  summary: 'Contenus, visuels, présentations et veille : produire plus, sans perdre la voix ni la qualité, et dans les règles.',
  audience: 'Chargés de communication et de marketing, rédacteurs, community managers, responsables de petites structures.',
  outcomes: ['Décliner des contenus dans sa ligne éditoriale', 'Créer des visuels simples en respectant les droits', 'Faire une veille sourcée', 'Connaître les règles de transparence des contenus générés'],
  slugs: ['bien-formuler', 'en-securite', 'verifier-une-reponse', 'ecrire-courriels-courriers', 'recherche-et-veille', 'preparer-une-presentation', 'creer-des-visuels-simples', 'connecteurs-brancher-l-ia-sur-ses-outils', 'combiner-plusieurs-outils', 'metier-communication-marketing'],
});

/** F15 */
export const iaCommerciaux = course({
  slug: 'ia-commerciaux', title: 'L’IA pour les commerciaux', level: 'Débutant',
  summary: 'Préparer ses rendez-vous, prospecter dans les règles, rédiger ses propositions et suivre ses clients.',
  audience: 'Commerciaux terrain et sédentaires, chargés d’affaires, indépendants qui vendent leurs services.',
  outcomes: ['Préparer un rendez-vous avec une recherche sourcée', 'Rédiger propositions et relances', 'Prospecter en respectant le RGPD', 'Configurer un assistant commercial'],
  slugs: ['bien-formuler', 'en-securite', 'verifier-une-reponse', 'ecrire-courriels-courriers', 'recherche-et-veille', 'preparer-une-presentation', 'creer-son-assistant', 'metier-commercial'],
});

/** F16 */
export const iaDroit = course({
  slug: 'ia-juridique', title: 'L’IA pour les métiers du droit', level: 'Intermédiaire',
  summary: 'Recherche, synthèse et rédaction juridiques : gagner du temps sans jamais céder sur la vérification ni sur le secret.',
  audience: 'Juristes, assistants juridiques, collaborateurs de cabinet, chargés de conformité.',
  outcomes: ['Repérer une jurisprudence ou une référence inventée', 'Synthétiser un dossier fidèlement', 'Mener une recherche sourcée', 'Préserver le secret professionnel'],
  slugs: ['bien-formuler', 'en-securite', 'verifier-une-reponse', 'resumer-analyser-document', 'recherche-et-veille', 'metier-droit'],
});

/** F17 */
export const iaDeveloppeurs = course({
  slug: 'coder-avec-l-ia', title: 'Développer avec l’IA', level: 'Intermédiaire',
  summary: 'Assistants de code et agents : produire, relire et tester, en gardant la maîtrise de la sécurité et de l’architecture.',
  audience: 'Développeurs, techniciens, analystes de données, profils techniques en reconversion.',
  outcomes: ['Formuler une demande de code précise', 'Relire du code généré et repérer ses failles', 'Encadrer un agent de code', 'Protéger ses secrets et ses dépendances'],
  slugs: ['bien-formuler', 'en-securite', 'verifier-une-reponse', 'comprendre-les-agents-ia', 'developper-avec-l-ia'],
});

/** F19 */
export const iaManagers = course({
  slug: 'ia-managers', title: 'Manager une équipe qui travaille avec l’IA', level: 'Intermédiaire',
  summary: 'Fixer les règles, prioriser les usages, embarquer l’équipe et réorganiser le travail.',
  audience: 'Managers de proximité, chefs de service, cadres.',
  outcomes: ['Prioriser les cas d’usage de son équipe', 'Rédiger une charte d’usage', 'Embarquer une équipe inquiète', 'Encadrer la qualité et les usages cachés'],
  slugs: ['ia-et-emploi-etudes', 'biais-ethique-responsabilite', 'manager-une-equipe-avec-l-ia', 'prioriser-ses-cas-d-usage', 'rediger-une-charte-ia', 'embarquer-les-equipes'],
});

/** F20 */
export const piloterPme = course({
  slug: 'piloter-l-ia-dans-sa-pme', title: 'Piloter l’IA dans sa PME', level: 'Tous niveaux',
  summary: 'Où l’IA crée de la valeur, par quoi commencer, quelles obligations respecter, comment acheter et embarquer ses équipes.',
  audience: 'Dirigeants de TPE et de PME, créateurs d’entreprise, responsables d’activité.',
  outcomes: ['Repérer les usages qui créent de la valeur', 'Prioriser et lancer un premier cas d’usage', 'Connaître ses obligations (AI Act, RGPD)', 'Acheter un outil et embarquer ses équipes'],
  slugs: ['choisir-son-outil', 'ou-l-ia-cree-de-la-valeur', 'prioriser-ses-cas-d-usage', 'rediger-une-charte-ia', 'ai-act-et-rgpd', 'embarquer-les-equipes', 'acheter-un-outil-ia', 'creer-son-assistant', 'automatiser-sans-code'],
});

/** F21 */
export const elusDecideurs = course({
  slug: 'elus-decideurs-ia-emploi-territoire', title: 'Élus et décideurs publics : l’IA, l’emploi et le territoire', level: 'Tous niveaux',
  summary: 'Comprendre l’IA, lire ses effets sur l’emploi local, connaître les obligations et acheter avec discernement.',
  audience: 'Élus, directeurs généraux des services, cadres des Régions, Départements, intercommunalités et communes.',
  outcomes: ['Expliquer simplement ce qu’est l’IA générative', 'Lire les données d’emploi d’un territoire sans sur-interpréter', 'Connaître les obligations du service public et de l’AI Act', 'Acheter un outil IA en commande publique'],
  slugs: ['comprendre', 'ia-et-emploi-etudes', 'ou-l-ia-cree-de-la-valeur', 'ai-act-et-rgpd', 'acheter-un-outil-ia', 'ia-emploi-territoire-donnees', 'ia-services-publics'],
});

/** F24 */
export const preparerReconversion = course({
  slug: 'preparer-une-reconversion', title: 'Préparer une évolution ou une reconversion', level: 'Tous niveaux',
  summary: 'Faire le point sur son métier, repérer les compétences qui comptent, construire son projet et son financement.',
  audience: 'Salariés dont le métier change, demandeurs d’emploi, personnes en réflexion sur leur avenir professionnel.',
  outcomes: ['Comprendre ce que disent les études sur son métier', 'Lire son métier en tâches', 'Identifier ses compétences transférables', 'Construire un plan et son financement'],
  slugs: ['ia-et-emploi-etudes', 'lire-son-metier-en-taches', 'competences-qui-prennent-de-la-valeur', 'projet-de-reconversion'],
});

/** F25 */
export const premierEmploiFormation = course({
  slug: 'debuter-sa-carriere', title: 'Décrocher un premier emploi à l’heure de l’IA', level: 'Débutant',
  summary: 'Ce que les employeurs attendent désormais, une candidature vraie et valorisée, un entretien préparé.',
  audience: 'Étudiants, jeunes diplômés, jeunes suivis par une mission locale, personnes en recherche d’un premier emploi ou d’une alternance.',
  outcomes: ['Bien utiliser un assistant IA, en sécurité', 'Repérer les compétences qui prennent de la valeur', 'Construire CV et lettre avec des faits vrais', 'Se démarquer en entretien'],
  slugs: ['bien-formuler', 'en-securite', 'competences-qui-prennent-de-la-valeur', 'chercher-emploi-avec-ia', 'preparer-entretien-ia', 'premier-emploi-se-demarquer'],
});

/** F26 */
export const securiteTravail = course({
  slug: 'utiliser-l-ia-en-securite', title: 'Utiliser l’IA en sécurité au travail', level: 'Tous niveaux',
  summary: 'Données personnelles, secret professionnel, choix de l’outil, erreurs et biais : les bons réflexes avant de s’y mettre.',
  audience: 'Salariés et agents dont l’employeur autorise ou envisage l’usage de l’IA, managers qui en fixent les règles.',
  outcomes: ['Savoir quelles données confier, et lesquelles jamais', 'Choisir un outil adapté à la confidentialité', 'Vérifier une réponse', 'Repérer un biais et savoir qui est responsable'],
  slugs: ['en-securite', 'verifier-une-reponse', 'choisir-son-outil', 'biais-ethique-responsabilite'],
});

/** F27 */
export const professionnelAugmente = course({
  slug: 'devenir-un-professionnel-augmente', title: 'Devenir un professionnel augmenté par l’IA', level: 'Intermédiaire',
  summary: 'Passer de l’essai à la méthode : lire son poste en tâches, outiller chacune, automatiser ce qui se répète.',
  audience: 'Professionnels qui utilisent déjà l’IA par moments et veulent en faire une méthode de travail.',
  outcomes: ['Repérer les tâches où l’IA vous fait gagner le plus', 'Constituer sa bibliothèque de demandes', 'Créer un assistant, le former et l’automatiser', 'Faire travailler plusieurs outils ensemble', 'Comprendre ce que peuvent faire les agents'],
  slugs: ['lire-son-metier-en-taches', 'bien-formuler', 'bibliotheque-de-demandes', 'creer-son-assistant', 'former-l-ia-a-une-tache', 'connecteurs-brancher-l-ia-sur-ses-outils', 'combiner-plusieurs-outils', 'automatiser-sans-code', 'comprendre-les-agents-ia'],
});

export const catalogueComplet: Course[] = [
  comprendreSonMetier, securiteTravail, ecrirePlusVite, analyserDocuments, rechercherVerifier, creerAssistant, automatiserTaches,
  professionnelAugmente, iaAdministratif, iaRelationClient, iaComptabilite, iaRh, iaCommunication, iaCommerciaux, iaDroit,
  iaDeveloppeurs, iaManagers, piloterPme, elusDecideurs, preparerReconversion, premierEmploiFormation,
];
