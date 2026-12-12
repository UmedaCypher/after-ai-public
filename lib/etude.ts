/** Listes du formulaire « Demander une étude », partagées par le formulaire et la route /api/observatoire/etude. */
export const scopes = [
  ['secteur', 'Un secteur d’activité'],
  ['metiers', 'Une famille de métiers'],
  ['territoire', 'Un territoire'],
  ['entreprise', 'Mon entreprise ou mon réseau'],
  ['autre', 'Autre'],
] as const;

export const deadlines = [
  ['moins-3-mois', 'Moins de 3 mois'],
  ['3-6-mois', '3 à 6 mois'],
  ['plus-6-mois', 'Plus de 6 mois'],
  ['non-defini', 'Pas encore défini'],
] as const;

export const budgets = [
  ['moins-5k', 'Moins de 5 000 € HT'],
  ['5-15k', '5 000 à 15 000 € HT'],
  ['15-50k', '15 000 à 50 000 € HT'],
  ['plus-50k', 'Plus de 50 000 € HT'],
  ['non-defini', 'Pas encore défini'],
] as const;

export const LIMITS = { name: 120, email: 254, organisation: 160, role: 120, subject: 300, territory: 160, objective: 5000 };
