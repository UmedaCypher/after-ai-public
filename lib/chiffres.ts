/**
 * Chiffres clés affichés sur le site. Règle : chaque chiffre a une source identifiée, une date,
 * un lien vérifiable et une formulation fidèle à la publication d'origine.
 * Vérifiés le 8 décembre 2026.
 */
export interface Chiffre {
  value: string;
  text: string;
  nuance: string;
  source: string;
  date: string;
  url: string;
}

export const chiffres: Chiffre[] = [
  {
    value: '60 %',
    text: 'des emplois des économies avancées pourraient être concernés par l’IA, contre près de 40 % des emplois dans le monde.',
    nuance: 'Selon la même analyse, environ la moitié des emplois exposés pourraient bénéficier de l’IA par des gains de productivité.',
    source: 'Fonds monétaire international, « Gen-AI: Artificial Intelligence and the Future of Work »',
    date: 'janvier 2024',
    url: 'https://www.imf.org/en/Publications/staff-discussion-notes/Issues/2024/01/14/Gen-AI-Artificial-Intelligence-and-the-Future-of-Work-542379',
  },
  {
    value: '1 sur 4',
    text: 'Un travailleur sur quatre dans le monde occupe un métier présentant un certain degré d’exposition à l’IA générative.',
    nuance: 'L’OIT estime que la plupart des emplois seront transformés plutôt que rendus superflus, car l’intervention humaine reste nécessaire.',
    source: 'Organisation internationale du travail, « Generative AI and Jobs: 2025 Update »',
    date: 'mai 2025',
    url: 'https://www.ilo.org/publications/generative-ai-and-jobs-2025-update',
  },
  {
    value: 'Près de 40 %',
    text: 'des compétences requises dans les emplois devraient évoluer d’ici 2030, selon les employeurs interrogés.',
    nuance: 'Projection fondée sur une enquête auprès d’employeurs, toutes causes de transformation confondues, pas seulement l’IA.',
    source: 'Forum économique mondial, « Future of Jobs Report 2025 »',
    date: 'janvier 2025',
    url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/',
  },
];
