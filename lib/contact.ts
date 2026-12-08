/** Listes du formulaire de contact, partagées par le formulaire et la route /api/contact. */
export const orgTypes = [
  ['entreprise', 'Entreprise'],
  ['branche', 'Fédération ou branche professionnelle'],
  ['opco', 'OPCO'],
  ['formation', 'Organisme de formation'],
  ['emploi', 'Acteur de l’emploi'],
  ['collectivite', 'Collectivité territoriale'],
  ['institution', 'Institution'],
  ['recherche', 'Chercheur ou expert'],
  ['particulier', 'Particulier'],
  ['autre', 'Autre'],
] as const;

export const subjects = [
  ['pilote', 'Projet pilote'],
  ['diagnostic', 'Diagnostic professionnel'],
  ['etude', 'Étude ou analyse sectorielle'],
  ['formation', 'Formation et sensibilisation'],
  ['territoire', 'Projet territorial'],
  ['partenariat', 'Partenariat'],
  ['observatoire', 'Contribution à l’Observatoire'],
  ['presse', 'Presse et médias'],
  ['autre', 'Autre'],
] as const;

export const LIMITS = { name: 120, email: 254, organisation: 160, role: 120, message: 5000 };
