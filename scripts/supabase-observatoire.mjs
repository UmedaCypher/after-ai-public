/**
 * Génère supabase/seed-observatoire.sql depuis le contenu du site (content/metiers, content/articles) :
 * fiches métiers, tâches, compétences, passerelles, et sources citées par les articles.
 * `npm run supabase:observatoire` (lance d'abord `npm run content`), puis exécuter le fichier dans le SQL Editor.
 * Le fichier met à jour sans supprimer les sources ou compétences ajoutées à la main.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('../lib/generated/content.json', import.meta.url), 'utf8'));
const q = (s) => (s == null || s === '' ? 'null' : `'${String(s).replace(/'/g, "''")}'`);
const arr = (a) => `array[${(a ?? []).map(q).join(', ')}]::text[]`;
const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 100);
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

const metiers = data.metiers;
const byName = new Map();
for (const m of metiers) for (const n of [m.title, ...(m.aliases ?? [])]) byName.set(norm(n), m.slug);

const out = ['-- Généré par scripts/supabase-observatoire.mjs depuis le contenu du site. Ne pas modifier à la main.', 'begin;', ''];

out.push('-- Fiches métiers');
out.push(`insert into public.metiers (slug, title, family, exposure, summary, aliases) values\n${metiers
  .map((m) => `  (${q(m.slug)}, ${q(m.title)}, ${q(m.family)}, ${q(m.exposure)}, ${q(m.summary)}, ${arr(m.aliases)})`)
  .join(',\n')}\non conflict (slug) do update set title = excluded.title, family = excluded.family, exposure = excluded.exposure,\n  summary = excluded.summary, aliases = excluded.aliases;`);

const slugs = metiers.map((m) => q(m.slug)).join(', ');
out.push('', '-- Tâches, compétences et passerelles : remplacées par celles des fiches');
out.push(`delete from public.metier_tasks where metier_slug in (${slugs});`);
out.push(`delete from public.metier_skills where metier_slug in (${slugs});`);
out.push(`delete from public.metier_bridges where metier_slug in (${slugs});`);

const tasks = metiers.flatMap((m) => [
  ...(m.exposed ?? []).map((t, i) => `  (${q(m.slug)}, 'exposee', ${i}, ${q(t)})`),
  ...(m.preserved ?? []).map((t, i) => `  (${q(m.slug)}, 'preservee', ${i}, ${q(t)})`),
]);
out.push(`insert into public.metier_tasks (metier_slug, kind, position, label) values\n${tasks.join(',\n')};`);

const skills = new Map();
for (const m of metiers) for (const s of m.skills ?? []) skills.set(slugify(s), s);
out.push(`insert into public.skills (slug, label, category) values\n${[...skills]
  .map(([slug, label]) => `  (${q(slug)}, ${q(label)}, ${/\bIA\b|intelligence artificielle/i.test(label) ? "'ia'" : 'null'})`)
  .join(',\n')}\non conflict (slug) do nothing;`);
out.push(`insert into public.metier_skills (metier_slug, skill_slug, position) values\n${metiers
  .flatMap((m) => (m.skills ?? []).map((s, i) => `  (${q(m.slug)}, ${q(slugify(s))}, ${i})`))
  .join(',\n')}\non conflict do nothing;`);

const bridges = metiers.flatMap((m) => (m.bridges ?? []).map((b, i) => {
  const target = byName.get(norm(b));
  return `  (${q(m.slug)}, ${i}, ${q(b)}, ${target && target !== m.slug ? q(target) : 'null'})`;
}));
if (bridges.length) out.push(`insert into public.metier_bridges (metier_slug, position, label, target_slug) values\n${bridges.join(',\n')};`);

// Sources des articles. Identifiant stable dérivé de l'URL (ou du libellé sans URL).
const sources = new Map();
const links = [];
for (const a of data.articles) {
  (a.sources ?? []).forEach((s, i) => {
    const key = s.url ? s.url.trim() : `label:${s.label.trim()}`;
    if (!sources.has(key)) sources.set(key, s);
    links.push({ key, slug: a.slug, i });
  });
}
const id = (key) => `md5(${q(key)})::uuid`;
out.push('', '-- Sources citées par les articles');
if (sources.size) {
  out.push(`insert into public.sources (id, label, url) values\n${[...sources]
    .map(([key, s]) => `  (${id(key)}, ${q(s.label.trim().slice(0, 400))}, ${q(s.url?.trim())})`)
    .join(',\n')}\non conflict (id) do update set label = excluded.label;`);
  out.push(`insert into public.source_links (source_id, target_type, target_slug, position) values\n${links
    .map((l) => `  (${id(l.key)}, 'article', ${q(l.slug)}, ${l.i})`)
    .join(',\n')}\non conflict do nothing;`);
}
out.push('', 'commit;', '');

writeFileSync(new URL('../supabase/seed-observatoire.sql', import.meta.url), out.join('\n'));
console.log(`${metiers.length} métiers, ${skills.size} compétences, ${sources.size} sources (${links.length} citations).`);
