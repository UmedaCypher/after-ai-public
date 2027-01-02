/**
 * Génère supabase/seed-courses.sql à partir du catalogue (lib/catalogue.ts).
 * À relancer après chaque changement de catalogue ou de prix : `npm run supabase:courses`,
 * puis exécuter le fichier dans l'éditeur SQL de Supabase (il met à jour sans rien supprimer).
 */
import { writeFileSync } from 'node:fs';
import { formations } from '../lib/catalogue.ts';

const q = (s) => `'${String(s).replace(/'/g, "''")}'`;
const cents = (price) => {
  if (/gratuit/i.test(price)) return 0;
  const m = price.replace(/\s/g, '').match(/(\d+(?:[.,]\d+)?)€/);
  if (!m) throw new Error(`Prix illisible : ${price}`);
  return Math.round(parseFloat(m[1].replace(',', '.')) * 100);
};

// Une fiche « Sur devis » n'a pas de prix : elle garde la ligne créée par les migrations.
const rows = formations.filter((f) => !/devis/i.test(f.price)).map((f) => `  (${q(f.slug)}, ${q(f.title)}, ${q(f.status)}, ${cents(f.price)})`);
const sql = `-- Généré par scripts/supabase-courses.mjs depuis lib/catalogue.ts. Ne pas modifier à la main.
insert into public.courses (slug, title, status, price_cents) values
${rows.join(',\n')}
on conflict (slug) do update set title = excluded.title, status = excluded.status, price_cents = excluded.price_cents;
`;
writeFileSync(new URL('../supabase/seed-courses.sql', import.meta.url), sql);
console.log(`${rows.length} formations écrites dans supabase/seed-courses.sql`);
