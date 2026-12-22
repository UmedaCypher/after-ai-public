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
  /** Autres intitulés, pour la recherche du diagnostic. */
  aliases?: string[];
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  date: string;
  rubrique: RubriqueSlug;
  readingTime: number;
  author: string;
  updated?: string;
  /** Sources citées, affichées en fin d'article. */
  sources?: { label: string; url?: string }[];
  /** Limites de l'article (méthode, portée). */
  limites?: string;
  /** Titre pour les moteurs (balise title, 60 caractères max). */
  seoTitle?: string;
  /** Réponse directe en tête d'article (40 à 60 mots), reprise par les moteurs de réponse. */
  essentiel?: string;
  keywords?: string[];
  /** Questions fréquentes affichées en fin d'article et balisées en FAQPage. */
  faq?: { q: string; a: string }[];
  /** Épinglé à la une d'Actualités, devant les plus récents (`epingle: true`). */
  epingle?: boolean;
  /** Contenu d'exemple à remplacer par un vrai récit. */
  exemple?: boolean;
  html: string;
}

// Source provisoire : fichiers Markdown de /content (voir scripts/build-content.mjs).
// À remplacer par des requêtes Payload CMS.
export const getMetiers = () => data.metiers as Metier[];
export const getMetier = (slug: string) => getMetiers().find((m) => m.slug === slug);
export const getArticles = () => data.articles as Article[];
export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug);
export const getArticlesByRubrique = (r: string) => getArticles().filter((a) => a.rubrique === r);
// Article à la une : l'article épinglé s'il y en a un, sinon le plus récent (hors récits d'exemple).
// getArticles() est trié du plus récent au plus ancien : si plusieurs sont épinglés, le plus récent l'emporte.
export const getUne = () => getArticles().find((a) => a.epingle) ?? getArticles().find((a) => !a.exemple);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
