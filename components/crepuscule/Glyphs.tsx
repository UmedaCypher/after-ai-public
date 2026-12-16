'use client';

import { useEffect, useRef } from 'react';

/**
 * Fond « Caractères » : une scène faite de fines particules sur le noir bleuté.
 * Un relief parcouru de lignes, un ciel d'étoiles, et deux silhouettes qui se tendent la main :
 * une IA (bleu, translucide, qui scintille) et une personne (blanc, liseré lumineux).
 * Les particules sont de petits points ; par moments, certaines deviennent des caractères.
 * Au passage de la souris, elles s'écartent, s'éclairent en bleu et se changent en caractères.
 *
 * Rendu : les points sont écrits directement dans un tampon de pixels (rapide pour des dizaines
 * de milliers de points), les caractères sont posés par-dessus. Mouvement réduit : image fixe.
 * Hors écran ou onglet caché : pause.
 */

const CHARS = '01<>/\\{}[]#$%&?*+=:;xai';
const BG = [11, 14, 20];
// Teintes : personne et relief (blanc bleuté), IA (bleu glacé), survol (bleu du site).
const TINTS = [[230, 236, 246], [143, 176, 255], [47, 107, 255]];

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const sstep = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Une silhouette debout, de profil trois-quarts, qui tend le bras vers l'autre.
 * Coordonnées en unités de hauteur : pieds en y = 0, tête vers y = -1 ; dir = +1 regarde à droite.
 */
function figure(g: CanvasRenderingContext2D, x: number, ground: number, H: number, dir: number) {
  const P = (u: number, v: number): [number, number] => [x + dir * u * H, ground + v * H];
  const seg = (pts: [number, number][], w: number) => {
    g.lineWidth = w * H; g.beginPath(); g.moveTo(...P(...pts[0]));
    for (let i = 1; i < pts.length; i++) g.lineTo(...P(...pts[i]));
    g.stroke();
  };
  const blob = (u: number, v: number, rx: number, ry: number, rot = 0) => {
    const [a, b] = P(u, v); g.beginPath(); g.ellipse(a, b, rx * H, ry * H, rot * dir, 0, Math.PI * 2); g.fill();
  };
  g.lineCap = 'round'; g.lineJoin = 'round';
  // Tête, légèrement penchée vers l'autre, et nuque.
  blob(0.012, -0.918, 0.052, 0.064, 0.15);
  seg([[0.0, -0.87], [0.004, -0.825]], 0.042);
  // Torse : épaules, poitrine, taille, bassin.
  g.beginPath();
  const torso: [number, number][] = [[-0.098, -0.818], [-0.06, -0.832], [0.06, -0.832], [0.1, -0.812], [0.094, -0.72], [0.074, -0.6], [0.07, -0.52], [0.082, -0.47], [-0.08, -0.47], [-0.07, -0.53], [-0.082, -0.64], [-0.1, -0.74]];
  g.moveTo(...P(...torso[0])); torso.slice(1).forEach((p) => g.lineTo(...P(...p))); g.closePath(); g.fill();
  // Jambes : cuisse, genou, mollet, pied ; une jambe légèrement en avant.
  seg([[-0.04, -0.48], [-0.05, -0.26]], 0.07);
  seg([[-0.05, -0.26], [-0.062, -0.035]], 0.05);
  blob(-0.04, -0.016, 0.052, 0.018);
  seg([[0.04, -0.48], [0.07, -0.26]], 0.07);
  seg([[0.07, -0.26], [0.085, -0.035]], 0.05);
  blob(0.11, -0.016, 0.052, 0.018);
  // Bras le long du corps.
  seg([[-0.085, -0.79], [-0.112, -0.62]], 0.044);
  seg([[-0.112, -0.62], [-0.106, -0.47]], 0.036);
  blob(-0.104, -0.445, 0.02, 0.03);
  // Bras tendu vers l'autre, main ouverte.
  seg([[0.075, -0.79], [0.17, -0.715]], 0.044);
  seg([[0.17, -0.715], [0.262, -0.69]], 0.034);
  blob(0.285, -0.69, 0.03, 0.017, -0.1);
}

type Parts = {
  x: Float32Array; y: Float32Array; a: Float32Array; ph: Float32Array; k: Uint8Array; sz: Uint8Array;
  n: number;
};

export function Glyphs() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const host = cv.parentElement!;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() || 'ui-monospace, monospace';

    let w = 0, h = 0, dpr = 1, W = 0, Hh = 0, wide = true;
    let img: ImageData | null = null, bg: Uint8ClampedArray | null = null;
    let P: Parts = { x: new Float32Array(0), y: new Float32Array(0), a: new Float32Array(0), ph: new Float32Array(0), k: new Uint8Array(0), sz: new Uint8Array(0), n: 0 };
    let heat = new Float32Array(0), charOf = new Int8Array(0);
    let hand = { x: -1e4, y: -1e4 };
    let px = -1e4, py = -1e4, hover = 0, raf = 0, visible = true;
    const t0 = performance.now();

    const layout = () => {
      const r = host.getBoundingClientRect();
      w = r.width; h = r.height; wide = w >= 1024;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(w * dpr); Hh = Math.round(h * dpr);
      cv.width = W; cv.height = Hh;
      img = ctx.createImageData(W, Hh);
      bg = new Uint8ClampedArray(W * Hh * 4);
      for (let i = 0; i < bg.length; i += 4) { bg[i] = BG[0]; bg[i + 1] = BG[1]; bg[i + 2] = BG[2]; bg[i + 3] = 255; }

      const xs: number[] = [], ys: number[] = [], as: number[] = [], ks: number[] = [], szs: number[] = [];
      const add = (x: number, y: number, a: number, k: number, s = 1) => { xs.push(x); ys.push(y); as.push(a); ks.push(k); szs.push(s); };
      const area = w * h;

      // Relief : monte vers la droite sur grand écran, reparaît autour de la carte.
      const ridge = wide
        ? (x: number) => h * 0.975 - h * 0.36 * sstep(w * 0.25, w * 1.05, x) - 12 * Math.sin(x * 0.006 + 1)
        : (x: number) => h * 0.985 - h * 0.05 * sstep(0, w, x) - 8 * Math.sin(x * 0.01 + 1);

      // Étoiles.
      for (let i = 0; i < area * 0.0007; i++) {
        const x = Math.random() * w, y = Math.random() * h;
        if (y < ridge(x)) add(x, y, 0.15 + 0.7 * Math.random() ** 3, 0, Math.random() < 0.08 ? 2 : 1);
      }
      // Relief : on tire des points au hasard et on garde selon la densité (crête, lignes, matière).
      const tries = area * (wide ? 0.09 : 0.06);
      for (let i = 0; i < tries; i++) {
        const x = Math.random() * w, y = Math.random() * h;
        const rd = ridge(x), d = y - rd;
        let v: number;
        if (d < 0) v = 0.35 * Math.exp(d / 14);
        else {
          v = 0.06 + 0.5 * Math.exp(-d / 18) + 0.1 * Math.exp(-d / 160);
          for (let l = 1; l <= 5; l++) {
            const ly = rd + l * l * 8 + 12 * Math.sin(x * (0.004 + l * 0.0011) + l * 1.7);
            v += 0.7 * Math.exp(-Math.abs(y - ly) / 1.6) * (0.5 + 0.5 * Math.sin(x * 0.01 * l + l));
          }
        }
        if (wide) v *= 0.35 + 0.65 * sstep(w * 0.1, w * 0.5, x);
        if (Math.random() < v) add(x, y, Math.min(1, 0.25 + v * 0.9), 0, v > 0.75 && Math.random() < 0.3 ? 2 : 1);
      }

      // Silhouettes : dessinées en pleine résolution, puis échantillonnées en particules,
      // plus denses et plus vives sur les contours (le liseré de lumière).
      hand = { x: -1e4, y: -1e4 };
      if (wide) {
        const card = host.querySelector('.enter + .enter')?.getBoundingClientRect();
        const cx = card ? card.left - r.left - 100 : w * 0.48;
        const FH = Math.min(h * 0.27, 200);
        const ground = h - Math.max(16, h * 0.025);
        const x0 = Math.max(0, Math.floor(cx - FH * 0.75)), y0 = Math.max(0, Math.floor(ground - FH * 1.05));
        const bw = Math.ceil(FH * 1.5), bh = Math.ceil(FH * 1.1);
        const off = document.createElement('canvas'); off.width = bw; off.height = bh;
        const g = off.getContext('2d', { willReadFrequently: true })!;
        g.translate(-x0, -y0);
        g.fillStyle = g.strokeStyle = 'rgb(0,0,255)'; figure(g, cx - FH * 0.29, ground, FH, 1);   // l'IA
        g.fillStyle = g.strokeStyle = 'rgb(255,0,0)'; figure(g, cx + FH * 0.29, ground, FH, -1);  // la personne
        const data = g.getImageData(0, 0, bw, bh).data;
        const at = (i: number, j: number) => (i < 0 || j < 0 || i >= bw || j >= bh ? 0 : Math.max(data[(j * bw + i) * 4], data[(j * bw + i) * 4 + 2]));
        for (let j = 0; j < bh; j++) {
          for (let i = 0; i < bw; i++) {
            const o = (j * bw + i) * 4, rr = data[o], bb = data[o + 2];
            if (rr < 40 && bb < 40) continue;
            const ai = bb > rr;
            const edge = at(i - 2, j) < 40 || at(i + 2, j) < 40 || at(i, j - 2) < 40 || at(i, j + 2) < 40;
            const p = ai ? (edge ? 0.55 : 0.2) : (edge ? 0.85 : 0.38);
            if (Math.random() > p) continue;
            const x = x0 + i + Math.random() - 0.5, y = y0 + j + Math.random() - 0.5;
            add(x, y, ai ? (edge ? 0.85 : 0.5) : (edge ? 1 : 0.62), ai ? 2 : 1, 1);
          }
        }
        hand = { x: cx, y: ground - FH * 0.69 };
      }

      const n = xs.length;
      P = { x: Float32Array.from(xs), y: Float32Array.from(ys), a: Float32Array.from(as), k: Uint8Array.from(ks), sz: Uint8Array.from(szs), ph: new Float32Array(n), n };
      for (let i = 0; i < n; i++) P.ph[i] = Math.random() * Math.PI * 2;
      heat = new Float32Array(n); charOf = new Int8Array(n).fill(-1);
    };

    const draw = (time: number) => {
      if (!img || !bg) return;
      const d = img.data;
      d.set(bg);
      const R = wide ? 110 : 80, R2 = R * R;
      const sweep = ((time * 0.06) % 1.4 - 0.2) * w;
      const pulse = 0.5 + 0.5 * Math.sin(time * 2.2);
      const chars: [number, number, number, number, number][] = [];
      for (let i = 0; i < P.n; i++) {
        let x = P.x[i], y = P.y[i];
        const k = P.k[i];
        let a = P.a[i] * (0.8 + 0.2 * Math.sin(time * 1.5 + P.ph[i]));
        if (k === 2) a *= 0.7 + 0.3 * Math.sin(time * 3 + y * 0.09);   // l'IA scintille
        if (k === 0) a *= 1 + 0.6 * Math.exp(-(((x - sweep) / 150) ** 2));
        // Souris : écart, chaleur qui retombe doucement.
        const dx = x - px, dy = y - py, d2 = dx * dx + dy * dy;
        const m = d2 < R2 * 4 ? Math.exp(-d2 / R2) * hover : 0;
        heat[i] = Math.max(m, heat[i] * 0.965);
        const hk = heat[i];
        if (m > 0.01) { const f = (m * 16) / Math.max(Math.sqrt(d2), 1); x += dx * f; y += dy * f; }
        const touch = Math.exp(-Math.hypot(x - hand.x, y - hand.y) / 18) * pulse;
        x += Math.sin(time * 0.6 + P.ph[i]) * 0.6;
        a = Math.min(1, a + hk * 0.5 + touch * 0.9);
        let tint = k === 2 ? 1 : 0;
        if (hk > 0.3 || touch > 0.35) tint = 2;
        // Caractères : quelques-uns au hasard, et beaucoup sous la souris.
        if (charOf[i] < 0 && a > 0.4 && Math.random() < 0.0004) charOf[i] = Math.floor(Math.random() * CHARS.length);
        else if (charOf[i] >= 0 && Math.random() < 0.025) charOf[i] = -1;
        const asChar = charOf[i] >= 0 || (hk > 0.35 && P.ph[i] < 3.2);
        if (asChar && chars.length < 900) {
          const ci = charOf[i] >= 0 ? charOf[i] : (Math.floor(time * 9 + P.ph[i] * 4) % CHARS.length);
          chars.push([x, y, ci, tint, a]);
          continue;
        }
        // Le point : 1 pixel écran (2 pour les plus vifs), ajouté à la couleur de fond.
        const c = TINTS[tint];
        const X = Math.round(x * dpr), Y = Math.round(y * dpr), s = P.sz[i] === 2 ? 2 : 1;
        for (let oy = 0; oy < s; oy++) for (let ox = 0; ox < s; ox++) {
          const xx = X + ox, yy = Y + oy;
          if (xx < 0 || yy < 0 || xx >= W || yy >= Hh) continue;
          const o = (yy * W + xx) * 4;
          d[o] += c[0] * a; d[o + 1] += c[1] * a; d[o + 2] += c[2] * a;
        }
      }
      ctx.putImageData(img, 0, 0);
      if (chars.length) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.font = `500 9px ${mono}`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (const [x, y, ci, t, a] of chars) {
          const c = TINTS[t];
          ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${Math.min(1, a + 0.15)})`;
          ctx.fillText(CHARS[ci], x, y);
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      }
    };

    const tick = (now: number) => {
      hover += ((px > -1e3 ? 1 : 0) - hover) * 0.08;
      draw((now - t0) / 1000);
      if (visible) raf = requestAnimationFrame(tick);
    };

    let alive = true;
    const ro = new ResizeObserver(() => { layout(); if (reduce) draw(3); });
    const onMove = (e: PointerEvent) => { const r = host.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
    const onLeave = () => { px = py = -1e4; };
    const io = new IntersectionObserver(([en]) => {
      const was = visible; visible = en.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) raf = requestAnimationFrame(tick);
    });
    const onVis = () => { const was = visible; visible = !document.hidden; if (visible && !was && !reduce) raf = requestAnimationFrame(tick); };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      if (!alive) return;
      layout();
      ro.observe(host);
      if (reduce) { draw(3); return; }
      io.observe(host);
      document.addEventListener('visibilitychange', onVis);
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
      raf = requestAnimationFrame(tick);
    });
    return () => {
      alive = false;
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
