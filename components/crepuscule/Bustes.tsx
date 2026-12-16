'use client';

import { useEffect, useRef } from 'react';

/**
 * Fond « Bustes » : deux portraits en particules fines, cadrés en buste, côte à côte.
 * À gauche une personne (grain blanc, voilée, qui se défait en fumée), à droite un robot
 * (grain bleu, visière lumineuse, coutures). Ils nous font face, puis tournent lentement
 * jusqu'à se retrouver dos à dos, de profil, et reviennent : une boucle de seize secondes
 * qui respire. Les bustes sont de vrais nuages de points en 3D, éclairés et vus en perspective.
 * Par moments, des grains deviennent des caractères ; au survol, ils s'écartent et se brouillent.
 *
 * Rendu : points écrits dans un tampon de pixels, caractères posés par-dessus.
 * Mouvement réduit : image fixe (de face). Hors écran ou onglet caché : pause.
 */

const CHARS = '01<>/\\{}[]#$%&?*+=:;xai';
const BG = [11, 14, 20];
const TINTS = [[232, 237, 246], [143, 176, 255], [47, 107, 255], [205, 220, 255]];
const LOOP = 16;

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const sstep = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const spow = (v: number, p: number) => Math.sign(v) * Math.abs(v) ** p;
const g2 = (a: number, b: number) => Math.exp(-a * a - b * b);

type V3 = [number, number, number];
type Shape = (u: number, v: number) => V3;

/** Tête humaine : ellipsoïde déformé (mâchoire, nez, arcades, yeux, lèvres, menton, oreilles). u = longitude, v = latitude. */
const humanHead: Shape = (u, v) => {
  const sx = Math.cos(v) * Math.sin(u), sy = Math.sin(v), sz = Math.cos(v) * Math.cos(u);
  let x = 0.72 * sx, y = sy, z = 0.94 * sz;
  if (sy < 0) { const k = sstep(0, -0.95, sy); x *= 1 - 0.3 * k; z *= 1 - 0.1 * k; }
  if (sz < 0) z *= 1 + 0.16 * sstep(-0.6, 0.3, sy);   // l'arrière du crâne
  if (sz > 0) {
    const f = sz;
    z += 0.32 * g2(sx / 0.085, (sy + 0.08) / 0.2) * f * (1 + 0.6 * sstep(0.1, -0.25, sy));
    z += 0.07 * g2(sx / 0.45, (sy - 0.24) / 0.07) * f;
    z -= 0.1 * (g2((sx - 0.3) / 0.14, (sy - 0.1) / 0.09) + g2((sx + 0.3) / 0.14, (sy - 0.1) / 0.09)) * f;
    z += 0.05 * (g2((sx - 0.42) / 0.14, (sy + 0.12) / 0.12) + g2((sx + 0.42) / 0.14, (sy + 0.12) / 0.12)) * f;
    z += 0.06 * g2(sx / 0.22, (sy + 0.43) / 0.07) * f;
    z += 0.09 * g2(sx / 0.25, (sy + 0.72) / 0.1) * f;
  }
  x += Math.sign(sx) * 0.1 * g2((Math.abs(u) - Math.PI / 2) / 0.16, v / 0.22);
  return [x, y, z];
};

/** Tête de robot : superellipsoïde (plus anguleux), plaque de visage, disques latéraux. */
const robotHead: Shape = (u, v) => {
  const sx = Math.cos(v) * Math.sin(u), sy = Math.sin(v), sz = Math.cos(v) * Math.cos(u);
  let x = 0.74 * spow(sx, 0.62), y = spow(sy, 0.72), z = 0.9 * spow(sz, 0.62);
  if (sy < -0.2) { const k = sstep(-0.2, -1, sy); x *= 1 - 0.18 * k; }
  if (sz > 0) {
    if (Math.abs(sx) < 0.6 && sy > 0.02 && sy < 0.2) z += 0.06;   // la visière, en saillie
    z += 0.03 * g2(sx / 0.5, (sy + 0.45) / 0.12) * sz;           // la mâchoire, en plaque
  }
  x += Math.sign(sx) * 0.08 * Math.exp(-(((Math.abs(u) - Math.PI / 2) / 0.22) ** 4 + (v / 0.26) ** 4));
  return [x, y, z];
};

/** Cou : cylindre, de la base de la tête au haut des épaules. u = angle, v ∈ [0, 1]. */
const neck = (r: number): Shape => (u, v) => [r * Math.sin(u), -0.7 - v * 0.75, -0.06 + r * 0.9 * Math.cos(u)];

/** Épaules et poitrine : section elliptique qui s'élargit sous le cou, puis le buste se dissout vers le bas. */
const bust = (box: number): Shape => (u, v) => {
  const y = -1.3 - v * 1.6;
  const t = Math.min(1, Math.max(0, (-1.3 - y) / 0.5));
  const wv = y > -1.8 ? 0.27 + 0.73 * Math.sin((t * Math.PI) / 2) ** 0.7 : 1 - 0.06 * ((-1.8 - y) / 1.1);
  return [1.45 * wv * spow(Math.sin(u), box), y, 0.72 * wv * spow(Math.cos(u), box) - 0.05];
};

type Cloud = {
  x: Float32Array; y: Float32Array; z: Float32Array; nx: Float32Array; ny: Float32Array; nz: Float32Array;
  a: Float32Array; e: Float32Array; ph: Float32Array; who: Uint8Array; veil: Uint8Array; n: number;
};

/** Échantillonne une surface en points, avec la normale calculée par différences finies. */
function sample(out: number[][], shape: Shape, n: number, sphere: boolean, who: number, alpha: (p: V3, u: number, v: number) => number, emit: (p: V3, u: number, v: number) => number) {
  const h = 1e-3;
  for (let i = 0; i < n; i++) {
    const u = (Math.random() * 2 - 1) * Math.PI;
    const v = sphere ? Math.asin(Math.random() * 2 - 1) : Math.random();
    const p = shape(u, v), pu = shape(u + h, v), pv = shape(u, v + h);
    const a1 = [pu[0] - p[0], pu[1] - p[1], pu[2] - p[2]], a2 = [pv[0] - p[0], pv[1] - p[1], pv[2] - p[2]];
    let nx = a1[1] * a2[2] - a1[2] * a2[1], ny = a1[2] * a2[0] - a1[0] * a2[2], nz = a1[0] * a2[1] - a1[1] * a2[0];
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    // Normale vers l'extérieur (centre approximatif sur l'axe vertical).
    if (nx * p[0] + nz * p[2] + (sphere ? ny * p[1] : 0) < 0) { nx = -nx; ny = -ny; nz = -nz; }
    const a = alpha(p, u, v);
    if (a <= 0.01) continue;
    out.push([p[0], p[1], p[2], nx, ny, nz, a, emit(p, u, v), who, Math.random() < (who === 0 ? 0.18 : 0.05) ? 1 : 0]);
  }
}

export function Bustes() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const host = cv.parentElement!;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() || 'ui-monospace, monospace';

    // Les deux nuages de points, construits une fois.
    const pts: number[][] = [];
    const fadeDown = (p: V3) => sstep(-2.7, -1.75, p[1]) * (0.35 + 0.65 * sstep(-2.3, -1.6, p[1]));
    sample(pts, humanHead, 17000, true, 0, () => 1, () => 0);
    sample(pts, neck(0.36), 1500, false, 0, () => 1, () => 0);
    sample(pts, bust(1), 14000, false, 0, fadeDown, () => 0);
    sample(pts, robotHead, 16000, true, 1, (p) => (Math.abs(p[1] + 0.36) < 0.012 ? 0.15 : 1), (p) => (p[2] > 0.3 && Math.abs(p[0]) < 0.5 && p[1] > 0.02 && p[1] < 0.2 ? 1 : 0));
    sample(pts, neck(0.32), 1500, false, 1, (p) => (Math.sin(p[1] * 42) > -0.2 ? 1 : 0.1), () => 0);
    sample(pts, bust(0.72), 13000, false, 1, (p) => fadeDown(p) * (Math.abs(Math.abs(p[0]) - 0.85) < 0.02 ? 0.15 : 1), () => 0);
    // Le voile : un brouillard de grains autour de chaque tête.
    for (let k = 0; k < 2; k++) for (let i = 0; i < 1800; i++) {
      const r = 1.1 + Math.abs(Math.random() + Math.random() - 1) * 1.4, th = Math.random() * Math.PI * 2, ph = Math.asin(Math.random() * 2 - 1);
      pts.push([r * Math.cos(ph) * Math.sin(th), r * Math.sin(ph) * 1.3 - 0.4, r * Math.cos(ph) * Math.cos(th), 0, 0, 1, 0.16 * Math.exp(-(r - 1.1)), -1, k, 0]);
    }
    const n = pts.length;
    const C: Cloud = {
      x: new Float32Array(n), y: new Float32Array(n), z: new Float32Array(n), nx: new Float32Array(n), ny: new Float32Array(n), nz: new Float32Array(n),
      a: new Float32Array(n), e: new Float32Array(n), ph: new Float32Array(n), who: new Uint8Array(n), veil: new Uint8Array(n), n,
    };
    pts.forEach((p, i) => {
      C.x[i] = p[0]; C.y[i] = p[1]; C.z[i] = p[2]; C.nx[i] = p[3]; C.ny[i] = p[4]; C.nz[i] = p[5];
      C.a[i] = p[6]; C.e[i] = p[7]; C.who[i] = p[8]; C.veil[i] = p[9]; C.ph[i] = Math.random() * Math.PI * 2;
    });
    const heat = new Float32Array(n), charOf = new Int8Array(n).fill(-1);

    let w = 0, h = 0, dpr = 1, W = 0, Hh = 0;
    let img: ImageData | null = null, bg: Uint8ClampedArray | null = null;
    let cx = 0, cy = 0, s = 60, R = 100;
    let px = -1e4, py = -1e4, hover = 0, look = 0, raf = 0, visible = true;
    const t0 = performance.now();

    const layout = () => {
      const r = host.getBoundingClientRect();
      w = r.width; h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.round(w * dpr); Hh = Math.round(h * dpr);
      cv.width = W; cv.height = Hh;
      img = ctx.createImageData(W, Hh);
      bg = new Uint8ClampedArray(W * Hh * 4);
      for (let i = 0; i < bg.length; i += 4) { bg[i] = BG[0]; bg[i + 1] = BG[1]; bg[i + 2] = BG[2]; bg[i + 3] = 255; }
      // Quelques étoiles, figées dans le fond.
      for (let i = 0; i < w * h * 0.0005; i++) {
        const X = Math.floor(Math.random() * W), Y = Math.floor(Math.random() * Hh), a = 0.15 + 0.6 * Math.random() ** 3;
        const o = (Y * W + X) * 4; bg[o] += 230 * a; bg[o + 1] += 236 * a; bg[o + 2] += 246 * a;
      }
      const spot = host.querySelector('[data-scene]')?.getBoundingClientRect();
      const box = spot ? { l: spot.left - r.left, t: spot.top - r.top, w: spot.width, h: spot.height } : { l: w * 0.5, t: h * 0.1, w: w * 0.45, h: h * 0.8 };
      // Cadrage buste : les épaules sortent du cadre par le bas, comme un portrait.
      const top = box.t + box.h * 0.16;
      s = Math.min((box.w * (w >= 1024 ? 1.3 : 1.05)) / 5.9, (h * 0.97 - top) / 2.95);
      cx = box.l + box.w / 2 + (w >= 1024 ? box.w * 0.08 : 0);
      cy = top + s;
      R = Math.max(70, s * 1.6);
    };

    const draw = (time: number) => {
      if (!img || !bg) return;
      const d = img.data;
      d.set(bg);
      // Le cycle : de face, rotation lente jusqu'au dos à dos, pause, retour.
      const c = (time % LOOP) / LOOP * 16;
      const e = c < 3 ? 0 : c < 7.5 ? sstep(3, 7.5, c) : c < 11 ? 1 : c < 15.5 ? 1 - sstep(11, 15.5, c) : 0;
      const breath = Math.sin(time * (Math.PI * 2 / 5.5));
      const gap = 3.05 - 0.95 * e;
      const chars: [number, number, number, number, number][] = [];
      const R2 = R * R;
      for (let k = 0; k < 2; k++) {
        const side = k === 0 ? -1 : 1;
        // Rotation : la personne se tourne vers la gauche, le robot vers la droite ; ils suivent un peu le pointeur.
        const ang = side * e * (Math.PI / 2) * 1.02 + look * 0.16 + side * 0.04 * Math.sin(time * 0.4);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const tilt = 0.06 * breath * (k === 0 ? 1 : 0.6);
        const ct = Math.cos(tilt * 0.3), st = Math.sin(tilt * 0.3);
        const ox = cx + side * (gap / 2) * s;
        // La lumière vient d'en haut, de l'extérieur de chaque buste.
        const L = [side * 0.8, 0.45, 0.4];
        for (let i = 0; i < C.n; i++) {
          if (C.who[i] !== k) continue;
          let x = C.x[i], y = C.y[i], z = C.z[i];
          const em = C.e[i];
          // Respiration : la poitrine se soulève, la tête bouge à peine.
          if (y < -1.25) { x *= 1 + 0.012 * breath; y += 0.025 * breath; } else y += 0.012 * breath;
          let a = C.a[i];
          // La personne est voilée : une part de ses grains s'élève comme une fumée et se dissipe.
          if (C.veil[i]) {
            const f = (time * 0.07 + C.ph[i] / (Math.PI * 2)) % 1;
            y += f * 1.4; x += Math.sin(f * 6 + C.ph[i]) * 0.25 * f; z -= f * 0.3;
            a *= (1 - f) * 0.9;
          }
          // Rotation autour de l'axe vertical, puis légère inclinaison.
          const rx = x * ca + z * sa, rz = -x * sa + z * ca;
          const ry = y * ct - rz * st, rz2 = y * st + rz * ct;
          let vis = 1, lit = 1;
          if (em >= 0) {
            const nx = C.nx[i] * ca + C.nz[i] * sa, nz = -C.nx[i] * sa + C.nz[i] * ca, ny = C.ny[i];
            vis = sstep(-0.12, 0.22, nz);
            if (vis <= 0) continue;
            const dif = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
            const rim = (1 - Math.abs(nz)) ** 3;
            lit = 0.015 + 1.15 * dif ** 1.8 + 0.5 * rim * (0.25 + dif);
          }
          a *= vis * lit * (0.85 + 0.15 * Math.sin(time * 1.3 + C.ph[i]));
          if (em > 0) a = Math.max(a, vis * (0.8 + 0.2 * Math.sin(time * 2 + rx * 3)));
          const persp = 7 / (7 - rz2);
          let X = ox + rx * s * persp, Y = cy - ry * s * persp;
          // Souris : les grains s'écartent et chauffent.
          const dx = X - px, dy = Y - py, d2 = dx * dx + dy * dy;
          const m = d2 < R2 * 4 ? Math.exp(-d2 / R2) * hover : 0;
          heat[i] = Math.max(m, heat[i] * 0.965);
          const hk = heat[i];
          if (m > 0.01) { const f = (m * 16) / Math.max(Math.sqrt(d2), 1); X += dx * f; Y += dy * f; }
          a = Math.min(1, a + hk * 0.45);
          if (a < 0.025) continue;
          let tint = k === 1 ? 1 : 0;
          if (hk > 0.3) tint = 2;
          if (em > 0) tint = 3;
          if (charOf[i] < 0 && a > 0.45 && Math.random() < 0.0002) charOf[i] = Math.floor(Math.random() * CHARS.length);
          else if (charOf[i] >= 0 && Math.random() < 0.03) charOf[i] = -1;
          if ((charOf[i] >= 0 || (hk > 0.35 && C.ph[i] < 2.6)) && chars.length < 700) {
            chars.push([X, Y, charOf[i] >= 0 ? charOf[i] : Math.floor(time * 9 + C.ph[i] * 4) % CHARS.length, tint, a]);
            continue;
          }
          const col = TINTS[tint];
          const XX = Math.round(X * dpr), YY = Math.round(Y * dpr);
          if (XX < 0 || YY < 0 || XX >= W || YY >= Hh) continue;
          const o = (YY * W + XX) * 4;
          d[o] += col[0] * a; d[o + 1] += col[1] * a; d[o + 2] += col[2] * a;
          if (em > 0 && XX + 1 < W) { d[o + 4] += col[0] * a * 0.6; d[o + 5] += col[1] * a * 0.6; d[o + 6] += col[2] * a * 0.6; }
        }
      }
      ctx.putImageData(img, 0, 0);
      if (chars.length) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.font = `500 9px ${mono}`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (const [x, y, ci, t, a] of chars) {
          const col = TINTS[t];
          ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${Math.min(1, a + 0.15)})`;
          ctx.fillText(CHARS[ci], x, y);
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      }
    };

    const tick = (now: number) => {
      const on = px > -1e3;
      hover += ((on ? 1 : 0) - hover) * 0.08;
      look += ((on ? Math.max(-1, Math.min(1, (px - cx) / (w * 0.5))) : 0) - look) * 0.03;
      draw((now - t0) / 1000);
      if (visible) raf = requestAnimationFrame(tick);
    };

    let alive = true;
    const ro = new ResizeObserver(() => { layout(); if (reduce) draw(1); });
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
      if (reduce) { draw(1); return; }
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
