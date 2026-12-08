// Convertit les fichiers Markdown de /content en JSON, importé par lib/content.ts.
// Le Worker Cloudflare n'a pas de système de fichiers : le contenu doit être embarqué au build.
// Sera remplacé par Payload CMS.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const root = path.resolve('content');
const read = (dir) =>
  fs.readdirSync(path.join(root, dir))
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ slug: f.replace(/\.md$/, ''), ...matter(fs.readFileSync(path.join(root, dir, f), 'utf8')) }));

const metiers = read('metiers')
  .map(({ slug, data }) => ({ slug, ...data }))
  .sort((a, b) => a.title.localeCompare(b.title, 'fr'));

// Typographie française : espaces insécables autour de « » : ; ? !
const fr = (t) => t?.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/ ([:;?!])/g, '\u00a0$1');

// Les brouillons (dont les témoignages fictifs de la maquette) ne sont pas publiés.
const DEFAULT_LIMITES = "Contenu éditorial rédigé par la rédaction d'After AI à partir de sources publiques. Il ne constitue pas une étude originale et sera mis à jour si l'état des connaissances évolue.";
const parseSource = (s) => { const [label, url] = String(s).split('|'); return url ? { label: fr(label.trim()), url: url.trim() } : { label: fr(label.trim()) }; };

const articles = read('articles')
  .filter(({ data }) => !data.brouillon)
  .map(({ slug, data, content }) => ({
    slug,
    title: fr(data.title),
    description: fr(data.description),
    date: new Date(data.date).toISOString(),
    rubrique: data.rubrique,
    readingTime: data.readingTime,
    ...(data.updated ? { updated: new Date(data.updated).toISOString() } : {}),
    author: data.author ?? "Rédaction d'After AI",
    type: data.type ?? 'Note éditoriale',
    sources: (data.sources ?? []).map(parseSource),
    limites: fr(data.limites ?? DEFAULT_LIMITES),
    ...(data.une ? { une: data.une } : {}),
    html: fr(marked.parse(content)),
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

fs.mkdirSync('lib/generated', { recursive: true });
fs.writeFileSync('lib/generated/content.json', JSON.stringify({ metiers, articles }, null, 2));
console.log(`Contenu généré : ${metiers.length} fiches métier, ${articles.length} articles.`);
