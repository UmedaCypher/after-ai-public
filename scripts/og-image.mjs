// Génère l'image de partage par défaut et les icônes PNG (Google exige un logo matriciel).
// Usage : node scripts/og-image.mjs (Playwright et Chromium requis). Fichiers écrits dans public/.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const font = (p) => readFileSync(require.resolve(p)).toString('base64');
const geist = font('@fontsource-variable/geist/files/geist-latin-wght-normal.woff2');
const mono = font('@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2');
const css = `@font-face{font-family:G;src:url(data:font/woff2;base64,${geist}) format('woff2');font-weight:100 900}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}body{font-family:G;-webkit-font-smoothing:antialiased}`;
const mark = (s, fond = "#091734") => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${fond}"/><path d="M6.5 15.5a6 6 0 0 1 11 0" fill="none" stroke="#5b8cff" stroke-width="2.2" stroke-linecap="round"/></svg>`;

// Emblème de l'Observatoire (components/Embleme.tsx), en grand et en filigrane.
const orbite = `<svg class="e" viewBox="-98 -76 196 152" fill="none" stroke="currentColor" stroke-width=".5">${Array.from({ length: 18 }, (_, i) => { const t = i / 17; return `<ellipse opacity="${0.25 + 0.5 * t}" rx="${61 - 24 * t}" ry="${12 + 31 * t}" transform="rotate(${-34 + 68 * t})"/>`; }).join('')}</svg>`;

const og = `<style>${css}
.c{width:1200px;height:630px;background:radial-gradient(ellipse at 98% 105%,#4835b6,transparent 65%),linear-gradient(110deg,#07152f,#103879);color:#fff;position:relative;overflow:hidden;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.g{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:60px 60px}
.h{position:absolute;width:900px;height:900px;right:-300px;top:-260px;border-radius:50%;background:radial-gradient(circle,rgba(92,150,255,.28),rgba(92,150,255,0) 62%);filter:blur(20px)}
.e{position:absolute;right:-30px;top:60px;width:560px;color:#8fb8ff}
.l{position:relative;display:flex;align-items:center;gap:18px;font-size:34px;font-weight:600;letter-spacing:-.01em}.l span{color:#adc9ff}
.t b{font-weight:600;background:linear-gradient(110deg,#7fd4ff,#9db4ff 52%,#c3a8ff);-webkit-background-clip:text;color:transparent}
.t{position:relative;font-size:76px;line-height:1.02;font-weight:560;letter-spacing:-.05em;max-width:900px}
.f{position:relative;display:flex;gap:28px;font-family:M;font-size:22px;color:#c5d8ff;text-transform:uppercase;letter-spacing:.06em}.f b{color:#7fd4ff;font-weight:500}</style>
<div class="c"><div class="g"></div><div class="h"></div>${orbite}
<div class="l">${mark(52, "#1b3468")}Institut <span>1801</span></div>
<div class="t">Le travail change.<br><b>Préparons l’avenir.</b></div>
<div class="f"><span><b>01</b> Observatoire</span><span><b>02</b> Académie</span><span><b>03</b> Business</span><span><b>04</b> Territoires</span></div></div>`;

const icon = (s) => `<style>${css}body{width:${s}px;height:${s}px;background:#fff;display:flex;align-items:center;justify-content:center}</style>${mark(Math.round(s * 0.86))}`;

const browser = await chromium.launch();
const shot = async (html, w, h, path) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path, clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
};
await shot(og, 1200, 630, 'public/og/institut1801.png');
await shot(icon(512), 512, 512, 'public/icon-512.png');
await shot(icon(192), 192, 192, 'public/icon-192.png');
await shot(icon(180), 180, 180, 'public/apple-touch-icon.png');
await browser.close();
console.log('ok');
