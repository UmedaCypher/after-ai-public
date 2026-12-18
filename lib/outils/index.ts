/**
 * Bibliothèque des outils gratuits (/outils/). Chaque outil sert un public et mène à une offre.
 * Ajouter un outil ici l'ajoute à la page Outils, au plan du site et à llms.txt.
 */
export interface Outil {
  slug: string;
  href: string;
  titre: string;
  pourQui: string;
  resume: string;
  duree: string;
  /** Libellé du bouton principal. */
  action: string;
  /** Offre vers laquelle l'outil oriente. */
  suite: { label: string; href: string };
  pole: 'observatoire' | 'academie' | 'business' | 'territoires';
}

export const outils: Outil[] = [
  {
    slug: 'diagnostic-metier',
    href: '/carriere/diagnostic/',
    titre: 'Diagnostic métier',
    pourQui: 'Salariés, demandeurs d’emploi',
    resume: 'Votre semaine, tâche par tâche : ce que l’IA peut prendre en charge, ce qui reste à vous et les compétences à développer.',
    duree: '3 minutes',
    action: 'Tester mon métier',
    suite: { label: 'Les formations de l’Académie', href: '/academie/' },
    pole: 'academie',
  },
  {
    slug: 'calculateur-rentabilite-ia',
    href: '/outils/calculateur-rentabilite-ia/',
    titre: 'Calculateur de rentabilité de l’IA',
    pourQui: 'Dirigeants, DAF, TPE et PME',
    resume: 'Coût des licences, temps réellement gagné après relecture, seuil de rentabilité et rendement à 3 et 12 mois.',
    duree: '2 minutes',
    action: 'Faire le calcul',
    suite: { label: 'Le diagnostic Business', href: '/business/#offres' },
    pole: 'business',
  },
  {
    slug: 'estimateur-cpf',
    href: '/carriere/reconversion/#financements',
    titre: 'Financements et droits CPF',
    pourQui: 'Personnes en reconversion',
    resume: 'Les dispositifs ouverts selon votre situation et une estimation de vos droits CPF pour vous former.',
    duree: '1 minute',
    action: 'Estimer mes droits',
    suite: { label: 'Se reconvertir', href: '/carriere/reconversion/' },
    pole: 'academie',
  },
];

/** Outils annoncés, pas encore en ligne (affichés sobrement, sans lien). */
export const outilsAVenir = [
  { titre: 'Maturité IA de l’entreprise', pourQui: 'PME, DRH' },
  { titre: 'Exposition d’un territoire à l’IA', pourQui: 'Collectivités' },
  { titre: 'Test de compétences IA', pourQui: 'Salariés' },
];
