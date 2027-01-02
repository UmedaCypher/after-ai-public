/**
 * Catalogue de l'Académie de l’Institut 1801.
 *
 * Une fiche par formation : public, objectifs, programme, durée, prix.
 * Seul le parcours « L'IA, par où commencer ? » existe à ce jour (lib/courses). Les autres formations sont
 * annoncées « Bientôt » avec une inscription pour être prévenu de l'ouverture : aucune date, aucune certification,
 * aucun financement CPF n'est annoncé.
 *
 * Ordre d'ouverture (`vague`) : priorisé d'après l'étude d'Anthropic « Labor market impacts of AI » (mars 2026),
 * qui mesure la part des tâches d'un métier où un usage professionnel de l'IA est déjà observé (données États-Unis).
 * Vague 1 = familles de métiers où l'usage observé est le plus fort (support administratif, relation client) et socle commun.
 *
 * Prix : hypothèses de travail (décision de Quentin, 8 décembre 2026 : formations dès 49 € TTC). À ajuster ici.
 */

import { getCourse } from './courses';
import { fichesExpertes } from './catalogue-expertes';
import { fichesMetiers } from './catalogue-metiers';

export type Famille = 'fondamentaux' | 'taches' | 'metiers' | 'creation' | 'ingenierie' | 'transmission' | 'automatiser' | 'expert' | 'decideurs' | 'carriere';

export interface Formation {
  slug: string;
  title: string;
  famille: Famille;
  status: 'disponible' | 'bientot';
  /** 1 = ouverture prioritaire, 2 = ensuite, 3 = plus tard. */
  vague: 1 | 2 | 3;
  price: string;
  duration: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé' | 'Expert' | 'Tous niveaux';
  summary: string;
  public: string;
  prerequis: string;
  objectifs: string[];
  programme: { t: string; x: string }[];
  /** Pourquoi cette formation compte maintenant (donnée sourcée). */
  pourquoi?: string;
  /** Fiche métier liée (/carriere/metiers/[slug]/). */
  metiers?: { slug: string; label: string }[];
  /** Guide gratuit lié, proposé sous le titre de la fiche. */
  guide?: { label: string; href: string };
  /** Lien vers le contenu, pour une formation disponible. */
  href?: string;
  /** Formation de lib/courses à laquelle la fiche est reliée, si son slug diffère. */
  course?: string;
}

export const familles: { slug: Famille; label: string; title: string; text: string }[] = [
  { slug: 'fondamentaux', label: 'Fondamentaux', title: 'Comprendre et utiliser l’IA', text: 'Le socle commun, quel que soit le métier.' },
  { slug: 'taches', label: 'Par tâche', title: 'Une tâche, une formation courte', text: 'Des formats de moins d’une heure pour progresser sur une tâche précise.' },
  { slug: 'metiers', label: 'Par métier', title: 'L’IA dans votre métier', text: 'Les tâches de votre poste, une par une, avec les bons outils.' },
  { slug: 'creation', label: 'Création', title: 'Métiers de la création', text: 'Graphisme, photo, design, vidéo : des cas de production réels, pour des professionnels en activité.' },
  { slug: 'ingenierie', label: 'Ingénierie et sciences', title: 'Ingénierie, données, recherche, bâtiment', text: 'Des cas complets, calculs et code vérifiés, pour des métiers techniques et scientifiques.' },
  { slug: 'transmission', label: 'Information et langues', title: 'Journalisme, traduction, formation', text: 'Vérifier, traduire, transmettre : des cas où une phrase fausse a des conséquences.' },
  { slug: 'automatiser', label: 'Automatiser', title: 'Gagner du temps sur les tâches répétitives', text: 'Des automatisations simples, sans développeur.' },
  { slug: 'expert', label: 'Expert', title: 'Construire une automatisation de bout en bout', text: 'Un seul grand circuit par formation : l’architecture, les accès, les scripts, les pannes, l’entretien.' },
  { slug: 'decideurs', label: 'Décideurs', title: 'Piloter, encadrer, accompagner', text: 'Pour les dirigeants, les élus, les managers et les professionnels qui accompagnent les autres.' },
  { slug: 'carriere', label: 'Carrière', title: 'Préparer la suite', text: 'Évoluer dans son poste, en changer, ou y entrer.' },
];

export const sourceEtude = {
  title: 'Labor market impacts of AI: A new measure and early evidence',
  org: 'Anthropic',
  date: 'mars 2026',
  url: 'https://www.anthropic.com/research/labor-market-impacts',
};

/**
 * Part des tâches de chaque famille de métiers : théoriquement réalisables par un modèle de langage,
 * et où un usage professionnel est déjà observé. Familles de la nomenclature américaine (SOC), traduites.
 * Informatique (33/94) et support administratif (90 théorique) : chiffres du texte de l'étude.
 * Autres valeurs : approchées, lues sur le graphique de l'étude (relevé publié par Peter Walker).
 */
export const exposition = [
  { famille: 'Support administratif', observe: 42, theorique: 90 },
  { famille: 'Informatique et mathématiques', observe: 33, theorique: 94 },
  { famille: 'Gestion, finance et RH', observe: 28, theorique: 94 },
  { famille: 'Management', observe: 25, theorique: 92 },
  { famille: 'Arts, communication et médias', observe: 20, theorique: 85 },
  { famille: 'Vente', observe: 18, theorique: 72 },
  { famille: 'Juridique', observe: 15, theorique: 88 },
  { famille: 'Enseignement', observe: 12, theorique: 68 },
  { famille: 'Santé (praticiens)', observe: 5, theorique: 58 },
  { famille: 'Construction', observe: 3, theorique: 18 },
];

const fiches: Formation[] = [
  // ─────────────────────────────── Fondamentaux
  {
    slug: 'l-ia-par-ou-commencer', title: 'L’IA, par où commencer ?', famille: 'fondamentaux', status: 'disponible', vague: 1,
    price: 'Gratuit', duration: '1 h', level: 'Débutant',
    summary: 'Ce qu’est l’IA générative, ce qu’elle sait faire, ses limites, et vos premiers usages en sécurité.',
    public: 'Toute personne qui n’a jamais ou presque jamais utilisé un assistant IA.',
    prerequis: 'Aucun.',
    objectifs: ['Expliquer simplement ce qu’est l’IA générative', 'Mener une première conversation utile avec un assistant', 'Rédiger une demande claire', 'Protéger ses données et vérifier les réponses'],
    programme: [
      { t: 'Comprendre l’IA générative', x: 'Ce qu’il y a derrière ChatGPT, Claude ou Le Chat, sans technique.' },
      { t: 'Ce que l’IA sait faire, et ce qu’elle ne sait pas faire', x: 'Les tâches où elle aide, celles où elle se trompe.' },
      { t: 'Première conversation', x: 'Ouvrir un assistant et obtenir une réponse utile.' },
      { t: 'Bien formuler sa demande', x: 'Une méthode en quatre points.' },
      { t: 'Utiliser l’IA en sécurité', x: 'Données personnelles, secret professionnel, vérification.' },
    ],
    href: '/academie/l-ia-par-ou-commencer/',
  },
  {
    slug: 'comprendre-l-ia-et-son-metier', title: 'Comprendre l’IA et ses conséquences sur son métier', famille: 'fondamentaux', status: 'bientot', vague: 1,
    price: '49 € TTC', duration: '2 h', level: 'Tous niveaux',
    summary: 'Lire son poste tâche par tâche : ce qui change, ce qui reste, ce qu’il faut apprendre.',
    public: 'Salariés, indépendants et demandeurs d’emploi qui veulent savoir ce que l’IA change concrètement dans leur travail.',
    prerequis: 'Aucun. Le parcours gratuit « L’IA, par où commencer ? » est conseillé.',
    objectifs: ['Décomposer son métier en tâches', 'Repérer les tâches que l’IA accélère, transforme ou ne touche pas', 'Distinguer ce que l’IA peut faire en théorie de ce qui se fait déjà', 'Établir ses trois priorités d’apprentissage'],
    programme: [
      { t: 'Ce que disent les études', x: 'Exposition, automatisation, augmentation : les mots et les chiffres, sans alarmisme.' },
      { t: 'Votre métier en tâches', x: 'Un inventaire guidé de votre semaine de travail.' },
      { t: 'Accéléré, transformé ou inchangé', x: 'Classer chaque tâche, avec des exemples réels par famille de métiers.' },
      { t: 'Les compétences qui prennent de la valeur', x: 'Jugement, relation, vérification, connaissance du terrain.' },
      { t: 'Votre plan en trois priorités', x: 'Une feuille de route personnelle à garder.' },
    ],
    pourquoi: 'L’étude d’Anthropic montre un écart important entre ce que l’IA peut faire en théorie et ce qui se fait déjà : 90 % des tâches du support administratif sont théoriquement concernées, environ 42 % le sont déjà en pratique. Savoir où se situe son propre métier est le premier pas.',
  },
  {
    slug: 'maitriser-les-outils-ia', course: 'utiliser-l-ia-au-travail', title: 'Maîtriser les outils IA au quotidien', famille: 'fondamentaux', status: 'bientot', vague: 1,
    price: '49 € TTC', duration: '3 h', level: 'Débutant',
    summary: 'ChatGPT, Claude, Copilot, Le Chat : lequel pour quoi, et comment les intégrer à sa journée.',
    public: 'Toute personne qui travaille sur ordinateur et veut passer de l’essai occasionnel à un usage régulier.',
    prerequis: 'Savoir utiliser un navigateur et une messagerie.',
    objectifs: ['Choisir le bon assistant selon la tâche et la confidentialité', 'Rédiger, résumer et reformuler plus vite', 'Travailler à partir de ses propres documents', 'Se constituer une bibliothèque de demandes réutilisables'],
    programme: [
      { t: 'Le paysage des assistants', x: 'Forces, limites, versions gratuites et payantes, hébergement des données.' },
      { t: 'Écrire avec l’IA', x: 'Courriels, comptes rendus, notes : brouillon, relecture, ton.' },
      { t: 'Lire avec l’IA', x: 'Résumer un document long, extraire des points clés, comparer des versions.' },
      { t: 'Tableaux et chiffres', x: 'Analyser un tableur, produire un graphique, vérifier un calcul.' },
      { t: 'Vos demandes réutilisables', x: 'Construire et ranger ses modèles de demande.' },
    ],
  },
  {
    slug: 'utiliser-l-ia-en-securite', title: 'Utiliser l’IA en sécurité au travail', famille: 'fondamentaux', status: 'bientot', vague: 2,
    price: '19 € TTC', duration: '1 h 30', level: 'Tous niveaux',
    summary: 'Données personnelles, secret professionnel, erreurs de l’IA : les bons réflexes avant de s’y mettre.',
    public: 'Salariés et agents dont l’employeur autorise ou envisage l’usage de l’IA, managers qui en fixent les règles.',
    prerequis: 'Aucun.',
    objectifs: ['Savoir ce qu’on peut confier à un assistant, et ce qu’on ne doit pas lui confier', 'Repérer une réponse inventée', 'Connaître les grandes règles applicables (RGPD, règlement européen sur l’IA)', 'Proposer une charte d’usage simple à son équipe'],
    programme: [
      { t: 'Où vont vos données', x: 'Versions grand public et professionnelles, paramètres à vérifier.' },
      { t: 'Les erreurs de l’IA', x: 'Inventions, biais, sources fictives : comment les détecter.' },
      { t: 'Le cadre légal', x: 'RGPD, secret professionnel, règlement européen sur l’IA : l’essentiel.' },
      { t: 'Une charte d’usage en une page', x: 'Un modèle à adapter à votre équipe.' },
    ],
  },

  // ─────────────────────────────── Par métier (ordre : usage observé dans l'étude)
  {
    slug: 'ia-metiers-administratifs', title: 'L’IA pour les métiers administratifs', famille: 'metiers', status: 'bientot', vague: 1,
    price: '79 € TTC', duration: '3 h', level: 'Débutant',
    summary: 'Courriers, agendas, comptes rendus, saisie et classement : l’IA sur les tâches du quotidien d’un poste administratif.',
    public: 'Assistants administratifs et de direction, secrétaires, gestionnaires, office managers, agents d’accueil.',
    prerequis: 'Le parcours gratuit « L’IA, par où commencer ? » est conseillé.',
    objectifs: ['Rédiger et mettre en forme courriers et comptes rendus en quelques minutes', 'Extraire et ressaisir des informations sans erreur', 'Préparer réunions et déplacements', 'Repositionner son poste sur la coordination et le contrôle'],
    programme: [
      { t: 'Votre poste face à l’IA', x: 'Les tâches les plus concernées, celles qui le sont peu.' },
      { t: 'Courriers et comptes rendus', x: 'De la prise de notes au document final, relu et signé.' },
      { t: 'Saisie, extraction, classement', x: 'Factures, formulaires, pièces jointes : fiabiliser sans tout ressaisir.' },
      { t: 'Agenda, réunions, déplacements', x: 'Préparer, synthétiser, relancer.' },
      { t: 'Le poste de demain', x: 'Coordination, contrôle qualité, relation : où prendre de la valeur.' },
    ],
    pourquoi: 'Le support administratif est la famille de métiers où l’usage professionnel de l’IA est déjà le plus répandu dans l’étude d’Anthropic : environ 42 % des tâches. La saisie de données figure parmi les métiers les plus couverts (67 %).',
    metiers: [{ slug: 'assistant-administratif', label: 'Assistant administratif' }, { slug: 'secretaire-medicale', label: 'Secrétaire médicale' }],
  },
  {
    slug: 'ia-relation-client', title: 'L’IA pour la relation client', famille: 'metiers', status: 'bientot', vague: 1,
    price: '79 € TTC', duration: '3 h', level: 'Débutant',
    summary: 'Réponses écrites, bases de connaissances, assistants conversationnels : garder la main sur la relation.',
    public: 'Conseillers clientèle, chargés de support, téléconseillers, responsables de service client.',
    prerequis: 'Aucun.',
    objectifs: ['Répondre plus vite à l’écrit sans perdre le ton de la marque', 'Construire une base de réponses fiable', 'Comprendre le fonctionnement d’un assistant conversationnel', 'Se positionner sur les demandes complexes et sensibles'],
    programme: [
      { t: 'Ce qui change dans les centres de contact', x: 'Assistants, routage, synthèse d’appels : état des lieux.' },
      { t: 'Répondre à l’écrit', x: 'Brouillons de réponses, reformulation, gestion des réclamations.' },
      { t: 'La base de connaissances', x: 'Rédiger des réponses types que l’IA peut réutiliser sans erreur.' },
      { t: 'Travailler avec un assistant conversationnel', x: 'Reprendre la main, corriger, signaler.' },
      { t: 'La valeur humaine', x: 'Situations sensibles, fidélisation, résolution de cas complexes.' },
    ],
    pourquoi: 'Les conseillers clientèle arrivent au deuxième rang des métiers les plus couverts par l’usage observé dans l’étude d’Anthropic.',
    metiers: [{ slug: 'conseiller-relation-client', label: 'Conseiller relation client' }],
  },
  {
    slug: 'ia-comptabilite-gestion', title: 'L’IA pour la comptabilité et la gestion', famille: 'metiers', status: 'bientot', vague: 2,
    price: '79 € TTC', duration: '3 h', level: 'Intermédiaire',
    summary: 'Pièces, rapprochements, analyses et notes de synthèse : ce que l’IA accélère, ce qu’il faut toujours contrôler.',
    public: 'Comptables, assistants comptables, gestionnaires de paie, contrôleurs de gestion, analystes financiers.',
    prerequis: 'Pratique d’un tableur.',
    objectifs: ['Accélérer le traitement des pièces et les rapprochements', 'Produire analyses et commentaires de gestion', 'Mettre en place des contrôles sur ce que l’IA produit', 'Se positionner sur le conseil'],
    programme: [
      { t: 'La comptabilité face à l’IA', x: 'Outils intégrés, facturation électronique, ce qui est déjà automatisé.' },
      { t: 'Pièces et rapprochements', x: 'Extraction, catégorisation, anomalies.' },
      { t: 'Analyse et tableaux de bord', x: 'Écarts, tendances, commentaires de gestion.' },
      { t: 'Contrôler l’IA', x: 'Pistes d’audit, erreurs typiques, responsabilité.' },
      { t: 'Vers le conseil', x: 'Expliquer les chiffres, accompagner les décisions.' },
    ],
    pourquoi: 'Gestion, finance et RH : 28 % des tâches déjà couvertes par un usage observé de l’IA, pour 94 % théoriquement concernées (Anthropic). Les analystes financiers figurent parmi les métiers les plus exposés.',
    metiers: [{ slug: 'comptable', label: 'Comptable' }, { slug: 'gestionnaire-de-paie', label: 'Gestionnaire de paie' }],
  },
  {
    slug: 'ia-ressources-humaines', title: 'L’IA pour les ressources humaines', famille: 'metiers', status: 'bientot', vague: 2,
    price: '79 € TTC', duration: '3 h', level: 'Tous niveaux',
    summary: 'Recrutement, formation, administration du personnel : des usages utiles et un cadre strict.',
    public: 'Chargés et responsables RH, recruteurs, gestionnaires de formation, dirigeants de TPE qui gèrent le personnel.',
    prerequis: 'Aucun.',
    objectifs: ['Rédiger offres, fiches de poste et supports de formation', 'Préparer entretiens et plans de développement des compétences', 'Connaître les usages interdits ou encadrés en recrutement', 'Accompagner les salariés dont le poste change'],
    programme: [
      { t: 'Les RH face à l’IA', x: 'Usages courants et usages à haut risque.' },
      { t: 'Recruter', x: 'Offres, fiches de poste, préparation d’entretien, sans tri automatisé des candidats.' },
      { t: 'Former et développer les compétences', x: 'Cartographie des compétences, plans de formation.' },
      { t: 'Le cadre', x: 'Règlement européen sur l’IA, RGPD, dialogue social.' },
      { t: 'Accompagner la transformation', x: 'Annoncer, former, faire évoluer les postes.' },
    ],
    pourquoi: 'Les métiers RH relèvent de la famille « gestion et finance » de l’étude d’Anthropic (28 % d’usage observé). Ils sont aussi en première ligne pour accompagner les autres métiers.',
    metiers: [{ slug: 'charge-de-recrutement', label: 'Chargé de recrutement' }],
  },
  {
    slug: 'ia-managers', title: 'Manager une équipe qui travaille avec l’IA', famille: 'decideurs', status: 'bientot', vague: 2,
    price: '79 € TTC', duration: '3 h', level: 'Intermédiaire',
    summary: 'Repérer les usages, fixer les règles, réorganiser le travail et faire monter l’équipe en compétences.',
    public: 'Managers de proximité, chefs de service, dirigeants de TPE et PME.',
    prerequis: 'Encadrer au moins une personne, ou s’y préparer.',
    objectifs: ['Utiliser l’IA pour ses propres tâches de manager', 'Cartographier les usages de son équipe', 'Fixer des règles claires et réalistes', 'Réorganiser les rôles sans perdre les compétences clés'],
    programme: [
      { t: 'Vos tâches de manager', x: 'Synthèses, préparation de réunions, suivi, écrits.' },
      { t: 'Ce que fait déjà votre équipe', x: 'Usages déclarés, usages cachés, risques.' },
      { t: 'Des règles qui tiennent', x: 'Charte, outils autorisés, vérification.' },
      { t: 'Réorganiser le travail', x: 'Tâches, rôles, charge, montée en compétences.' },
      { t: 'Parler de l’IA à son équipe', x: 'Inquiétudes, perspectives, dialogue.' },
    ],
    pourquoi: 'Management : 25 % des tâches déjà couvertes par un usage observé de l’IA, pour 92 % théoriquement concernées (Anthropic).',
    metiers: [{ slug: 'chef-de-projet', label: 'Chef de projet' }],
  },
  {
    slug: 'ia-communication-marketing', title: 'L’IA pour la communication et le marketing', famille: 'metiers', status: 'bientot', vague: 2,
    price: '79 € TTC', duration: '3 h', level: 'Intermédiaire',
    summary: 'Contenus, visuels, études et campagnes : produire plus, sans perdre la voix ni la qualité.',
    public: 'Chargés de communication et de marketing, rédacteurs, community managers, responsables de petites structures.',
    prerequis: 'Aucun.',
    objectifs: ['Produire des contenus avec une ligne éditoriale tenue', 'Créer des visuels simples et en connaître les droits', 'Analyser une cible et des retours clients', 'Organiser une chaîne de production avec relecture humaine'],
    programme: [
      { t: 'Ce qui change dans les métiers du contenu', x: 'Volumes, prix, nouvelles attentes.' },
      { t: 'Écrire avec une voix', x: 'Guide de style, déclinaisons, relecture.' },
      { t: 'Images et vidéos', x: 'Outils de génération, droits, mentions.' },
      { t: 'Études et analyses', x: 'Avis clients, veille, segmentation.' },
      { t: 'Votre chaîne de production', x: 'Qui fait quoi, où l’humain décide.' },
    ],
    pourquoi: 'Arts, communication et médias : 20 % des tâches déjà couvertes par un usage observé de l’IA, pour 85 % théoriquement concernées (Anthropic).',
    metiers: [{ slug: 'charge-de-communication', label: 'Chargé de communication' }, { slug: 'charge-marketing', label: 'Chargé marketing' }, { slug: 'redacteur-web', label: 'Rédacteur web' }, { slug: 'social-media-manager', label: 'Social media manager' }],
  },
  {
    slug: 'ia-commerciaux', title: 'L’IA pour les commerciaux', famille: 'metiers', status: 'bientot', vague: 2,
    price: '79 € TTC', duration: '2 h 30', level: 'Débutant',
    summary: 'Préparer ses rendez-vous, prospecter, rédiger ses propositions et suivre ses clients plus efficacement.',
    public: 'Commerciaux terrain et sédentaires, chargés d’affaires, indépendants qui vendent leurs services.',
    prerequis: 'Aucun.',
    objectifs: ['Préparer un rendez-vous en dix minutes', 'Rédiger des messages de prospection personnalisés', 'Produire propositions et comptes rendus', 'Tenir son suivi client à jour'],
    programme: [
      { t: 'La vente face à l’IA', x: 'Ce qui s’automatise, ce qui reste une affaire de relation.' },
      { t: 'Préparer un rendez-vous', x: 'Recherche, questions, objections.' },
      { t: 'Prospecter', x: 'Messages personnalisés, sans spam ni données illicites.' },
      { t: 'Propositions et suivi', x: 'Devis commentés, comptes rendus, relances.' },
    ],
    pourquoi: 'Vente : 18 % des tâches déjà couvertes par un usage observé de l’IA, pour 72 % théoriquement concernées (Anthropic).',
    metiers: [{ slug: 'commercial', label: 'Commercial' }, { slug: 'agent-immobilier', label: 'Agent immobilier' }],
  },
  {
    slug: 'ia-juridique', title: 'L’IA pour les métiers du droit', famille: 'metiers', status: 'bientot', vague: 3,
    price: '79 € TTC', duration: '3 h', level: 'Intermédiaire',
    summary: 'Recherche, synthèse et rédaction juridiques : gagner du temps sans jamais céder sur la vérification.',
    public: 'Juristes, assistants juridiques, collaborateurs de cabinet, chargés de conformité.',
    prerequis: 'Pratique professionnelle du droit.',
    objectifs: ['Synthétiser contrats et décisions', 'Rédiger des premières versions d’actes courants', 'Vérifier systématiquement références et jurisprudence', 'Respecter le secret professionnel'],
    programme: [
      { t: 'Le droit face à l’IA', x: 'Outils spécialisés, outils généralistes, limites.' },
      { t: 'Lire et synthétiser', x: 'Contrats, décisions, dossiers volumineux.' },
      { t: 'Rédiger', x: 'Clauses, courriers, notes : brouillon et contrôle.' },
      { t: 'Vérifier', x: 'Références inventées : méthode de contrôle.' },
      { t: 'Confidentialité et déontologie', x: 'Ce qu’on peut confier, à quel outil.' },
    ],
    pourquoi: 'Juridique : 88 % des tâches théoriquement concernées, 15 % déjà couvertes en pratique (Anthropic). L’écart laisse le temps de se former, à condition de commencer.',
    metiers: [{ slug: 'juriste', label: 'Juriste' }],
  },
  {
    slug: 'coder-avec-l-ia', title: 'Développer avec l’IA', famille: 'metiers', status: 'bientot', vague: 3,
    price: '79 € TTC', duration: '4 h', level: 'Intermédiaire',
    summary: 'Assistants de code et agents : produire, relire et tester, en gardant la maîtrise de l’architecture.',
    public: 'Développeurs, techniciens, analystes de données, profils techniques en reconversion.',
    prerequis: 'Savoir programmer dans au moins un langage.',
    objectifs: ['Utiliser un assistant de code au quotidien', 'Confier des tâches à un agent et relire son travail', 'Tester et sécuriser du code généré', 'Se positionner sur la conception et la revue'],
    programme: [
      { t: 'Le métier de développeur en 2026', x: 'Ce que montrent les données d’usage.' },
      { t: 'L’assistant au quotidien', x: 'Complétion, explication, refactorisation.' },
      { t: 'Travailler avec un agent', x: 'Découper, cadrer, relire.' },
      { t: 'Qualité et sécurité', x: 'Tests, failles typiques, dépendances.' },
      { t: 'Ce qui prend de la valeur', x: 'Conception, revue, connaissance du métier client.' },
    ],
    pourquoi: 'Les programmeurs sont le métier le plus couvert par l’usage observé dans l’étude d’Anthropic : 75 % de leurs tâches.',
    metiers: [{ slug: 'developpeur', label: 'Développeur' }],
  },

  // ─────────────────────────────── Automatiser
  {
    slug: 'automatiser-ses-taches-administratives', title: 'Automatiser ses tâches administratives', famille: 'automatiser', status: 'bientot', vague: 1,
    price: '19 € TTC', duration: '4 h', level: 'Intermédiaire',
    summary: 'Courriers, comptes rendus, relances, classement : des automatisations simples, sans développeur.',
    guide: { label: 'Lire le guide gratuit', href: '/actualites/automatiser-taches-administratives-guide/' },
    public: 'Indépendants, dirigeants de TPE, assistants et gestionnaires qui répètent les mêmes tâches chaque semaine.',
    prerequis: 'Utiliser un assistant IA régulièrement.',
    objectifs: ['Repérer les tâches qui valent la peine d’être automatisées', 'Construire une automatisation avec des outils sans code', 'Relier messagerie, tableur et assistant IA', 'Surveiller et corriger une automatisation'],
    programme: [
      { t: 'Que faut-il automatiser ?', x: 'Fréquence, durée, risque : une grille simple.' },
      { t: 'Les outils sans code', x: 'Principes communs, choix d’un outil.' },
      { t: 'Première automatisation', x: 'Un courriel entrant classé, résumé et transmis.' },
      { t: 'Documents et relances', x: 'Modèles remplis automatiquement, relances programmées.' },
      { t: 'Garder le contrôle', x: 'Journal, alertes, validation humaine.' },
    ],
    pourquoi: 'Dans l’étude d’Anthropic, les tâches à la fois théoriquement faisables et déjà observées sont d’abord administratives : c’est là que l’automatisation rapporte le plus vite.',
  },
  {
    slug: 'devenir-un-professionnel-augmente', title: 'Devenir un professionnel augmenté par l’IA', famille: 'automatiser', status: 'bientot', vague: 2,
    price: '49 € TTC', duration: '5 h', level: 'Intermédiaire',
    summary: 'Passer de l’essai à la méthode : une organisation de travail où l’IA prend sa place, tâche par tâche.',
    public: 'Professionnels qui utilisent déjà l’IA par moments et veulent en faire une méthode de travail.',
    prerequis: 'Avoir suivi « Maîtriser les outils IA au quotidien » ou un niveau équivalent.',
    objectifs: ['Cartographier sa semaine et choisir où l’IA intervient', 'Construire ses assistants personnalisés', 'Mesurer le temps réellement gagné', 'Réinvestir ce temps dans des tâches à valeur'],
    programme: [
      { t: 'Votre semaine, tâche par tâche', x: 'Inventaire et priorités.' },
      { t: 'Assistants personnalisés', x: 'Consignes, documents de référence, modèles.' },
      { t: 'Chaîner les tâches', x: 'De la demande au livrable, en plusieurs étapes.' },
      { t: 'Mesurer', x: 'Temps gagné, qualité, erreurs évitées.' },
      { t: 'Réinvestir le temps gagné', x: 'Compétences, relation, projets.' },
    ],
  },

  // ─────────────────────────────── Carrière
  {
    slug: 'preparer-une-reconversion', title: 'Préparer une évolution ou une reconversion', famille: 'carriere', status: 'bientot', vague: 2,
    price: '49 € TTC', duration: '4 h', level: 'Tous niveaux',
    summary: 'Faire le point, explorer les métiers moins exposés, construire son plan et son financement.',
    public: 'Salariés dont le métier change, demandeurs d’emploi, personnes en réflexion sur leur avenir professionnel.',
    prerequis: 'Aucun. Le diagnostic métier gratuit est conseillé avant de commencer.',
    objectifs: ['Faire le bilan de ses compétences transférables', 'Explorer des métiers proches et moins exposés', 'Comparer formations et dispositifs de financement existants', 'Construire un plan d’action daté'],
    programme: [
      { t: 'Où en est votre métier', x: 'Lire son exposition sans dramatiser.' },
      { t: 'Vos compétences transférables', x: 'Ce que vous savez faire, au-delà de l’intitulé de poste.' },
      { t: 'Les métiers passerelles', x: 'Proximité de compétences, perspectives, exposition.' },
      { t: 'Se former et se financer', x: 'Dispositifs existants, interlocuteurs, démarches.' },
      { t: 'Votre plan', x: 'Étapes, calendrier, premiers contacts.' },
    ],
    pourquoi: 'L’étude d’Anthropic ne constate pas de hausse générale du chômage dans les métiers exposés, mais des évolutions de tâches rapides : c’est le moment de préparer la suite, pas de la subir.',
  },
  {
    slug: 'debuter-sa-carriere', title: 'Décrocher un premier emploi à l’heure de l’IA', famille: 'carriere', status: 'bientot', vague: 3,
    price: '49 € TTC', duration: '2 h', level: 'Débutant',
    summary: 'Jeunes diplômés et étudiants : ce que les employeurs attendent désormais, et comment le montrer.',
    public: 'Étudiants, jeunes diplômés, personnes en recherche d’un premier emploi ou d’une alternance.',
    prerequis: 'Aucun.',
    objectifs: ['Comprendre comment l’IA change les postes de débutant', 'Choisir des compétences qui font la différence', 'Utiliser l’IA dans sa recherche, sans s’uniformiser', 'Valoriser ses usages de l’IA en entretien'],
    programme: [
      { t: 'Les postes de débutant changent', x: 'Ce que montrent les premières données.' },
      { t: 'Les compétences qui comptent', x: 'Ce que l’IA ne remplace pas, ce qu’elle demande en plus.' },
      { t: 'Chercher avec l’IA', x: 'Candidatures, préparation, veille, sans copier-coller.' },
      { t: 'Le montrer', x: 'Projets, portfolio, entretien.' },
    ],
    pourquoi: 'L’étude d’Anthropic relève une baisse d’environ 14 % du taux d’accès à l’emploi des 22-25 ans dans les métiers exposés depuis 2022, un signal encore fragile mais à suivre.',
  },
  // ─────────────────────────────── Formations ajoutées avec le catalogue modulaire (décembre 2026)
  {
    slug: 'comptes-rendus-de-reunion', title: 'Comptes rendus de réunion avec l’IA', famille: 'taches', status: 'bientot', vague: 1,
    price: '19 € TTC', duration: '', level: 'Tous niveaux',
    summary: 'Préparer, transcrire et rédiger des comptes rendus fidèles le jour même, en respectant les règles.',
    public: 'Toute personne qui anime ou suit des réunions et doit en rendre compte.',
    prerequis: 'Avoir accès à un assistant IA autorisé par son employeur.',
    objectifs: ['Préparer un ordre du jour minuté', 'Obtenir un compte rendu structuré à partir de notes', 'Savoir quand enregistrer, et quand prendre des notes', 'Vérifier un compte rendu avant envoi'],
    programme: [],
  },
  {
    slug: 'ecrire-plus-vite-et-mieux', title: 'Écrire plus vite et mieux avec l’IA', famille: 'taches', status: 'bientot', vague: 1,
    price: '19 € TTC', duration: '', level: 'Tous niveaux',
    summary: 'Courriels, courriers et textes en langue étrangère : des demandes précises, une relecture adaptée, des modèles réutilisables.',
    public: 'Toute personne qui écrit beaucoup dans son travail : assistants, gestionnaires, agents, cadres.',
    prerequis: 'Aucun.',
    objectifs: ['Formuler une demande d’écriture précise', 'Rédiger et reformuler courriels et courriers', 'Traduire avec les bonnes précautions', 'Constituer sa bibliothèque de demandes'],
    programme: [],
  },
  {
    slug: 'analyser-documents-et-chiffres', title: 'Analyser documents et chiffres avec l’IA', famille: 'taches', status: 'bientot', vague: 1,
    price: '19 € TTC', duration: '', level: 'Tous niveaux',
    summary: 'Résumer un document long, analyser un tableau de données et vérifier chaque résultat avant de s’en servir.',
    public: 'Gestionnaires, chargés de mission, cadres et agents qui lisent des dossiers et manipulent des chiffres.',
    prerequis: 'Utiliser un tableur à un niveau simple.',
    objectifs: ['Obtenir un résumé fidèle d’un document long', 'Faire analyser un tableau et contrôler les calculs', 'Repérer une erreur dans une réponse'],
    programme: [],
  },
  {
    slug: 'rechercher-et-verifier-l-information', title: 'Rechercher et vérifier l’information avec l’IA', famille: 'taches', status: 'bientot', vague: 1,
    price: '19 € TTC', duration: '', level: 'Tous niveaux',
    summary: 'Faire une recherche ou une veille avec un assistant IA, remonter aux sources et repérer les inventions.',
    public: 'Toute personne qui s’informe pour son travail : chargés d’études, communicants, juristes, agents, dirigeants.',
    prerequis: 'Aucun.',
    objectifs: ['Mener une recherche avec sources citées', 'Remonter à la source primaire', 'Repérer une source inventée', 'Mettre en place une veille simple'],
    programme: [],
  },
  {
    slug: 'creer-son-assistant-ia', title: 'Créer son assistant IA', famille: 'automatiser', status: 'bientot', vague: 2,
    price: '19 € TTC', duration: '', level: 'Intermédiaire',
    summary: 'Configurer un assistant personnalisé pour une tâche qui revient souvent, avec des instructions et des documents de référence.',
    public: 'Utilisateurs réguliers d’un assistant IA qui veulent gagner du temps sur des tâches récurrentes.',
    prerequis: 'Utiliser déjà un assistant IA de temps en temps.',
    objectifs: ['Écrire des instructions claires et testables', 'Choisir les documents à confier', 'Tester et améliorer son assistant', 'Réutiliser ses meilleures demandes'],
    programme: [],
  },
  {
    slug: 'ia-agents-service-public', title: 'L’IA pour les agents du service public', famille: 'metiers', status: 'bientot', vague: 1,
    price: '79 € TTC', duration: '', level: 'Débutant',
    summary: 'Courriers, notes, comptes rendus, accueil des usagers : utiliser l’IA dans une collectivité ou une administration, avec les garde-fous du service public.',
    public: 'Agents des collectivités, intercommunalités et administrations, de tous services.',
    prerequis: 'Aucun.',
    objectifs: ['Gagner du temps sur l’écrit administratif', 'Répondre aux usagers en langage clair', 'Protéger les données des usagers', 'Connaître les règles propres au service public'],
    programme: [],
  },
  {
    slug: 'piloter-l-ia-dans-sa-pme', title: 'Piloter l’IA dans sa PME', famille: 'decideurs', status: 'bientot', vague: 1,
    price: '99 € TTC', duration: '', level: 'Tous niveaux',
    summary: 'Où l’IA crée de la valeur, par quoi commencer, quelles obligations respecter, comment acheter et embarquer ses équipes.',
    public: 'Dirigeants de TPE et de PME, créateurs d’entreprise, responsables d’activité.',
    prerequis: 'Aucun.',
    objectifs: ['Repérer les usages qui créent de la valeur', 'Prioriser et lancer un premier cas d’usage', 'Connaître ses obligations (AI Act, RGPD)', 'Acheter un outil et embarquer ses équipes'],
    programme: [],
  },
  {
    slug: 'elus-decideurs-ia-emploi-territoire', title: 'Élus et décideurs publics : l’IA, l’emploi et le territoire', famille: 'decideurs', status: 'bientot', vague: 1,
    price: 'Sur devis', duration: '', level: 'Tous niveaux',
    summary: 'Comprendre l’IA, lire ses effets sur l’emploi local, connaître les obligations et acheter avec discernement.',
    public: 'Élus, directeurs généraux des services, cadres des Régions, Départements, intercommunalités et communes.',
    prerequis: 'Aucun.',
    objectifs: ['Expliquer simplement l’IA générative', 'Lire les données d’emploi d’un territoire', 'Connaître les obligations du service public et de l’AI Act', 'Acheter un outil IA en commande publique'],
    programme: [],
  },
  {
    slug: 'accompagner-ses-publics-face-a-l-ia', title: 'Accompagner ses publics face à l’IA', famille: 'decideurs', status: 'bientot', vague: 1,
    price: '79 € TTC', duration: '', level: 'Débutant',
    summary: 'Pour les conseillers emploi et insertion : utiliser l’IA dans son accompagnement et apprendre à ses publics à s’en servir sans danger.',
    public: 'Conseillers de France Travail, des missions locales, des PLIE, de Cap emploi et des structures d’insertion.',
    prerequis: 'Aucun.',
    objectifs: ['Préparer entretiens et ateliers sans exposer les données', 'Lire un métier en tâches pour orienter', 'Aider à construire des candidatures vraies', 'Animer un atelier sur l’IA et la recherche d’emploi'],
    programme: [],
  },
  {
    slug: 'chercher-un-emploi-avec-l-ia', title: 'Chercher un emploi avec l’IA', famille: 'carriere', status: 'bientot', vague: 1,
    price: '49 € TTC', duration: '', level: 'Débutant',
    summary: 'Décoder les annonces, adapter son CV sans mentir, préparer ses entretiens avec un recruteur simulé.',
    public: 'Demandeurs d’emploi, jeunes en recherche et personnes en reconversion, accompagnés ou non.',
    prerequis: 'Aucun.',
    objectifs: ['Décoder une offre d’emploi', 'Adapter son CV avec des faits vrais', 'S’entraîner à l’entretien', 'Protéger ses données personnelles'],
    programme: [],
  },
  ...fichesMetiers,
  ...fichesExpertes,
];

/**
 * Chaque fiche reliée à une formation de lib/courses prend sa durée et son programme réels (la liste des modules).
 * Une formation hors brouillon devient « disponible ».
 */
export const formations: Formation[] = fiches.map((f) => {
  const c = getCourse(f.course ?? f.slug);
  if (!c) return f;
  const open = !c.draft;
  return {
    ...f,
    duration: c.duration,
    programme: c.modules.map((m) => ({ t: m.title, x: m.summary })),
    status: open ? 'disponible' : f.status,
    // Formation gratuite : la carte mène au parcours. Payante : à la fiche, qui présente l'offre et la demande d'accès.
    href: open && c.free ? `/academie/${c.slug}/` : f.href,
  };
});

export const getFormation = (slug: string) => formations.find((f) => f.slug === slug);
/** Formations liées à une fiche métier (/carriere/metiers/[slug]/). */
export const formationsDuMetier = (metier: string) => formations.filter((f) => f.metiers?.some((m) => m.slug === metier));
export const getFamille = (slug: Famille) => familles.find((f) => f.slug === slug)!;
