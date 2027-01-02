/** Nom de marque : le changer ici le change partout. 1801 = l’année du métier à tisser Jacquard (expliqué sur /a-propos/#pourquoi-1801). */
export const site = {
  name: 'Institut 1801',
  tagline: 'Comprendre, se préparer, agir face à l’IA.',
  description:
    "L’Institut 1801 aide salariés, entreprises et territoires à se préparer à l’IA : études sur les métiers, formations en ligne, diagnostics et accompagnement.",
  /** Adresse publique (contact, mentions légales, données structurées). */
  email: 'contact@institut1801.fr' as string,
  /** Téléphone, affiché seulement dans les mentions légales. */
  telephone: '07 61 69 62 49',
  url: 'https://institut1801.fr',
  /** true : le site est ouvert aux moteurs (robots.txt, balise robots, sitemap). Ouvert le 17/12/2026. */
  indexable: true,
  /** Profils officiels (page LinkedIn de l'Institut, etc.) : relient le site à la même entité pour Google et les IA. */
  sameAs: [] as string[],
  /** Codes de validation des outils pour webmasters (Search Console validée par DNS : rien à mettre ici). */
  verification: { other: {} as Record<string, string> } as { google?: string; other?: Record<string, string> },
  /** Lien « Connexion » dans l'en-tête : à passer à true une fois Supabase branché (clés dans wrangler.jsonc). */
  comptes: true,
};

/** Mention affichée avec le diagnostic individuel. */
export const diagnosticNotice =
  'Ce diagnostic est un outil indicatif de sensibilisation et d’orientation. Il ne prédit pas la disparition d’un métier et ne remplace pas un accompagnement professionnel personnalisé.';

export interface MenuLink { href: string; label: string; text: string }

/** Les quatre pôles : un numéro et un pictogramme chacun, pour savoir d'un coup d'œil où l'on est. */
export type PillarSlug = 'observatoire' | 'academie' | 'business' | 'territoires';

export interface NavItem {
  href: string;
  label: string;
  /** Pôle associé (pictogramme et numéro), absent pour Actualités. */
  pillar?: { slug: PillarSlug; n: string };
  /** Autres chemins rattachés à cette rubrique (pages hors de son dossier). */
  match?: string[];
  /** Rubriques affichées dans le méga menu (Carrière et Académie seulement). */
  links?: MenuLink[];
  feature?: { href: string; label: string; title: string; text: string };
}

export const nav: NavItem[] = [
  {
    href: '/observatoire/',
    label: 'Observatoire',
    pillar: { slug: 'observatoire', n: '01' },
    match: ['/carriere/metiers/'],
    links: [
      { href: '/observatoire/#etudes', label: 'Études et rapports', text: 'Métiers exposés, compétences, adoption de l’IA par secteur' },
      { href: '/carriere/diagnostic/#fiches', label: 'Fiches métier', text: 'Tâches exposées, compétences à acquérir, passerelles' },
      { href: '/observatoire/#methode', label: 'Notre méthode', text: 'Sources, principes et limites de nos analyses' },
    ],
    feature: { href: '/contact/?sujet=etude', label: 'Sur mesure', title: 'Une étude sur vos métiers', text: 'Votre secteur, votre branche ou votre territoire.' },
  },
  {
    href: '/academie/',
    label: 'Académie',
    pillar: { slug: 'academie', n: '02' },
    match: ['/carriere/'],
    links: [
      { href: '/academie/#formations', label: 'Les formations', text: 'Fondamentaux, formations par métier, automatisation, carrière' },
      { href: '/academie/tutoriels/', label: 'Tutoriels gratuits', text: 'Claude, ChatGPT, n8n, agents : un outil, un résultat' },
      { href: '/carriere/diagnostic/', label: 'Diagnostic métier', text: 'Ce que l’IA change dans votre métier, en 3 minutes' },
      { href: '/carriere/reconversion/', label: 'Se reconvertir', text: 'Métiers moins exposés, passerelles et financements' },
    ],
    feature: { href: '/academie/l-ia-par-ou-commencer/', label: 'Parcours gratuit', title: 'L’IA, par où commencer ?', text: 'Cinq modules, une heure, une attestation à la fin.' },
  },
  {
    href: '/business/',
    label: 'Business',
    pillar: { slug: 'business', n: '03' },
    match: ['/outils/calculateur-rentabilite-ia/'],
    links: [
      { href: '/business/#offres', label: 'Diagnostic des transformations', text: 'Vos tâches automatisables et un plan chiffré' },
      { href: '/business/#offres', label: 'Former vos équipes', text: 'Une formation collective sur vos vraies tâches' },
      { href: '/business/#offres', label: 'Plan de transformation', text: 'Accompagnement stratégique et suivi annuel' },
    ],
    feature: { href: '/contact/?sujet=diagnostic', label: 'Gratuit', title: 'Un appel de 20 minutes', text: 'Pour voir si un diagnostic vaut le coup.' },
  },
  {
    href: '/territoires/',
    label: 'Territoires',
    pillar: { slug: 'territoires', n: '04' },
    links: [
      { href: '/territoires/#programme', label: 'Territoire prêt pour l’IA', text: 'Un exemple de programme sur 3 mois' },
      { href: '/territoires/#offres', label: 'Diagnostic territorial', text: 'Les métiers exposés sur votre bassin d’emploi' },
      { href: '/territoires/#offres', label: 'Conférences et ateliers', text: 'Pour les élus, les agents et les habitants' },
    ],
    feature: { href: '/contact/?sujet=territoire', label: 'Rendez-vous', title: 'Parler de votre territoire', text: 'Un premier échange pour cadrer vos besoins.' },
  },
  { href: '/actualites/', label: 'Actualités' },
];

/** Rubrique de la navigation qui contient ce chemin (la correspondance la plus précise gagne). */
export function activeNavItem(pathname: string): NavItem | undefined {
  let best: NavItem | undefined;
  let len = 0;
  for (const item of nav) {
    for (const prefix of [item.href, ...(item.match ?? [])]) {
      if (pathname.startsWith(prefix) && prefix.length > len) { best = item; len = prefix.length; }
    }
  }
  return best;
}

export const pillars = nav.filter((i) => i.pillar);

export const primaryAction = { href: '/carriere/diagnostic/#diagnostic', label: 'Tester mon métier' };

export const footerNav = [
  {
    title: 'Les offres',
    links: [
      { href: '/observatoire/', label: 'Observatoire' },
      { href: '/academie/', label: 'Académie' },
      { href: '/business/', label: 'Business' },
      { href: '/territoires/', label: 'Territoires' },
    ],
  },
  {
    title: 'Pour vous',
    links: [
      { href: '/carriere/diagnostic/', label: 'Tester mon métier' },
      { href: '/carriere/diagnostic/#fiches', label: 'Fiches métier' },
      { href: '/carriere/reconversion/', label: 'Se reconvertir' },
      { href: '/academie/l-ia-par-ou-commencer/', label: 'Parcours gratuit' },
      { href: '/academie/tutoriels/', label: 'Tutoriels gratuits' },
      { href: '/outils/', label: 'Outils gratuits' },
    ],
  },
  {
    title: 'Institut 1801',
    links: [
      { href: '/actualites/', label: 'Actualités' },
      { href: '/a-propos/', label: 'Notre mission' },
      { href: '/contact/', label: 'Contact' },
      { href: '/mentions-legales/', label: 'Mentions légales' },
      { href: '/politique-de-confidentialite/', label: 'Confidentialité' },
    ],
  },
];
