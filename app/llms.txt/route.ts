import { getArticles, getMetiers } from '@/lib/content';
import { publishedCourses as courses } from '@/lib/courses';
import { coursePath } from '@/lib/academie/canonique';
import { tutoPath, tutoriels } from '@/lib/tutoriels';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

/**
 * llms.txt (https://llmstxt.org) : un sommaire en Markdown pour les assistants IA (ChatGPT, Claude, Perplexity…),
 * qui leur dit en quelques lignes qui est l'Institut et quelles pages lire en priorité.
 */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const articles = [...getArticles()].sort((a, b) => b.date.localeCompare(a.date));
  const lignes = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} est un acteur indépendant français consacré à l’adaptation du travail à l’intelligence artificielle. Quatre pôles : l’Observatoire (études sur les métiers exposés à l’IA), l’Académie (formations en ligne), Business (diagnostics et accompagnement des TPE et PME) et Territoires (programmes pour les collectivités). Le diagnostic métier, les fiches métier et les actualités sont gratuits.`,
    '',
    '## Pages principales',
    '',
    `- [Observatoire](${u('/observatoire/')}) : études, cartographies des métiers exposés à l’IA et méthode`,
    `- [Académie](${u('/academie/')}) : catalogue des formations en ligne à l’IA`,
    `- [Business](${u('/business/')}) : diagnostic des transformations professionnelles pour les entreprises`,
    `- [Territoires](${u('/territoires/')}) : programmes pour les collectivités et opérateurs de l’emploi`,
    `- [Diagnostic métier gratuit](${u('/carriere/diagnostic/')}) : ce que l’IA change dans un métier, en 3 minutes`,
    `- [Se reconvertir](${u('/carriere/reconversion/')}) : passerelles, parcours et financements`,
    `- [Outils gratuits](${u('/outils/')}) : diagnostic métier, calculateur de rentabilité de l’IA, droits CPF`,
    `- [Calculateur de rentabilité de l’IA](${u('/outils/calculateur-rentabilite-ia/')}) : coût des licences, temps gagné après relecture, seuil de rentabilité, rendement à 3 et 12 mois`,
    `- [À propos](${u('/a-propos/')}) : mission et engagements`,
    `- [Contact](${u('/contact/')})`,
    '',
    '## Actualités',
    '',
    ...articles.map((a) => `- [${a.title}](${u(`/actualites/${a.slug}/`)}) : ${a.description}`),
    '',
    '## Fiches métier',
    '',
    ...getMetiers().map((m) => `- [${m.title} et l’IA](${u(`/carriere/metiers/${m.slug}/`)}) : ${m.summary}`),
    '',
    '## Formations',
    '',
    ...courses.map((c) => `- [${c.title}](${u(coursePath(c))}) ${c.free ? "(gratuit) " : ""}: ${c.summary}`),
    '',
    '## Tutoriels gratuits',
    '',
    ...tutoriels.map((t) => `- [${t.titre}](${u(tutoPath(t.slug))}) (${t.outil}) : ${t.resume}`),
    '',
    '## Optional',
    '',
    `- [Flux RSS des actualités](${u('/actualites/rss.xml')})`,
    `- [Plan du site](${u('/sitemap.xml')})`,
    '',
  ];
  return new Response(lignes.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
