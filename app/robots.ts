import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

/** Tant que site.indexable vaut false, le site demande aux moteurs de ne pas l'explorer. */
export default function robots(): MetadataRoute.Robots {
  return site.indexable
    ? { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }], sitemap: `${site.url}/sitemap.xml` }
    : { rules: [{ userAgent: '*', disallow: '/' }] };
}
