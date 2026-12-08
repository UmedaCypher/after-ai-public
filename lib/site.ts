/**
 * Configuration centrale de la marque et de la navigation.
 * Le nom « After AI » est provisoire : le changer ici le change partout sur le site
 * (en-tête, pied de page, métadonnées, attestation, textes qui utilisent `site.name`).
 */
export const site = {
  name: 'After AI',
  /** Signature principale. */
  signature: 'Le travail change. Préparons l’avenir.',
  /** Signatures secondaires, à utiliser selon les sections. */
  signatures: {
    mission: 'L’avenir du travail ne doit pas se subir.',
    observatoire: 'Comprendre les mutations pour mieux les anticiper.',
    entreprises: 'Anticiper les transformations. Préserver les opportunités.',
    academie: 'Préparer les compétences d’une économie en mutation.',
    humain: 'Mettre l’intelligence artificielle au service des trajectoires humaines.',
  },
  title: 'Anticiper les transformations du travail',
  description:
    'After AI accompagne les individus, les entreprises et les territoires face aux transformations des métiers, de l’emploi et des compétences liées à l’intelligence artificielle.',
  /** Adresse publique du site. À remplacer par le nom de domaine définitif. */
  url: 'https://after-ai.reliques-contact.workers.dev',
  /** Adresse e-mail publique. Vide tant qu’aucune boîte n’est opérationnelle : le formulaire de contact fait foi. */
  email: '' as string,
  /** Indexation par les moteurs de recherche. À passer à true au lancement public. */
  indexable: false,
};

export interface NavItem { href: string; label: string }

/** Navigation principale. L’accueil est porté par le logo sur ordinateur et listé dans le menu mobile. */
export const nav: NavItem[] = [
  { href: '/observatoire/', label: 'Observatoire' },
  { href: '/academie/', label: 'Académie' },
  { href: '/entreprises/', label: 'Entreprises' },
  { href: '/territoires/', label: 'Territoires' },
  { href: '/a-propos/', label: 'À propos' },
  { href: '/contact/', label: 'Contact' },
];

export const primaryAction = { href: '/evaluer-mon-metier/#diagnostic', label: 'Évaluer mon métier' };

/** Les quatre domaines d’action, partagés par l’accueil, le pied de page et les pages piliers. */
export const poles = [
  {
    slug: 'observatoire', href: '/observatoire/', name: 'Observatoire',
    claim: 'Observer et anticiper les transformations du travail.',
    text: 'Analyser les mutations des métiers, de l’emploi et des compétences.',
    cta: 'Découvrir l’Observatoire', status: 'Premières publications',
  },
  {
    slug: 'academie', href: '/academie/', name: 'Académie',
    claim: 'Développer les compétences pour préparer l’avenir.',
    text: 'Développer les connaissances et les compétences nécessaires pour évoluer dans une économie en transformation.',
    cta: 'Découvrir l’Académie', status: 'Un premier parcours gratuit',
  },
  {
    slug: 'entreprises', href: '/entreprises/', name: 'Entreprises',
    claim: 'Anticiper les mutations pour renforcer la résilience des organisations.',
    text: 'Accompagner les organisations dans l’anticipation des transformations de leurs activités et de leurs métiers.',
    cta: 'Découvrir notre démarche', status: 'Projets pilotes',
  },
  {
    slug: 'territoires', href: '/territoires/', name: 'Territoires',
    claim: 'Préparer les territoires aux mutations de l’emploi et de l’économie.',
    text: 'Construire des réponses adaptées aux enjeux locaux de l’emploi, des compétences et du développement économique.',
    cta: 'Découvrir nos axes d’intervention', status: 'Ouvert aux collaborations',
  },
] as const;

export const footerNav = [
  {
    title: 'Domaines d’action',
    links: [
      { href: '/observatoire/', label: 'Observatoire' },
      { href: '/academie/', label: 'Académie' },
      { href: '/entreprises/', label: 'Entreprises' },
      { href: '/territoires/', label: 'Territoires' },
      { href: '/evaluer-mon-metier/', label: 'Évaluer mon métier' },
    ],
  },
  {
    title: site.name,
    links: [
      { href: '/a-propos/#mission', label: 'Notre mission' },
      { href: '/a-propos/#demarche', label: 'Notre démarche' },
      { href: '/methodologie/', label: 'Notre méthodologie' },
      { href: '/a-propos/#collaborer', label: `Collaborer avec ${site.name}` },
      { href: '/publications/', label: 'Actualités et publications' },
    ],
  },
  {
    title: 'Informations',
    links: [
      { href: '/contact/', label: 'Contact' },
      { href: '/mentions-legales/', label: 'Mentions légales' },
      { href: '/politique-de-confidentialite/', label: 'Politique de confidentialité' },
    ],
  },
];

/** Mention obligatoire du diagnostic individuel. */
export const diagnosticNotice =
  'Ce diagnostic constitue un outil indicatif de sensibilisation et d’orientation. Il ne prédit pas la disparition d’un métier et ne remplace pas un accompagnement professionnel personnalisé.';
