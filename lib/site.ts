export const site = {
  name: 'After ai',
  tagline: "S'adapter à l'IA, sans la subir.",
  description:
    "After ai aide salariés, personnes en reconversion et entreprises à traverser la transition vers l'IA : comprendre, se situer, se former, agir.",
  email: 'contact@after-ai.fr',
};

export interface MenuLink { href: string; label: string; text: string }
export interface NavItem {
  href: string;
  label: string;
  /** Rubriques affichées dans le méga menu (Carrière et Académie seulement). */
  links?: MenuLink[];
  feature?: { href: string; label: string; title: string; text: string };
}

export const nav: NavItem[] = [
  {
    href: '/carriere/',
    label: 'Carrière',
    links: [
      { href: '/carriere/diagnostic/', label: 'Diagnostic métier', text: 'Ce que l’IA change dans votre métier, en 3 minutes' },
      { href: '/carriere/diagnostic/#fiches', label: 'Fiches métier', text: 'Tâches exposées, compétences à acquérir, passerelles' },
      { href: '/carriere/reconversion/', label: 'Se reconvertir', text: 'Pistes, financements et accompagnement individuel' },
    ],
    feature: { href: '/carriere/diagnostic/#diagnostic', label: 'Gratuit', title: 'Mon métier est-il exposé ?', text: 'Sept questions, un résultat immédiat, sans inscription.' },
  },
  {
    href: '/academie/',
    label: 'Académie',
    links: [
      { href: '/academie/#parcours', label: 'Tous les parcours', text: 'Bases de l’IA, outils du quotidien, usages par métier' },
      { href: '/tarifs/', label: 'After ai+', text: 'Tous les parcours et les ateliers en direct, en abonnement' },
      { href: '/entreprises/#licences', label: 'Former une équipe', text: 'Licences avec suivi de progression pour le manager' },
    ],
    feature: { href: '/academie/l-ia-par-ou-commencer/', label: 'Parcours gratuit', title: 'L’IA, par où commencer ?', text: 'Cinq modules, une heure, une attestation à la fin.' },
  },
  { href: '/entreprises/', label: 'Entreprises' },
  { href: '/tarifs/', label: 'Tarifs' },
  { href: '/actualites/', label: 'Actualités' },
];

export const primaryAction = { href: '/carriere/diagnostic/#diagnostic', label: 'Faire mon diagnostic' };

export const footerNav = [
  {
    title: 'Carrière',
    links: [
      { href: '/carriere/diagnostic/', label: 'Diagnostic métier' },
      { href: '/carriere/diagnostic/#fiches', label: 'Fiches métier' },
      { href: '/carriere/reconversion/', label: 'Se reconvertir' },
    ],
  },
  {
    title: 'Académie',
    links: [
      { href: '/academie/', label: 'Les parcours' },
      { href: '/academie/l-ia-par-ou-commencer/', label: 'Parcours gratuit' },
      { href: '/tarifs/', label: 'After ai+' },
    ],
  },
  {
    title: 'After ai',
    links: [
      { href: '/entreprises/', label: 'Entreprises' },
      { href: '/actualites/', label: 'Actualités' },
      { href: '/a-propos/', label: 'Notre mission' },
      { href: '/contact/', label: 'Contact' },
      { href: '/mentions-legales/', label: 'Mentions légales' },
    ],
  },
];
