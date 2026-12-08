import type { MetadataRoute } from 'next';
import { getArticles, getMetiers } from '@/lib/content';
import { rubriques } from '@/lib/rubriques';
import { courses } from '@/lib/courses';
import { formations } from '@/lib/catalogue';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${site.url}${path}`;
  const pages = [
    '/', '/observatoire/', '/academie/', '/business/', '/territoires/',
    '/carriere/diagnostic/', '/carriere/reconversion/', '/actualites/', '/a-propos/', '/contact/',
    '/mentions-legales/', '/politique-de-confidentialite/',
  ];
  return [
    ...pages.map((p) => ({ url: u(p), changeFrequency: 'monthly' as const, priority: p === '/' ? 1 : 0.7 })),
    ...rubriques.map((r) => ({ url: u(`/actualites/rubrique/${r.slug}/`), changeFrequency: 'weekly' as const, priority: 0.5 })),
    ...getArticles().map((a) => ({ url: u(`/actualites/${a.slug}/`), lastModified: a.date, priority: 0.6 })),
    ...getMetiers().map((m) => ({ url: u(`/carriere/metiers/${m.slug}/`), priority: 0.6 })),
    ...courses.map((c) => ({ url: u(`/academie/${c.slug}/`), priority: 0.6 })),
    ...formations.filter((f) => !f.href).map((f) => ({ url: u(`/academie/formations/${f.slug}/`), priority: 0.5 })),
  ];
}
