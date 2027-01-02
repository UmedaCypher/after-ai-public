'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { branche, C, chemin, cran, mix, pose, sortie, borne, type Genre, type Trame } from './toile';

interface P { x: number; y: number; s: number; g: Genre; f?: string; tr?: Trame; c?: string; pas?: number; r: number; v: number; d: number; trait?: string; loupe?: 'clair' | 'sombre' }
/** Positions en unités de portrait, depuis son centre. v : vitesse du quart de tour ; d : profondeur. */
const derriere: P[] = [
  { x: -0.02, y: 0.05, s: 1.34, g: 'disque', f: C.glacier, tr: 'points', c: '#8fbdf5', pas: 9, r: 0, v: 0, d: 0.15 },
  { x: -0.98, y: 0.2, s: 0.62, g: 'anneau', f: C.bleu, tr: 'lignes', c: '#5f78ff', pas: 6, r: 0, v: 0.1, d: 0.5 },
  { x: -0.6, y: -0.2, s: 0.3, g: 'feuille', f: C.violet, r: 1, v: 0.13, d: 0.8 },
  { x: -1.52, y: 0.34, s: 0.34, g: 'demi', tr: 'serre', c: C.bleu, pas: 5, r: 2, v: 0.09, d: 0.9 },
  { x: -1.42, y: -0.06, s: 0.17, g: 'quart', f: C.citron, r: 2, v: 0.16, d: 1.3 },
  { x: -2.02, y: 0.26, s: 0.56, g: 'quart', f: C.glacier, r: 1, v: 0.07, d: 0.4 },
  { x: 0.74, y: -0.12, s: 0.5, g: 'quart', f: C.violet, tr: 'biais', c: '#9f88ff', pas: 7, r: 0, v: 0.11, d: 0.55 },
  { x: 1.08, y: 0.3, s: 0.46, g: 'feuille', f: C.bleu, r: 0, v: 0.12, d: 0.7 },
  { x: 1.52, y: 0.06, s: 0.4, g: 'anneau', tr: 'lignes', c: C.marine, pas: 5, r: 3, v: 0.14, d: 1 },
  { x: 1.5, y: 0.42, s: 0.24, g: 'disque', f: C.citron, tr: 'points', c: '#b9cf2a', pas: 7, r: 0, v: 0, d: 1.2 },
  { x: 2.04, y: 0.3, s: 0.6, g: 'demi', f: C.glacier, tr: 'lignes', c: '#8fbdf5', pas: 6, r: 3, v: 0.08, d: 0.4 },
];
/** Devant : le portrait se relit en lignes, comme une machine le lirait. */
const devant: P[] = [
  { x: -0.15, y: 0.02, s: 0.32, g: 'quart', f: C.bleu, r: 2, v: 0.12, d: 1, loupe: 'clair' },
  { x: 0.17, y: 0.25, s: 0.36, g: 'feuille', f: C.citron, r: 1, v: 0.1, d: 1.1, loupe: 'sombre' },
];

/** Étiquettes : position (unités de portrait) et point du portrait qu'elles désignent. */
const fiches = [
  { slug: 'monteur-video', nom: 'Monteur vidéo', x: -0.86, y: -0.3, a: -0.2, b: -0.22 },
  { slug: 'comptable', nom: 'Comptable', x: -0.8, y: 0.16, a: -0.13, b: 0.17 },
  { slug: 'agent-immobilier', nom: 'Agent immobilier', x: 0.8, y: -0.34, a: 0.14, b: -0.2 },
  { slug: 'developpeur', nom: 'Développeur', x: 0.86, y: 0.12, a: 0.2, b: 0.02 },
];

function lecture(img: HTMLImageElement, mode: 'clair' | 'sombre') {
  const n = 940, c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(img, 0, 0, n, n);
  const d = g.getImageData(0, 0, n, n).data; g.clearRect(0, 0, n, n);
  g.fillStyle = mode === 'clair' ? '#fff' : C.marine;
  for (let y = 5; y < n; y += 10) for (let x = 0; x < n; x += 2) {
    const k = (y * n + x) * 4, l = (d[k] * 0.3 + d[k + 1] * 0.59 + d[k + 2] * 0.11) / 255, a = d[k + 3] / 255;
    const h = (mode === 'clair' ? l : 1 - l) * a * 9.2;
    if (h > 0.7) g.fillRect(x, y - h / 2, 2, h);
  }
  return c;
}

/** Ouverture : le titre et le portrait de l'accueil actuel, dans une composition de formes qui pivotent par crans. */
export function Heros({ niveaux }: { niveaux: Record<string, string> }) {
  const cv = useRef<HTMLCanvasElement>(null), img = useRef<HTMLImageElement>(null), scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const im = img.current!, sc = scene.current!;
    const ecrans: Partial<Record<'clair' | 'sombre', HTMLCanvasElement>> = {};
    let pret = false;
    const b = branche(cv.current!, (g, { W, H, t, mx, my, calme, rect }) => {
      const U = im.offsetWidth || 440, cx = W / 2, cy = H - U * 0.43;
      const parti = calme ? 0 : borne(-(rect.top - innerHeight + H) / H, 0, 1.2);
      const place = (p: P, i: number) => {
        const e = calme ? 1 : sortie((t - 0.1 - i * 0.06) / 1.3), ec = 1 + parti * 0.55 * p.d + (1 - e) * 0.9;
        return {
          x: cx + p.x * U * ec - mx * 16 * p.d, y: cy + p.y * U - my * 10 * p.d + (1 - e) * U * 0.3 - parti * U * 0.22 * p.d,
          s: p.s * U * mix(0.4, 1, e), rot: p.r + (p.v && !calme ? cran(t * p.v + i * 0.37, 0.16) : 0) + (1 - e) * 1.2 + parti * 0.5 * (i % 2 ? 1 : -1) * (p.v ? 1 : 0),
        };
      };
      // grands arcs fins, d'un bord à l'autre
      g.lineWidth = 1;
      for (let i = 0; i < 9; i++) { g.strokeStyle = i === 4 ? C.bleu : '#a9b4e4'; g.beginPath(); g.ellipse(cx - mx * 6, H * 1.02, U * (1.3 + i * 0.045 + parti * 0.1 * i), U * (0.73 + i * 0.036), 0, Math.PI, 0); g.stroke(); }
      derriere.forEach((p, i) => { const o = place(p, i); pose(g, { ...o, genre: p.g, fond: p.f, tr: p.tr, trc: p.c, pas: p.pas, trait: p.trait }); });
      if (!pret) return;
      const px = cx - U / 2, py = cy - U * 0.5;
      g.drawImage(im, px, py, U, U);
      devant.forEach((p, i) => {
        const o = place(p, i + 6);
        g.save(); g.translate(o.x, o.y); g.rotate(o.rot * Math.PI / 2); chemin(g, p.g, o.s); g.clip();
        g.fillStyle = p.f!; g.fillRect(-o.s, -o.s, o.s * 2, o.s * 2);
        g.rotate(-o.rot * Math.PI / 2); g.translate(-o.x, -o.y);
        g.drawImage(ecrans[p.loupe!]!, px, py, U, U); g.restore();
      });
      // filets des étiquettes
      if (W > 900) for (const [i, f] of fiches.entries()) {
        const k = calme ? 1 : sortie((t - 1 - i * 0.12) / 0.9), x0 = cx + f.a * U, y0 = cy + f.b * U, x1 = cx + f.x * U, y1 = cy + f.y * U, m = mix(x0, x1, 0.45);
        g.strokeStyle = C.marine; g.fillStyle = C.marine; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y0);
        g.lineTo(mix(x0, m, borne(k * 2)), mix(y0, y1, borne(k * 2))); if (k > 0.5) g.lineTo(mix(m, x1, k * 2 - 1), y1); g.stroke();
        g.fillStyle = C.blanc; g.beginPath(); g.arc(x0, y0, 4.5, 0, 7); g.fill(); g.stroke(); g.fillStyle = C.bleu; g.beginPath(); g.arc(x0, y0, 2, 0, 7); g.fill();
      }
    }, { hote: sc.parentElement! });
    const charge = () => { ecrans.clair = lecture(im, 'clair'); ecrans.sombre = lecture(im, 'sombre'); pret = true; sc.classList.add('pret'); b.redessine(); };
    if (im.complete && im.naturalWidth) charge(); else im.addEventListener('load', charge, { once: true });
    return () => { b.fin(); im.removeEventListener('load', charge); };
  }, []);

  return (
    <section className="heros" aria-labelledby="ap-titre">
      <div className="heros-texte">
        <h1 id="ap-titre"><span>L’IA est inévitable.</span> <span>La subir ne l’est pas.</span></h1>
        <p><strong>Dans les économies avancées, 60&nbsp;% des emplois sont exposés à l’IA.</strong> L’Institut 1801 aide salariés, entreprises et territoires à s’y préparer.</p>
        <div className="actions">
          <Link href="/carriere/diagnostic/#diagnostic" className="bt bt-plein">Tester mon métier</Link>
          <Link href="/business/" className="bt bt-trait">Auditer mon entreprise</Link>
        </div>
      </div>
      <div ref={scene} className="heros-scene">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={img} src="/spectre-1801.webp" alt="" width={1254} height={1254} className="heros-portrait" fetchPriority="high" />
        <canvas ref={cv} aria-hidden="true" />
        <ul className="fiches" aria-label="Exposition de quelques métiers à l’IA">
          {fiches.map((f) => (
            <li key={f.slug} style={{ '--x': f.x, '--y': f.y } as React.CSSProperties} className={f.x < 0 ? 'g' : 'd'}>
              <Link href={`/carriere/metiers/${f.slug}/`}><b>{f.nom}</b><span>Exposition {niveaux[f.slug]}</span></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
