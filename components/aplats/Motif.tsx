'use client';
import { useEffect, useRef } from 'react';
import { branche, C, cran, doux, pose, trame, type Etat, type Genre } from './toile';

type G = CanvasRenderingContext2D;
const PI = Math.PI;

/** Observatoire : des anneaux gradués tournent autour d'une lentille tramée. */
function observatoire(g: G, { W, H, t, h, mx, my }: Etat) {
  const R = Math.min(W, H) * 0.47, x = W / 2, y = H / 2;
  g.save(); g.translate(x, y); g.lineCap = 'butt';
  const arc = (r: number, l: number, a: number, b: number, c: string | CanvasPattern) => { g.strokeStyle = c; g.lineWidth = l; g.beginPath(); g.arc(0, 0, r, a, b); g.stroke(); };
  const q = (v: number) => cran(t * v + h * 0.8, 0.22) * PI / 2;
  arc(R * 0.86, R * 0.26, q(0.14), q(0.14) + PI * 0.75, C.citron);
  arc(R * 0.86, R * 0.26, q(0.14) + PI * 0.85, q(0.14) + PI * 1.5, trame(g, 'lignes', C.blanc, 5));
  arc(R * 0.56, R * 0.2, -q(0.2), -q(0.2) + PI * 1.1, C.glacier);
  for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * PI + t * 0.05, l = i % 6 ? 0.03 : 0.09; g.strokeStyle = C.blanc; g.lineWidth = 1; g.beginPath(); g.moveTo(Math.cos(a) * R * 0.69, Math.sin(a) * R * 0.69); g.lineTo(Math.cos(a) * R * (0.69 - l), Math.sin(a) * R * (0.69 - l)); g.stroke(); }
  g.translate(mx * 7, my * 7); pose(g, { x: 0, y: 0, s: R * 0.68, genre: 'disque', fond: C.marine, tr: 'points', trc: '#6f86ff', pas: 6 });
  pose(g, { x: R * 0.06, y: -R * 0.06, s: R * 0.24, genre: 'disque', fond: C.blanc });
  g.restore();
}
/** Académie : des marches qui montent par crans, un demi-disque au sommet. */
function academie(g: G, { W, H, t, h }: Etat) {
  const n = 5, s = Math.min(W / 5.2, H / 5), x0 = W / 2 - s * 2.5, y0 = H / 2 + s * 2.4, c = [C.glacier, C.bleu, C.blanc, C.citron, C.marine];
  for (let i = 0; i < n; i++) {
    const k = doux(((t * 0.22 + h * 0.6 - i * 0.07) % 1 + 1) % 1 * 2.2), hh = s * (i + 1) * 0.86, b = Math.sin(k * PI) * s * 0.28;
    g.save(); g.translate(x0 + i * s, y0 - hh - b);
    g.fillStyle = c[i]; g.beginPath(); g.moveTo(0, hh + b); g.lineTo(0, s); g.arc(s, s, s, PI, PI * 1.5); g.lineTo(s, hh + b); g.closePath(); g.fill();
    if (i % 2 === 0) { g.fillStyle = trame(g, i ? 'points' : 'lignes', i === 2 ? C.violet : i ? '#4b62c9' : C.violet, 6); g.fill(); }
    g.restore();
  }
}
/** Business : sept lames biaisées forment une flèche ; une sur deux glisse, puis tout se réaligne. */
function business(g: G, { W, H, t, h }: Etat) {
  const n = 7, hh = Math.min(H * 0.94 / n, W * 0.13), l = Math.min(W - hh * 4, hh * 4.2), x0 = W / 2 - (l + hh * 3.5) / 2, y0 = H / 2 - hh * n / 2;
  const c = [C.bleu, C.marine, C.violet, C.citron, C.marine, C.bleu, C.blanc];
  for (let i = 0; i < n; i++) {
    const v = t * 0.3 + h * 0.8 - Math.abs(i - 3) * 0.05, k = doux(((v % 1) + 1) % 1 / 0.45), gl = Math.sin(k * PI) * hh * 0.9 * (i % 2 ? 1 : -1);
    const x = x0 + Math.min(i, n - i) * hh + gl, y = y0 + i * hh, d = i < 3 ? hh : i > 3 ? -hh : 0;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y);
    if (d) { g.lineTo(x + l + d, y + hh); g.lineTo(x + d, y + hh); } else { g.lineTo(x + l + hh / 2, y + hh / 2); g.lineTo(x + l, y + hh); g.lineTo(x, y + hh); g.lineTo(x + hh / 2, y + hh / 2); }
    g.closePath(); g.fillStyle = c[i]; g.fill();
    if (i === 0 || i === 5) { g.fillStyle = trame(g, 'lignes', '#8ea0ff', 5); g.fill(); } else if (i === 6) { g.fillStyle = trame(g, 'points', C.bleu, 6); g.fill(); }
  }
}
/** Territoires : une mosaïque dont les parcelles pivotent à tour de rôle. */
function territoires(g: G, { W, H, t, h }: Etat) {
  const n = 4, s = Math.min(W, H) * 0.96 / n, x0 = W / 2 - s * 1.5, y0 = H / 2 - s * 1.5;
  const genres: Genre[] = ['quart', 'feuille', 'anneau', 'quart', 'demi', 'quart', 'double', 'feuille', 'anneau', 'quart', 'quart', 'disque', 'feuille', 'double', 'quart', 'anneau'];
  const c = [C.bleu, C.glacier, C.blanc, C.violet, C.citron, C.glacier, C.bleu, C.blanc, C.glacier, C.violet, C.glacier, C.citron, C.blanc, C.bleu, C.glacier, C.violet];
  for (let i = 0; i < 16; i++) {
    const a = (i * 7) % 16 / 16;
    pose(g, { x: x0 + (i % 4) * s, y: y0 + Math.floor(i / 4) * s, s: s + 0.5, genre: genres[i], fond: i % 5 === 3 ? undefined : c[i], tr: i % 5 === 3 ? 'serre' : i % 4 === 1 ? 'points' : i % 7 === 2 ? 'lignes' : undefined, trc: i % 5 === 3 ? C.glacier : '#5b79e6', pas: 5, rot: i + cran(t * 0.12 + a + h * 0.9, 0.18) });
  }
}
/** S'adapter : la nappe de lignes traverse les pièces et garde son cap. */
function nappe(g: G, { W, H, t, h, mx }: Etat, vire: boolean) {
  const n = 26, e = Math.min(6.5, H / 60), ox = vire ? W * 0.56 : W * 0.62, s = Math.min(W * 0.42, H * 0.74);
  pose(g, { x: ox, y: H * 0.5, s, genre: vire ? 'quart' : 'disque', fond: vire ? C.marine : C.glacier, tr: 'points', trc: vire ? '#4257b0' : '#7fb2f2', pas: 8, rot: vire ? 1 : 0 });
  pose(g, { x: ox + s * 0.62, y: H * (vire ? 0.3 : 0.7), s: s * 0.46, genre: vire ? 'feuille' : 'quart', fond: vire ? C.citron : C.violet, rot: cran(t * 0.13 + h * 0.8, 0.2) });
  pose(g, { x: ox - s * 0.66, y: H * (vire ? 0.72 : 0.26), s: s * 0.34, genre: 'anneau', fond: vire ? C.glacier : C.citron, rot: -cran(t * 0.1 + 0.4 + h * 0.8, 0.2) });
  g.lineWidth = 1.4;
  for (let i = 0; i < n; i++) {
    const o = (i - n / 2) * e; g.strokeStyle = i === 9 ? C.citron : C.blanc; g.lineWidth = i === 9 ? 3 : 1.2; g.beginPath();
    for (let k = 0; k <= 60; k++) {
      const u = k / 60; let x = u * W, y: number;
      if (!vire) { const b = Math.exp(-(((u - 0.58) / 0.17) ** 2)); y = H * 0.56 + o * (1 - 0.72 * b) + Math.sin(u * 7 + t * 0.5 + i * 0.05 + mx) * H * 0.05 - b * H * 0.1; }
      else { const b = doux((u - 0.34) / 0.34 - i * 0.003); y = H * 0.74 + o * (1 - b * 0.3) - b * H * 0.5 + Math.sin(u * 5 + t * 0.5) * H * 0.025; x += Math.sin(b * PI) * o * 0.9; }
      if (k) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.stroke();
  }
}
/** Fin de page : la composition de l'ouverture, rassemblée. */
function bouquet(g: G, { W, H, t, h, mx, my }: Etat) {
  const s = Math.min(W / 4, H / 3.05), x0 = W - s * 3.5, y0 = H / 2 - s;
  const P: [number, number, number, Genre, string | undefined, 'lignes' | 'points' | 'serre' | 'biais' | undefined, string, number][] = [
    [0, 2, 1, 'quart', C.violet, 'biais', '#9f88ff', 0], [1, 1, 2, 'anneau', C.glacier, 'lignes', '#7fb2f2', 0], [0.5, 0.4, 0.8, 'feuille', undefined, 'serre', C.blanc, 1],
    [2.6, 2, 1, 'demi', C.marine, 'points', '#5b74e0', 0], [3, 1, 1, 'quart', C.citron, undefined, '', 2], [1.15, 1.9, 0.9, 'disque', C.citron, 'points', '#b9cf2a', 0], [2.3, 0.1, 0.9, 'arche', C.blanc, 'lignes', '#aebcff', 0], [3, 2.2, 0.5, 'feuille', C.violet, undefined, '', 1],
  ];
  P.forEach(([x, y, k, genre, fond, tr, trc, r], i) => pose(g, { x: x0 + x * s - mx * 12 * (0.4 + i % 3 * 0.4), y: y0 + y * s - my * 9 * (0.4 + i % 3 * 0.4), s: s * k, genre, fond, tr, trc, pas: 7, rot: r + cran(t * (0.07 + i % 3 * 0.02) + i * 0.31 + h * 0.3, 0.16) }));
  g.strokeStyle = C.blanc; g.lineWidth = 1; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(x0 + s * 1.5, y0 + s * 2.5, s * (1.9 + i * 0.07), PI, PI * 1.75); g.stroke(); }
}

const dessins = { observatoire, academie, business, territoires, bouquet, adapter: (g: G, e: Etat) => nappe(g, e, false), reconvertir: (g: G, e: Etat) => nappe(g, e, true) };
export function Motif({ nom, className = '' }: { nom: keyof typeof dessins; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const c = ref.current!; return branche(c, dessins[nom], { hote: c.closest<HTMLElement>('a, section') ?? c.parentElement! }).fin; }, [nom]);
  return <canvas ref={ref} className={`motif ${className}`} aria-hidden="true" />;
}
