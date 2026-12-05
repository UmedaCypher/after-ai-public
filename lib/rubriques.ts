export type RubriqueSlug = 'actu' | 'entreprises' | 'automatisation' | 'temoignages' | 'metiers' | 'tech';

export interface Rubrique { slug: RubriqueSlug; label: string; short: string; text: string }

export const rubriques: Rubrique[] = [
  { slug: 'actu', label: 'Actu IA', short: 'Actu', text: "Ce qui bouge dans l'IA cette semaine, trié et expliqué : réglementation, marché, usages." },
  { slug: 'entreprises', label: 'IA en entreprise', short: 'Entreprises', text: 'Stratégie, organisation, outils : comment les TPE, PME et ETI passent à l’IA.' },
  { slug: 'automatisation', label: 'Automatisations', short: 'Automatiser', text: 'Des idées concrètes pour gagner du temps, avec ou sans développeur.' },
  { slug: 'temoignages', label: 'Témoignages', short: 'Récits', text: 'Salariés et dirigeants racontent comment ils ont changé leur façon de travailler.' },
  { slug: 'metiers', label: 'Métiers et études', short: 'Métiers', text: 'Ce que disent les études sur l’évolution des métiers, et comment s’y préparer.' },
  { slug: 'tech', label: 'Modèles et tech', short: 'Tech', text: 'Nouveaux modèles, agents, open source : la technique expliquée sans jargon.' },
];

export const getRubrique = (slug: string) => rubriques.find((r) => r.slug === slug);
