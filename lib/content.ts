import data from './generated/content.json';
import type { RubriqueSlug } from './rubriques';

export type Exposure = 'forte' | 'moyenne' | 'modérée';

export interface Metier {
  slug: string;
  title: string;
  family: string;
  exposure: Exposure;
  summary: string;
  exposed: string[];
  preserved: string[];
  skills: string[];
  bridges: string[];
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string;
  rubrique: RubriqueSlug;
  readingTime: number;
  updated?: string;
  /** Auteur réel ou attribution éditoriale exacte. */
  author: string;
  /** Nature du contenu : note éditoriale, synthèse de publications, guide pratique… */
  type: string;
  sources: { label: string; url?: string }[];
  /** Limites méthodologiques affichées en fin d'article. */
  limites: string;
  /** Position à la une (1 = article principal). */
  une?: number;
  html: string;
}

// Source provisoire : fichiers Markdown de /content (voir scripts/build-content.mjs).
// À remplacer par des requêtes Payload CMS.
export const getMetiers = () => data.metiers as Metier[];
export const getMetier = (slug: string) => getMetiers().find((m) => m.slug === slug);
export const getArticles = () => data.articles as Article[];
export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug);
export const getArticlesByRubrique = (r: string) => getArticles().filter((a) => a.rubrique === r);
export const getUne = () => getArticles().filter((a) => a.une).sort((a, b) => (a.une ?? 99) - (b.une ?? 99));

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
