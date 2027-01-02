'use client';
import { useEffect, useRef } from 'react';
import { branche, borne, C, chemin, doux, mix, trame, type Couleur, type Genre } from './toile';

const alea = (i: number) => { const v = Math.sin(i * 127.1 + 31.7) * 43758.5; return v - Math.floor(v); };

/**
 * Passage d'une section à l'autre : la couleur suivante n'arrive pas par un bord droit, elle se tisse.
 * `lames` : lames inégales aux têtes taillées ; `points` : trame qui grossit ; `tuiles` : pièces qui pivotent et se ferment.
 */
export function Passage({ de, vers, type }: { de: Couleur; vers: Couleur; type: 'lames' | 'points' | 'tuiles' }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const b = branche(ref.current!, (g, { W, H, rect, calme }) => {
      const p = calme ? 0.62 : borne((innerHeight - rect.top) / (innerHeight * 0.55 + H));
      const A = C[de], B = C[vers];
      g.fillStyle = A; g.fillRect(0, 0, W, H);

      if (type === 'points') {
        const s = W < 700 ? 15 : 22, l = s * 0.866;
        g.fillStyle = B; g.beginPath();
        for (let j = 0, y = l / 2; y < H + s; j++, y += l) for (let x = (j % 2) * s / 2; x < W + s; x += s) {
          const onde = 0.1 * Math.sin(x / W * 5 + 1) + 0.05 * Math.sin(x / W * 13);
          const k = borne((y / H) * 1.25 + p * 1.25 - 1.12 + onde);
          const r = s * 0.62 * k; if (r < 0.5) continue;
          g.moveTo(x + r, y); g.arc(x, y, r, 0, 7);
        }
        g.fill(); g.fillRect(0, H - 2, W, 2); return;
      }

      if (type === 'tuiles') {
        // pièces carrées, en nombre entier de rangées : la première n'est jamais coupée par le haut
        const l = Math.max(2, Math.round(H / (W / (W < 700 ? 5 : 11)))), s = H / l, n = Math.ceil(W / s), genres: Genre[] = ['quart', 'feuille', 'anneau', 'quart', 'demi', 'arche'];
        for (let j = 0; j < l; j++) for (let i = 0; i < n; i++) {
          const a = alea(i * 7 + j * 31), y = H - (j + 0.5) * s, x = (i + 0.5) * s;
          // la dernière rangée reste en pièces : le bord garde son dessin une fois le passage terminé
          const dernier = j >= l - 2 && (j === l - 1 || a > 0.45) ? 0.6 : 1;
          const k = Math.min(dernier, borne(p * 2.3 - j / l * 0.9 - a * 0.45));
          if (k >= 1) { g.fillStyle = B; g.fillRect(x - s / 2 - 0.5, y - s / 2 - 0.5, s + 1, s + 1); continue; }
          if (k <= 0) continue;
          g.save(); g.translate(x, y); g.beginPath(); g.rect(-s / 2 - 0.5, -s / 2 - 0.5, s + 1, s + 1); g.clip();
          const plein = doux((k - 0.62) / 0.38), r = Math.floor(a * 4) + doux(k / 0.6);
          g.save(); g.rotate(r * Math.PI / 2);
          chemin(g, genres[Math.floor(a * 97) % 6], s * mix(0.3, 1, doux(k / 0.55)));
          g.fillStyle = a > 0.62 && plein < 1 ? trame(g, a > 0.8 ? 'serre' : 'points', B, 6) : B; g.fill();
          if (plein > 0) { g.beginPath(); g.arc(-s / 2, s / 2, s * 1.5 * plein, 0, 7); g.fillStyle = B; g.fill(); }
          g.restore(); g.restore();
        }
        g.fillStyle = B; g.fillRect(0, H - 2, W, 2); return;
      }

      // lames
      const n = W < 700 ? 7 : 15; let x = 0; const poids = Array.from({ length: n }, (_, i) => 0.35 + alea(i + 3) * 1.3), tot = poids.reduce((a, v) => a + v, 0);
      for (let i = 0; i < n; i++) {
        const w = poids[i] / tot * W, a = alea(i * 3 + 11), k = doux(p * 1.55 - a * 0.5);
        const tete = Math.min(w, H * 0.4), h = mix(H * 0.04, H * (0.4 + 0.32 * alea(i * 5 + 2)), k), y = H - h;
        // une lame tramée part devant, la lame pleine la rattrape
        const trace = (y0: number) => {
          g.beginPath(); g.moveTo(x, H + 1);
          const c = Math.floor(a * 40) % 4;
          if (c === 0) { g.lineTo(x, y0 + w); g.arc(x + w, y0 + w, w, Math.PI, Math.PI * 1.5); }
          else if (c === 1) { g.lineTo(x, y0); g.arc(x, y0 + w, w, -Math.PI / 2, 0); }
          else if (c === 2) { g.lineTo(x, y0 + tete * 0.7); g.lineTo(x + w, y0); }
          else { g.lineTo(x, y0 + w / 2); g.arc(x + w / 2, y0 + w / 2, w / 2, Math.PI, 0); }
          g.lineTo(x + w, H + 1); g.closePath();
        };
        const av = doux(p * 1.9 - a * 0.5);
        { trace(H - mix(H * 0.1, h + H * 0.06 + H * 0.2 * a, av)); g.fillStyle = trame(g, a > 0.5 ? 'lignes' : 'points', B, 6); g.fill(); }
        trace(y); g.fillStyle = B; g.fill(); g.fillRect(x - 0.5, y + tete, w + 1, H);
        x += w;
      }
    }, { anime: false });
    return b.fin;
  }, [de, vers, type]);
  return <canvas ref={ref} className="passage" data-nuit={de === 'bleu' || undefined} aria-hidden="true" />;
}
