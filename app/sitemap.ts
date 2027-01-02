import type { MetadataRoute } from 'next';
import { getArticles, getMetiers } from '@/lib/content';
import { rubriques } from '@/lib/rubriques';
import { publishedCourses as courses } from '@/lib/courses';
import { coursePath, openModulePaths } from '@/lib/academie/canonique';
import { tutoPath, tutoriels } from '@/lib/tutoriels';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

/**
 * Plan du site pour Google et Bing : https://institut1801.fr/sitemap.xml (à déclarer dans la Search Console).
 * Seules les pages indexables y figurent (pas de compte, connexion, variantes d'accueil ni URL redirigées).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];
  const u = (path: string) => `${site.url}${path}`;
  const articles = [...getArticles()].sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
  const derniereActu = articles[0] ? articles[0].updated ?? articles[0].date : undefined;
  const pages: [string, number][] = [
    ['/', 1], ['/observatoire/', 0.9], ['/academie/', 0.9], ['/academie/tutoriels/', 0.8], ['/business/', 0.9], ['/territoires/', 0.9],
    ['/carriere/', 0.6], ['/carriere/diagnostic/', 0.8], ['/carriere/reconversion/', 0.8], ['/outils/', 0.7], ['/outils/calculateur-rentabilite-ia/', 0.8], ['/a-propos/', 0.6], ['/contact/', 0.5],
    ['/mentions-legales/', 0.1], ['/politique-de-confidentialite/', 0.1],
  ];
  return [
    ...pages.map(([p, priority]) => ({ url: u(p), changeFrequency: 'monthly' as const, priority })),
    { url: u('/actualites/'), lastModified: derniereActu, changeFrequency: 'daily' as const, priority: 0.9 },
    ...rubriques.map((r) => {
      const last = articles.find((a) => a.rubrique === r.slug);
      return { url: u(`/actualites/rubrique/${r.slug}/`), lastModified: last ? last.updated ?? last.date : undefined, changeFrequency: 'weekly' as const, priority: 0.5 };
    }),
    ...articles.map((a) => ({ url: u(`/actualites/${a.slug}/`), lastModified: a.updated ?? a.date, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...getMetiers().map((m) => ({ url: u(`/carriere/metiers/${m.slug}/`), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...tutoriels.map((t) => ({ url: u(tutoPath(t.slug)), lastModified: t.updated, changeFrequency: 'monthly' as const, priority: 0.7 })),
    // Une adresse par formation et par module : les autres pages y renvoient (lib/academie/canonique.ts).
    ...[...new Set(courses.map(coursePath))].map((p) => ({ url: u(p), changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...openModulePaths().map((p) => ({ url: u(p), changeFrequency: 'monthly' as const, priority: 0.5 })),
  ];
}
