/** Offre commerciale prioritaire : Diagnostic des transformations professionnelles. */
export const offre = {
  name: 'Diagnostic des transformations professionnelles',
  positionnement: 'Un dispositif exploratoire permettant à une organisation de mieux comprendre comment l’intelligence artificielle pourrait transformer ses métiers, ses activités et ses besoins en compétences.',
  micro: 'Un premier échange pour comprendre vos enjeux et définir ensemble un périmètre d’intervention adapté.',
};

export const etapes = [
  { t: 'Comprendre', x: 'Entretien de cadrage et identification du contexte professionnel.' },
  { t: 'Observer', x: 'Identification des métiers, fonctions et activités concernés.' },
  { t: 'Analyser', x: 'Analyse des transformations possibles, des usages existants, des opportunités et des risques.' },
  { t: 'Anticiper', x: 'Identification des compétences à développer et des besoins d’accompagnement.' },
  { t: 'Agir', x: 'Présentation de recommandations concrètes et de pistes d’adaptation.' },
];

export const livrables = [
  'Cartographie des activités étudiées',
  'Synthèse des transformations possibles',
  'Identification des compétences à développer',
  'Recommandations opérationnelles',
  'Pistes d’accompagnement et de formation',
  'Restitution auprès de l’organisation',
];

export const declinaisons = [
  { id: 'entreprise', t: 'Diagnostic entreprise', x: 'Analyse de fonctions et d’activités au sein d’une organisation.', for: 'Entreprises, directions générales et RH' },
  { id: 'sectoriel', t: 'Diagnostic sectoriel', x: 'Analyse exploratoire d’une famille de métiers ou d’un secteur professionnel.', for: 'Branches, fédérations, OPCO' },
  { id: 'territorial', t: 'Diagnostic territorial', x: 'Exploration des enjeux de transformation professionnelle sur un territoire donné.', for: 'Collectivités et acteurs locaux' },
];
