import type { Etude } from './types';

/**
 * Étude d'exemple : territoire FICTIF, chiffres locaux FICTIFS.
 * Sert de maquette pour le gabarit « Diagnostic territorial » et ses exports.
 * Seuls les chiffres nationaux et mondiaux du bloc « contexte » sont réels et sourcés.
 */
export const etudeExemple: Etude = {
  slug: 'exemple',
  gabarit: 'diagnostic-territorial',
  titre: 'L’IA et le travail dans le Val d’Ormeau',
  sousTitre: 'Diagnostic des métiers et des emplois exposés, scénarios 2030 et plan d’action',
  commanditaire: 'Communauté d’agglomération du Val d’Ormeau (territoire fictif)',
  perimetre: { nom: 'Val d’Ormeau', type: 'Communauté d’agglomération', code: '000000000', population: 182_000, emplois: 71_400 },
  date: '2026-12-17',
  version: 'Maquette v0.1',
  exemple: true,

  synthese: {
    chiffres: [
      { valeur: '71 400', libelle: 'emplois sur le territoire', source: ['insee-emploi'] },
      { valeur: '13,7 %', libelle: 'des emplois fortement transformés par l’IA d’ici 2030', source: ['oit-2025', 'insee-emploi'] },
      { valeur: '30 %', libelle: 'des emplois augmentés : mêmes métiers, nouvelles tâches', source: ['oit-2025', 'insee-emploi'] },
      { valeur: '4 200', libelle: 'agents administratifs et comptables, premier métier concerné', source: ['insee-emploi'] },
      { valeur: '1 850', libelle: 'projets de recrutement en 2026 sur les métiers peu exposés', source: ['bmo-2026'] },
    ],
    messages: [
      'Le territoire est moins exposé que la moyenne des métropoles, mais ses emplois de bureau, concentrés dans les services aux entreprises et l’administration, changeront vite.',
      'L’IA transforme d’abord des tâches, pas des métiers entiers : la plupart des postes concernés évoluent plutôt qu’ils ne disparaissent.',
      'Les publics les plus fragiles sont les salariés de plus de 50 ans peu qualifiés des fonctions support, et les jeunes qui visent ces mêmes fonctions.',
    ],
    recommandations: [
      'Former en priorité 1 500 salariés des fonctions administratives et comptables aux outils d’IA, via les entreprises et les OPCO.',
      'Ouvrir un parcours de reconversion vers les métiers en tension peu exposés (soin, maintenance, logistique).',
      'Sensibiliser les 2 300 TPE et commerçants à l’usage de l’IA, en partenariat avec la CCI et la CMA.',
      'Préparer les 1 100 agents de la collectivité, en commençant par l’accueil et la gestion administrative.',
      'Mettre en place un baromètre annuel pour suivre les transformations.',
    ],
  },

  contexte: {
    paragraphes: [
      'L’intelligence artificielle générative sait désormais rédiger, résumer, classer, traduire et produire du code. Ce sont des tâches présentes dans une grande partie des emplois de bureau. Son effet principal est de transformer le contenu des métiers : certaines tâches sont automatisées, d’autres sont accélérées, d’autres encore restent humaines.',
      'Les travaux de l’Organisation internationale du travail distinguent les emplois dont la majorité des tâches peuvent être automatisées et ceux où l’IA vient en appui. Les premiers sont concentrés dans les fonctions administratives, les seconds dans les métiers qualifiés de l’information, de la gestion et du conseil.',
      'Pour un territoire, l’enjeu n’est donc pas de compter des emplois « supprimés », mais d’identifier les métiers qui changent, les personnes qui auront besoin d’être formées et les passerelles vers les métiers qui recrutent.',
    ],
    chiffres: [
      { valeur: '1 sur 4', libelle: 'emplois dans le monde exposés à l’IA générative', source: ['oit-2025'] },
      { valeur: '2,28 M', libelle: 'projets de recrutement en France en 2026', source: ['bmo-2026'] },
    ],
  },

  portrait: {
    texte: 'Le Val d’Ormeau compte 71 400 emplois pour 182 000 habitants. Le tissu est dominé par le commerce, la santé et l’action sociale, et un pôle de services aux entreprises installé autour de la gare. L’industrie, plus réduite, reste un employeur important dans l’agroalimentaire.',
    secteurs: [
      { nom: 'Commerce', emplois: 11_200 },
      { nom: 'Santé et action sociale', emplois: 10_900 },
      { nom: 'Administration publique', emplois: 8_600 },
      { nom: 'Services aux entreprises', emplois: 8_100 },
      { nom: 'Industrie', emplois: 7_400 },
      { nom: 'Construction', emplois: 5_900 },
      { nom: 'Transport et logistique', emplois: 5_300 },
      { nom: 'Enseignement', emplois: 4_800 },
      { nom: 'Autres services', emplois: 9_200 },
    ],
    indicateurs: [
      { valeur: '27 %', libelle: 'des actifs ont plus de 50 ans', source: ['insee-emploi'] },
      { valeur: '8,1 %', libelle: 'taux de chômage', source: ['insee-emploi'] },
      { valeur: '6 400', libelle: 'établissements employeurs', source: ['insee-emploi'] },
    ],
    source: ['insee-emploi', 'bmo-2026'],
  },

  exposition: {
    texte: 'En croisant l’indice d’exposition de l’OIT avec la structure de l’emploi local, 9 800 emplois relèvent de métiers fortement transformés et 21 600 de métiers augmentés. Plus de la moitié des emplois restent peu exposés, principalement dans le soin, le bâtiment, la logistique et le commerce de proximité.',
    repartition: { transforme: 9_800, augmente: 21_600, 'peu-expose': 40_000 },
    metiers: [
      { metier: 'Agents administratifs et secrétaires', emplois: 4_200, niveau: 'transforme', tendance: 'Saisie, courrier et classement largement automatisables' },
      { metier: 'Employés de la comptabilité', emplois: 1_900, niveau: 'transforme', tendance: 'Rapprochements et écritures pris en charge par les outils' },
      { metier: 'Conseillers relation client à distance', emplois: 1_600, niveau: 'transforme', tendance: 'Premier niveau de réponse confié à des assistants' },
      { metier: 'Cadres administratifs et financiers', emplois: 2_700, niveau: 'augmente', tendance: 'Analyse et reporting accélérés' },
      { metier: 'Enseignants et formateurs', emplois: 4_100, niveau: 'augmente', tendance: 'Préparation et évaluation assistées' },
      { metier: 'Commerciaux', emplois: 3_300, niveau: 'augmente', tendance: 'Prospection et propositions assistées' },
      { metier: 'Aides-soignants et infirmiers', emplois: 5_200, niveau: 'peu-expose', tendance: 'Soin humain, IA limitée au dossier patient' },
      { metier: 'Ouvriers du bâtiment', emplois: 3_800, niveau: 'peu-expose', tendance: 'Peu d’effet direct, outils de chiffrage' },
    ],
    source: ['oit-2025', 'insee-emploi'],
  },

  zooms: [
    {
      titre: 'Fonctions administratives et comptables',
      emplois: 6_100, niveau: 'transforme',
      constat: 'Premier gisement d’emplois concernés. Les tâches de saisie, de tri et de rédaction courante seront prises en charge par l’IA dans la plupart des structures d’ici 2030.',
      taches: { change: ['Saisie et contrôle de pièces', 'Rédaction de courriers types', 'Classement et recherche de documents'], reste: ['Relation avec les usagers et les clients', 'Traitement des cas particuliers', 'Contrôle et validation'] },
      competences: ['Utiliser un assistant IA au quotidien', 'Vérifier une production automatique', 'Automatiser un processus simple'],
      passerelles: ['Gestionnaire de paie', 'Assistant RH', 'Technicien support'],
    },
    {
      titre: 'Commerce et relation client',
      emplois: 14_500, niveau: 'augmente',
      constat: 'Le commerce de proximité est peu exposé, mais la relation client à distance et les fonctions commerciales vont changer de contenu.',
      taches: { change: ['Réponses aux questions fréquentes', 'Rédaction d’offres', 'Suivi des commandes'], reste: ['Conseil en magasin', 'Négociation', 'Fidélisation'] },
      competences: ['Piloter un assistant de réponse', 'Personnaliser une offre avec l’IA', 'Analyser les retours clients'],
      passerelles: ['Conseiller de vente expert', 'Chargé de clientèle', 'Responsable de rayon'],
    },
    {
      titre: 'Santé et action sociale',
      emplois: 10_900, niveau: 'peu-expose',
      constat: 'Secteur peu exposé et en tension : il recrute et peut accueillir des personnes en reconversion venant des fonctions administratives.',
      taches: { change: ['Tenue du dossier patient', 'Planification des tournées'], reste: ['Soin', 'Accompagnement', 'Coordination des équipes'] },
      competences: ['Outils numériques de coordination', 'Usage responsable des données de santé'],
      passerelles: ['Secrétaire médical', 'Assistant de soins en gérontologie', 'Coordinateur de parcours'],
    },
  ],

  adaptation: {
    texte: 'Le territoire dispose d’acteurs capables de porter l’adaptation, mais l’offre de formation à l’IA reste rare et peu connue des salariés comme des petites entreprises.',
    publics: [
      { nom: 'Salariés de plus de 50 ans des fonctions support', constat: 'Environ 1 700 personnes, peu formées au numérique, les plus exposées au risque de décrochage.' },
      { nom: 'Jeunes de 16 à 25 ans', constat: 'Une partie vise des métiers administratifs qui recruteront moins : à orienter tôt.' },
      { nom: 'Demandeurs d’emploi', constat: 'Environ 7 300 personnes, dont un tiers venant des fonctions administratives et commerciales.' },
      { nom: 'TPE et commerçants', constat: '2 300 entreprises de moins de 10 salariés, rarement accompagnées sur l’IA.' },
    ],
    acteurs: ['Agence France Travail', 'Mission locale', 'CCI et CMA', 'OPCO présents sur le territoire', 'Lycées et organismes de formation', 'Services de la collectivité'],
  },

  scenarios: {
    texte: 'Trois scénarios encadrent le rythme de diffusion de l’IA dans les entreprises du territoire. Ils ne prédisent pas l’avenir : ils donnent des ordres de grandeur pour dimensionner l’action.',
    liste: [
      { nom: 'Prudent', hypothese: 'Adoption lente, limitée aux grandes structures', transformes2030: 5_200, augmentes2030: 14_000 },
      { nom: 'Central', hypothese: 'Adoption générale des outils bureautiques avec IA', transformes2030: 9_800, augmentes2030: 21_600 },
      { nom: 'Accéléré', hypothese: 'Agents IA déployés dans la plupart des PME', transformes2030: 14_100, augmentes2030: 26_300 },
    ],
  },

  plan: {
    texte: 'Cinq actions, classées par priorité. Les coûts sont des ordres de grandeur, à préciser avec les partenaires.',
    actions: [
      { titre: 'Former les fonctions support', detail: '1 500 salariés formés aux outils d’IA en ligne, financés avec les OPCO.', pilote: 'Collectivité, OPCO, entreprises', delai: '6 à 18 mois', cout: '40 à 90 k€', priorite: 1 },
      { titre: 'Parcours de reconversion', detail: 'Passerelles vers le soin, la maintenance et la logistique, avec France Travail.', pilote: 'France Travail, Mission locale', delai: '12 à 24 mois', cout: 'Financements existants', priorite: 1 },
      { titre: 'Sensibiliser les TPE et commerçants', detail: 'Ateliers et accès à une formation en ligne pour 2 300 entreprises.', pilote: 'CCI, CMA, collectivité', delai: '3 à 12 mois', cout: '15 à 30 k€', priorite: 2 },
      { titre: 'Préparer les agents', detail: 'Plan de formation des 1 100 agents, en commençant par l’accueil.', pilote: 'Collectivité, CNFPT', delai: '6 à 12 mois', cout: '20 à 45 k€', priorite: 2 },
      { titre: 'Baromètre annuel', detail: 'Mise à jour des indicateurs et enquête auprès des entreprises.', pilote: 'Collectivité', delai: 'Chaque année', cout: '3 à 6 k€ par an', priorite: 3 },
    ],
  },

  methode: [
    'L’exposition des métiers est estimée à partir de l’indice de l’OIT (2025), établi pour chaque profession de la classification internationale ISCO-08, rapproché des métiers français.',
    'L’emploi local par métier et par secteur provient de l’INSEE ; les besoins de recrutement de l’enquête Besoins en main-d’œuvre de France Travail.',
    'Les métiers sont classés en trois niveaux : fortement transformés (la majorité des tâches est automatisable), augmentés (l’IA appuie une partie des tâches), peu exposés.',
    'Les textes sont rédigés avec l’aide de l’IA à partir de ces données, puis relus et validés par l’Institut. Chaque chiffre renvoie à sa source.',
  ],
  limites: [
    'L’exposition mesure ce que l’IA peut techniquement faire, pas ce que les entreprises adopteront réellement.',
    'La correspondance entre classifications internationale et française introduit une marge d’incertitude.',
    'Les scénarios donnent des ordres de grandeur et non des prévisions.',
  ],
  sources: [
    { id: 'oit-2025', titre: 'Generative AI and jobs: A 2025 update', editeur: 'Organisation internationale du travail', annee: 2025, url: 'https://www.ilo.org/publications/generative-ai-and-jobs-2025-update' },
    { id: 'bmo-2026', titre: 'Enquête Besoins en main-d’œuvre 2026', editeur: 'France Travail', annee: 2026, url: 'https://www.francetravail.fr/candidat/decouvrir-le-marche-du-travail/besoins-en-main-doeuvre.html' },
    { id: 'insee-emploi', titre: 'Emploi au lieu de travail par secteur et par profession (données fictives dans cette maquette)', editeur: 'INSEE', annee: 2025 },
  ],
};

export const etudes: Etude[] = [etudeExemple];
export const getEtude = (slug: string) => etudes.find((e) => e.slug === slug);
