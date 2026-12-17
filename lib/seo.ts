import type { Metadata } from 'next';
import { site } from '@/lib/site';

/** Image de partage par défaut (1200 × 630), générée par scripts/og-image.mjs. */
export const ogImage = { url: '/og/institut1801.png', width: 1200, height: 630, alt: `${site.name} · ${site.tagline}` };

/** Flux RSS des Actualités, signalé sur toutes les pages. */
const rss = { 'application/rss+xml': [{ url: '/actualites/rss.xml', title: `Actualités · ${site.name}` }] };

interface PageMetaInput {
  title: string;
  /** 120 à 160 caractères : au-delà, Google coupe. */
  description: string;
  /** Chemin canonique, avec la barre finale (trailingSlash). */
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
  /** Titre complet sans le suffixe « · Institut 1801 » (accueil). */
  absoluteTitle?: boolean;
  noindex?: boolean;
}

/**
 * Métadonnées d'une page : titre, description, URL canonique, Open Graph et carte X/LinkedIn.
 * Next fusionne les métadonnées de façon superficielle : sans ce helper, une page qui ne
 * déclare pas `openGraph` reprendrait le titre et l'URL de l'accueil dans ses aperçus de partage.
 */
export function pageMeta({ title, description, path, image = ogImage, absoluteTitle, noindex }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, types: rss },
    openGraph: { type: 'website', locale: 'fr_FR', siteName: site.name, url: path, title: fullTitle, description, images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Sérialise des données structurées schema.org pour une balise <script type="application/ld+json">. */
export const ldJson = (data: object) => JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');

export const orgId = `${site.url}/#organisation`;
export const websiteId = `${site.url}/#site`;

/** Fil d'Ariane schema.org à partir de [nom, chemin]. */
export const breadcrumb = (items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Accueil', '/'] as [string, string], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: `${site.url}${path}`,
  })),
});
