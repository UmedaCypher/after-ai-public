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

const articles = read('articles')
  .map(({ slug, data, content }) => ({
    slug,
    title: fr(data.title),
    description: fr(data.description),
    date: new Date(data.date).toISOString(),
    rubrique: data.rubrique,
    readingTime: data.readingTime,
    author: data.author ?? 'La rédaction After ai',
    ...(data.une ? { une: data.une } : {}),
    ...(data.exemple ? { exemple: true } : {}),
    html: fr(marked.parse(content)),
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

fs.mkdirSync('lib/generated', { recursive: true });
fs.writeFileSync('lib/generated/content.json', JSON.stringify({ metiers, articles }, null, 2));
console.log(`Contenu généré : ${metiers.length} fiches métier, ${articles.length} articles.`);
