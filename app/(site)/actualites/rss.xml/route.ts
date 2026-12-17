import { getArticles } from '@/lib/content';
import { getRubrique } from '@/lib/rubriques';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Flux RSS des Actualités : lecteurs de flux, Google Actualités, agrégateurs et moteurs IA. */
export function GET() {
  const articles = [...getArticles()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 50);
  const items = articles.map((a) => {
    const url = `${site.url}/actualites/${a.slug}/`;
    return `    <item>
      <title>${esc(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(a.description)}</description>
      <category>${esc(getRubrique(a.rubrique)?.label ?? a.rubrique)}</category>
      <pubDate>${new Date(a.date).toUTCString()}</pubDate>
    </item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Actualités · ${esc(site.name)}</title>
    <link>${site.url}/actualites/</link>
    <atom:link href="${site.url}/actualites/rss.xml" rel="self" type="application/rss+xml" />
    <description>Le magazine de l’IA au travail : actualité, entreprises, automatisations, métiers et compétences.</description>
    <language>fr-FR</language>
${articles[0] ? `    <lastBuildDate>${new Date(articles[0].updated ?? articles[0].date).toUTCString()}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
