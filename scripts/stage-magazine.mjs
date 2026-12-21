// Wrangler runs after OpenNext. Copy only the public magazine's prerendered pages.
import { readdirSync, mkdirSync, copyFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = '.open-next/cache';
const out = '.open-next/assets/cdn-cgi/_next_cache';
let staged = 0;
let hasIndex = false;
for (const file of readdirSync(root, { recursive: true })) {
  const relative = file.replaceAll('\\', '/');
  if (!/^[^/]+\/(?:route-cache\/APP_PAGE\/[^/]+\/\$\/)?actualites(?:\/.*)?\.cache$/.test(relative)) continue;
  const entry = JSON.parse(readFileSync(join(root, file), 'utf8'));
  if (entry.type !== 'app' || !entry.html || !entry.rsc) continue;
  const dest = join(out, file);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(root, file), dest);
  staged++;
  if (relative.endsWith('/actualites.cache') && entry.html.includes('class="prisme"')) hasIndex = true;
}
if (!hasIndex) throw new Error('Missing prerendered Prisme HTML or RSC. Aborting deployment.');
console.log('Magazine pages staged:', staged);
