/**
 * Ce que vend l’Institut 1801 : quatre lignes d'offre.
 * Prix affichés (décision de Quentin, 8 décembre 2026) : uniquement sur les pages d'offre, jamais sur l'accueil.
 * Academy : formations dès 49 € TTC. Business : diagnostic dès 490 € HT. Observatoire et Territoires : sur devis.
 * 1801+ (12 €/mois TTC) n'est affiché qu'une fois l'abonnement opérationnel. Le programme territorial à 14 900 € n'est pas affiché.
 * Pas de page Tarifs (décision du 8 décembre) : chaque pôle affiche ses prix sur sa page.
 * `price` n'est affiché que s'il est renseigné ; sinon « Sur devis » ou rien (bientot).
 */
export type LigneSlug = 'observatoire' | 'academie' | 'business' | 'territoires';

export interface Produit { t: string; x?: string; price?: string; status?: 'disponible' | 'pilote' | 'bientot' }
export interface Ligne {
  slug: LigneSlug;
  href: string;
  name: string;      // nom court du menu
  brand: string;     // nom de la ligne
  pillar: 'Connaissance' | 'Préparation' | 'Action';
  role: string;      // rôle dans le modèle
  public: string;    // à qui on vend
  claim: string;     // promesse en une phrase
  examples: string[];
  produits: Produit[];
  cta: { href: string; label: string };
}

export const lignes: Ligne[] = [
  {
    slug: 'observatoire', href: '/observatoire/', name: 'Observatoire', brand: 'Observatoire', pillar: 'Connaissance',
    role: 'Autorité et expertise', public: 'Branches, OPCO, entreprises, institutions, médias',
    claim: 'Des études documentées sur ce que l’IA change dans les métiers, les compétences et l’emploi.',
    examples: ['Cartographie des métiers exposés à l’IA', 'L’avenir des métiers administratifs', 'Baromètre de l’adoption de l’IA dans les PME', 'Évolution des compétences dans un secteur', 'L’emploi à l’horizon 2030'],
    produits: [
      { t: 'Synthèses et actualités', x: 'Analyses et actualités, en accès libre.', price: 'Gratuit', status: 'disponible' },
      { t: 'Rapport sectoriel', x: 'Un secteur ou une famille de métiers, données et méthode documentées.', status: 'bientot' },
      { t: 'Étude sur mesure', x: 'Vos métiers, votre secteur ou votre territoire.', price: 'Sur devis', status: 'pilote' },
      { t: 'Abonnement à l’Observatoire', x: 'Tous les rapports, les données et un point annuel.', status: 'bientot' },
    ],
    cta: { href: '/contact/?sujet=etude', label: 'Commander une étude' },
  },
  {
    slug: 'academie', href: '/academie/', name: 'Académie', brand: 'Académie', pillar: 'Préparation',
    role: 'Revenus récurrents', public: 'Particuliers et salariés',
    claim: 'Des formations en ligne pour comprendre l’IA, s’en servir au travail et préparer la suite de sa carrière.',
    examples: ['Comprendre l’IA et ses conséquences sur son métier', 'Maîtriser les outils IA au quotidien', 'Devenir un professionnel augmenté par l’IA', 'Automatiser ses tâches administratives', 'Préparer une évolution ou une reconversion'],
    produits: [
      { t: 'Parcours d’initiation', x: 'L’IA, par où commencer ? Une heure, une attestation.', price: 'Gratuit', status: 'disponible' },
      { t: 'Formation à l’unité', x: 'Un sujet, quelques heures, à votre rythme.', price: 'à partir de 49 € TTC', status: 'bientot' },
      { t: 'Parcours complet', x: 'Plusieurs formations enchaînées vers un objectif.', status: 'bientot' },
      { t: '1801+', x: 'Toutes les formations, en abonnement.', status: 'bientot' },
    ],
    cta: { href: '/academie/l-ia-par-ou-commencer/', label: 'Commencer gratuitement' },
  },
  {
    slug: 'business', href: '/business/', name: 'Business', brand: 'Business', pillar: 'Action',
    role: 'Clients les plus rapides à convertir', public: 'TPE, PME, directions et RH',
    claim: 'Mesurer ce que l’IA peut changer dans votre entreprise, former vos équipes et piloter la transformation.',
    examples: ['Diagnostic des transformations professionnelles', 'Cartographie des tâches automatisables', 'Plan de transformation', 'Formation des collaborateurs', 'Licence d’accès à l’Académie', 'Suivi annuel de la transformation'],
    produits: [
      { t: 'Diagnostic des transformations professionnelles', x: 'Vos métiers et vos process, les tâches automatisables, les économies et le temps gagné estimés, un plan chiffré. Périmètre défini lors du premier appel.', price: 'à partir de 490 € HT', status: 'pilote' },
      { t: 'Formation collective', x: 'Une équipe formée sur ses vraies tâches.', price: 'Sur devis', status: 'pilote' },
      { t: 'Licence Académie', x: 'Les formations en ligne pour vos salariés. Cinq formations ouvertes en pilote, sur demande.', price: 'Sur devis', status: 'pilote' },
      { t: 'Accompagnement stratégique', x: 'Plan de transformation et suivi dans la durée.', price: 'Sur devis', status: 'pilote' },
    ],
    cta: { href: '/contact/?sujet=diagnostic', label: 'Demander un appel de 20 min' },
  },
  {
    slug: 'territoires', href: '/territoires/', name: 'Territoires', brand: 'Territoires', pillar: 'Action',
    role: 'Intérêt général', public: 'Communes, intercommunalités, départements, régions, opérateurs de l’emploi',
    claim: 'Des programmes clés en main pour préparer les habitants, les entreprises et les agents d’un territoire aux mutations du travail.',
    examples: ['Diagnostic des métiers exposés sur un territoire', 'Sensibilisation des habitants', 'Formation en ligne pour les demandeurs d’emploi', 'Baromètre local des transformations', 'Accompagnement des commerçants, artisans et PME'],
    produits: [
      { t: 'Conférence ou atelier', x: 'Pour les élus, les agents ou les habitants.', price: 'Sur devis', status: 'pilote' },
      { t: 'Diagnostic territorial', x: 'Les secteurs et métiers les plus concernés sur votre bassin d’emploi.', price: 'Sur devis', status: 'pilote' },
      { t: 'Programme de 3 à 6 mois', x: 'Diagnostic, sensibilisation, formation, entreprises, bilan.', price: 'Sur devis', status: 'pilote' },
      { t: 'Licence de la plateforme', x: 'Les formations en ligne pour vos agents, vos habitants ou vos publics. Ouvertes en pilote, sur demande.', price: 'Sur devis', status: 'pilote' },
    ],
    cta: { href: '/contact/?sujet=territoire', label: 'Proposer un pilote sur votre territoire' },
  },
];

export const getLigne = (s: LigneSlug) => lignes.find((l) => l.slug === s)!;

export const statusLabel: Record<NonNullable<Produit['status']>, string> = {
  disponible: 'Disponible', pilote: 'En pilote', bientot: 'Bientôt',
};

/** Le programme territorial type, présenté comme un exemple de pilote. */
export const programmeTerritoire = {
  name: 'Territoire prêt pour l’IA',
  duration: '3 mois',
  note: 'Exemple de programme pour une communauté de communes, construit sur mesure avec chaque territoire.',
  etapes: [
    { t: 'Diagnostic territorial', x: 'Les secteurs et les métiers les plus susceptibles d’être transformés sur le territoire.' },
    { t: 'Sensibilisation des habitants', x: 'Webinaires, ressources pédagogiques et conférences en ligne.' },
    { t: 'Accès à l’Académie', x: '100 accès aux formations en ligne pour les habitants concernés.' },
    { t: 'Accompagnement des entreprises locales', x: 'Un diagnostic de départ et des ressources pour les TPE et PME.' },
    { t: 'Rapport final', x: 'Actions menées, participation, compétences développées, recommandations.' },
  ],
};
