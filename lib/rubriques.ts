/** Catégories des publications de l'Observatoire. */
export type RubriqueSlug = 'emploi' | 'metiers' | 'competences' | 'entreprises' | 'territoires' | 'prospective';

export interface Rubrique { slug: RubriqueSlug; label: string; short: string; text: string }

export const rubriques: Rubrique[] = [
  { slug: 'emploi', label: 'Emploi', short: 'Emploi', text: 'L’évolution du marché du travail et ce que disent les études sur l’exposition des emplois à l’intelligence artificielle.' },
  { slug: 'metiers', label: 'Métiers', short: 'Métiers', text: 'La transformation des tâches et des activités, métier par métier.' },
  { slug: 'competences', label: 'Compétences', short: 'Compétences', text: 'Les compétences émergentes, celles qui gardent leur valeur, et les moyens de les développer.' },
  { slug: 'entreprises', label: 'Entreprises', short: 'Entreprises', text: 'L’adoption de l’IA dans les organisations et ses conséquences sur le travail et les équipes.' },
  { slug: 'territoires', label: 'Territoires', short: 'Territoires', text: 'Les mutations économiques locales, l’emploi et les compétences à l’échelle des territoires.' },
  { slug: 'prospective', label: 'Prospective', short: 'Prospective', text: 'Les tendances de fond, les incertitudes et les scénarios possibles pour le travail de demain.' },
];

export const getRubrique = (slug: string) => rubriques.find((r) => r.slug === slug);
