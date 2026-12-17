// Génère les PDF de l'étude à partir des pages imprimables (serveur Next lancé : npm run dev).
// Usage : node scripts/etude-idf/3_pdf.mjs [http://localhost:3000]
import { createRequire } from 'node:module';
// Playwright n'est pas une dépendance du site : installé à part (ou via NODE_PATH).
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:3000';
const data = JSON.parse(readFileSync(new URL('../../lib/etudes-idf/data.json', import.meta.url)));
const out = new URL('../../public/rapports/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const pages = [
  ['/rapports/ia-emploi-ile-de-france/', 'institut1801-ia-emploi-ile-de-france.pdf'],
  ...data.territoires.map((t) => [`/rapports/ia-emploi-ile-de-france/${t.slug}/`, `institut1801-fiche-${t.slug}.pdf`]),
];
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [path, file] of pages) {
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out + file, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('✓', file);
}
await browser.close();
