import type { FlowIcon as Name } from '@/lib/courses';

const d: Record<Name, string> = {
  formulaire: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',
  tableur: 'M3 5h18v14H3zM3 10h18M3 14.5h18M9 5v14',
  ia: 'M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6',
  humain: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.5 21c.6-4.4 3.5-6.5 7.5-6.5s6.9 2.100 7.500 6.500',
  envoi: 'M21 3 3 10.500l7 3.500 3.500 7zM21 3 10 14',
  objectif: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 12h.01',
  plan: 'M9 6h12M9 12h12M9 18h12M3.500 6l1 1 2-2M3.500 12l1 1 2-2M3.500 18l1 1 2-2',
  action: 'M5 3l14 8-6 1.800L10 19z',
  oeil: 'M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  document: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  horloge: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3.500 2',
  agenda: 'M4 6h16v15H4zM4 10.500h16M8 3v5M16 3v5M8 15h3',
  connecteur: 'M9 3v5M15 3v5M6.500 8h11v3.500a5.500 5.500 0 0 1-11 0zM12 17v4',
  boucle: 'M4 12a8 8 0 0 1 14-5.300L20.500 9M20.500 4v5h-5M20 12a8 8 0 0 1-14 5.300L3.500 15M3.500 20v-5h5',
  skill: 'M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5',
  image: 'M3 5h18v14H3zM3 16l5-5 4.500 4.500 2.500-2.500 6 5.500M15.500 9.500h.01',
  cube: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  dossier: 'M3 6h6l2 2.500h10V19H3z',
  message: 'M3 5h18v12h-9l-5 4v-4H3z',
  valide: 'M4 12.500l5.500 5.500L20 7',
};

export const FlowIcon = ({ name }: { name: Name }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[name]} /></svg>
);
