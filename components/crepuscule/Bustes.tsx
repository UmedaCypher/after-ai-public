'use client';

import { useEffect, useRef } from 'react';

/**
 * Fond « Portraits » : deux bustes en particules fines, côte à côte, tirés d'un vrai scan 3D
 * de tête et d'épaules (Lee Perry-Smith, Infinite Realities, CC BY 3.0 ; public/modeles/buste.bin).
 * À gauche la personne : grain blanc, voilée, une part d'elle s'élève en fumée.
 * La personne a des cheveux, en courtes mèches de grains.
 * À droite son double mécanique : un mecha blindé construit en plaques (casque, crête en V, masque
 * à menton pointu, yeux en fentes, modules latéraux, vérins au cou, épaulières, noyau lumineux).
 * Ils nous font face, tournent lentement jusqu'au dos à dos, puis reviennent : boucle de seize
 * secondes qui respire. Par moments des grains deviennent des caractères ; au survol ils s'écartent.
 *
 * Rendu : points écrits dans un tampon de pixels, caractères posés par-dessus.
 * Mouvement réduit : image fixe de face. Hors écran ou onglet caché : pause.
 */

const CHARS = '01<>/\\{}[]#$%&?*+=:;xai';
const BG = [11, 14, 20];
// Personne, robot, survol, lumière du robot.
const TINTS = [[232, 237, 246], [143, 176, 255], [47, 107, 255], [205, 222, 255]];
const LOOP = 16;

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const sstep = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const frac = (v: number) => v - Math.floor(v);

type Cloud = {
  x: Float32Array; y: Float32Array; z: Float32Array; nx: Float32Array; ny: Float32Array; nz: Float32Array;
  a: Float32Array; e: Float32Array; ph: Float32Array; who: Uint8Array; veil: Uint8Array; n: number;
};

type V3 = [number, number, number];
const spow = (v: number, p: number) => Math.sign(v) * Math.abs(v) ** p;

/**
 * Échantillonne une surface paramétrée (u, v ∈ [0, 1]) en points, normale par différences finies,
 * orientée à l'opposé de `inside`. `keep` filtre, `emit` donne la lumière propre du point.
 */
function surf(out: number[][], f: (u: number, v: number) => V3, n: number, inside: V3, emit: (p: V3) => number = () => 0, keep: (p: V3) => boolean = () => true) {
  const h = 1e-3;
  for (let i = 0; i < n; i++) {
    const u = Math.random(), v = Math.random();
    const p = f(u, v); if (!keep(p)) continue;
    const pu = f(Math.min(1, u + h), v), pv = f(u, Math.min(1, v + h));
    const a = [pu[0] - p[0], pu[1] - p[1], pu[2] - p[2]], b = [pv[0] - p[0], pv[1] - p[1], pv[2] - p[2]];
    let nx = a[1] * b[2] - a[2] * b[1], ny = a[2] * b[0] - a[0] * b[2], nz = a[0] * b[1] - a[1] * b[0];
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    if (nx * (p[0] - inside[0]) + ny * (p[1] - inside[1]) + nz * (p[2] - inside[2]) < 0) { nx = -nx; ny = -ny; nz = -nz; }
    out.push([p[0], p[1], p[2], nx, ny, nz, emit(p)]);
  }
}
const ellip = (c: V3, r: V3, ex: number, ey = ex) => (u: number, v: number): V3 => {
  const th = (u * 2 - 1) * Math.PI, ph = Math.asin(v * 2 - 1);
  return [c[0] + r[0] * spow(Math.cos(ph), ey) * spow(Math.sin(th), ex), c[1] + r[1] * spow(Math.sin(ph), ey), c[2] + r[2] * spow(Math.cos(ph), ey) * spow(Math.cos(th), ex)];
};
const tri = (A: V3, B: V3, Cc: V3) => (u: number, v: number): V3 => {
  if (u + v > 1) { u = 1 - u; v = 1 - v; }
  return [A[0] + (B[0] - A[0]) * u + (Cc[0] - A[0]) * v, A[1] + (B[1] - A[1]) * u + (Cc[1] - A[1]) * v, A[2] + (B[2] - A[2]) * u + (Cc[2] - A[2]) * v];
};
const cylX = (c: V3, r: number, len: number) => (u: number, v: number): V3 => [c[0] + (v - 0.5) * len, c[1] + r * Math.sin(u * Math.PI * 2), c[2] + r * Math.cos(u * Math.PI * 2)];
const cylY = (c: V3, r: number, y0: number, y1: number) => (u: number, v: number): V3 => [c[0] + r * Math.sin(u * Math.PI * 2), y0 + (y1 - y0) * v, c[2] + r * Math.cos(u * Math.PI * 2)];

/** La tête et les épaules du robot : un mecha blindé, construit en plaques (coordonnées du scan). */
function mecha(chestZ: number): number[][] {
  const o: number[][] = [];
  const head: V3 = [0, 0.45, 0];
  // Casque : coque anguleuse, ouverte devant le visage.
  surf(o, ellip([0, 0.5, -0.03], [0.36, 0.45, 0.5], 0.45, 0.6), 9000, head, () => 0, (p) => !(p[2] > 0.18 && p[1] < 0.52 && Math.abs(p[0]) < 0.28) && p[1] > 0.12);
  // Arête centrale du casque, en relief.
  surf(o, (u, v) => { const th = (v - 0.5) * 2.6; return [(u - 0.5) * 0.05, 0.5 + 0.47 * Math.cos(th), -0.03 + 0.52 * Math.sin(th)]; }, 1400, head);
  // Masque : surface bombée qui se resserre en menton pointu.
  const halfW = (y: number) => (y > 0.3 ? 0.29 : 0.12 + 0.17 * ((y + 0.06) / 0.36) ** 0.8);
  surf(o, (u, v) => {
    const y = -0.06 + v * 0.58, x = (u * 2 - 1) * halfW(y);
    const ridge = Math.abs(x) < 0.035 && y > 0.12 && y < 0.44 ? 0.025 * (1 - Math.abs(x) / 0.035) : 0;
    const cheek = 0.05 * Math.exp(-(((Math.abs(x) - 0.17) / 0.06) ** 2) - ((y - 0.26) / 0.06) ** 2);
    return [x, y, 0.5 - 1.4 * x * x + ridge + cheek - (y < 0.05 ? (0.05 - y) * 0.6 : 0)];
  }, 12000, head,
    (p) => {
      // Les yeux : deux fentes inclinées, très lumineuses.
      const ax = Math.abs(p[0]);
      if (ax > 0.06 && ax < 0.22 && Math.abs(p[1] - (0.37 + (ax - 0.06) * 0.28)) < 0.018) return 1;
      return 0;
    },
    (p) => {
      // Grilles de la bouche : trois fentes horizontales.
      const ax = Math.abs(p[0]);
      return !(ax < 0.09 && [0.07, 0.11, 0.15].some((y) => Math.abs(p[1] - y) < 0.008));
    });
  // Crête en V sur le front, et un joyau au centre.
  for (const sx of [-1, 1]) {
    surf(o, tri([0, 0.55, 0.48], [sx * 0.42, 0.95, 0.32], [sx * 0.17, 0.6, 0.43]), 2600, [0, 0.6, 0.2]);
    surf(o, tri([0, 0.55, 0.48], [sx * 0.42, 0.95, 0.32], [sx * 0.08, 0.5, 0.45]), 1200, [0, 0.5, 0.2]);
  }
  surf(o, ellip([0, 0.56, 0.49], [0.04, 0.035, 0.02], 1), 500, [0, 0.56, 0.45], () => 1);
  // Modules latéraux à la place des oreilles, cerclés de lumière, et ailerons vers l'arrière.
  for (const sx of [-1, 1]) {
    surf(o, cylX([sx * 0.38, 0.37, 0.0], 0.11, 0.1), 1600, [sx * 0.3, 0.37, 0], () => 0);
    surf(o, (u, v) => { const r = 0.11 * Math.sqrt(u); const a = v * Math.PI * 2; return [sx * 0.43, 0.37 + r * Math.sin(a), r * Math.cos(a)]; }, 900, [sx * 0.3, 0.37, 0], (p) => (Math.abs(Math.hypot(p[1] - 0.37, p[2]) - 0.075) < 0.012 ? 0.9 : 0));
    surf(o, tri([sx * 0.42, 0.42, -0.02], [sx * 0.45, 0.66, -0.46], [sx * 0.43, 0.48, -0.2]), 600, [0, 0.5, 0]);
    // Plaques de joue.
    surf(o, (u, v) => [sx * (0.3 - v * 0.04), 0.06 + u * 0.26, -0.1 + v * 0.42], 1200, [0, 0.2, 0]);
  }
  // Cou : vérins et anneaux.
  surf(o, cylY([0, 0, -0.04], 0.1, -0.42, 0.0), 1800, [0, -0.2, -0.02], () => 0, (p) => Math.sin(p[1] * 70) > -0.4);
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.6;
    surf(o, cylY([Math.sin(a) * 0.14, 0, Math.cos(a) * 0.11 - 0.04], 0.022, -0.4, 0.04), 400, [0, -0.2, 0]);
  }
  // Épaulières massives, et le noyau lumineux du torse.
  for (const sx of [-1, 1]) {
    surf(o, ellip([sx * 0.62, -0.42, -0.02], [0.28, 0.19, 0.34], 0.35, 0.5), 7000, [sx * 0.62, -0.5, 0], () => 0, (p) => p[1] > -0.62 && Math.abs(Math.abs(p[2]) - 0.15) > 0.012);
  }
  surf(o, (u, v) => { const r = 0.08 * Math.sqrt(u), a = v * Math.PI * 2; return [r * Math.sin(a), -0.6 + r * Math.cos(a), chestZ + 0.02]; }, 800, [0, -0.6, 0], (p) => (Math.hypot(p[0], p[1] + 0.6) < 0.035 ? 1 : Math.abs(Math.hypot(p[0], p[1] + 0.6) - 0.065) < 0.01 ? 0.8 : 0.15));
  return o;
}

/** Lit le scan (positions en Int16 normalisées, normales en Int8) et fabrique les deux nuages. */
function build(buf: ArrayBuffer): Cloud {
  const dv = new DataView(buf);
  const m = dv.getUint32(0, true);
  const pos = new Int16Array(buf, 4, m * 3);
  const nor = new Int8Array(buf, 4 + m * 6, m * 3);
  let chestZ = 0.3;
  for (let i = 0; i < m; i++) {
    const x = pos[i * 3] / 32767, y = pos[i * 3 + 1] / 32767, z = pos[i * 3 + 2] / 32767;
    if (Math.abs(x) < 0.05 && Math.abs(y + 0.6) < 0.03 && z > chestZ) chestZ = z;
  }
  const robot = mecha(chestZ);
  const total = m * 4 + robot.length + 3600;
  const C: Cloud = {
    x: new Float32Array(total), y: new Float32Array(total), z: new Float32Array(total),
    nx: new Float32Array(total), ny: new Float32Array(total), nz: new Float32Array(total),
    a: new Float32Array(total), e: new Float32Array(total), ph: new Float32Array(total),
    who: new Uint8Array(total), veil: new Uint8Array(total), n: 0,
  };
  const push = (x: number, y: number, z: number, nx: number, ny: number, nz: number, a: number, e: number, who: number, veil: number) => {
    if (C.n >= total) return;
    const i = C.n++;
    C.x[i] = x; C.y[i] = y; C.z[i] = z; C.nx[i] = nx; C.ny[i] = ny; C.nz[i] = nz;
    C.a[i] = a; C.e[i] = e; C.who[i] = who; C.veil[i] = veil; C.ph[i] = Math.random() * Math.PI * 2;
  };
  for (let i = 0; i < m; i++) {
    const x = pos[i * 3] / 32767, y = pos[i * 3 + 1] / 32767, z = pos[i * 3 + 2] / 32767;
    const nx = nor[i * 3] / 127, ny = nor[i * 3 + 1] / 127, nz = nor[i * 3 + 2] / 127;
    const fade = sstep(-0.92, -0.35, y);
    if (fade <= 0.01) continue;
    // Le cuir chevelu : on le laisse aux cheveux.
    const scalp = y > 0.66 || (y > 0.36 && z < 0.12 && Math.abs(x) < 0.36) || (y > 0.56 && z < 0.4);
    if (!scalp || Math.random() < 0.25) push(x, y, z, nx, ny, nz, fade, 0, 0, Math.random() < 0.16 ? 1 : 0);
    // Les cheveux : de courtes mèches qui partent du crâne, coiffées vers l'arrière et le bas.
    if (scalp && !(Math.abs(x) > 0.3 && y < 0.5 && z > -0.05)) {
      const hl = 0.03 + Math.random() * 0.045;
      let dx = -nx * ny * 0.4, dy = -0.45 - ny * 0.2, dz = -0.6 - nz * 0.3;
      const dl = Math.hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
      const curl = Math.random() * Math.PI * 2;
      for (let k = 0; k < 3; k++) {
        const t = (k + Math.random()) / 3;
        const lift = hl * (0.6 + t * 0.8);
        push(x + nx * lift + dx * t * 0.03 + Math.sin(curl + t * 4) * 0.004, y + ny * lift + dy * t * 0.03, z + nz * lift + dz * t * 0.03, nx, ny, nz, 0.75, 0, 0, Math.random() < 0.08 ? 1 : 0);
      }
    }
    // Le torse du robot : le buste scanné, passé en plaques (la tête est remplacée par le mecha).
    if (y < -0.28 && !(Math.abs(x) > 0.42)) {
      const q = 26;
      const seam = Math.abs(((x * 4 + 0.5) % 1 + 1) % 1 - 0.5) < 0.025 || Math.abs(y + 0.5) < 0.008 || Math.abs(x) < 0.008;
      if (seam && Math.random() < 0.9) continue;
      let fx = Math.round(nx * 2.2), fy = Math.round(ny * 2.2), fz = Math.round(nz * 2.2);
      const fl = Math.hypot(fx, fy, fz) || 1; fx /= fl; fy /= fl; fz /= fl;
      push(x, y, z, fx, fy, fz, fade * (0.75 + 0.25 * (((Math.floor(x * q * 0.3) + Math.floor(y * q * 0.3)) & 1))), 0, 1, 0);
    }
  }
  for (const p of robot) push(p[0], p[1], p[2], p[3], p[4], p[5], sstep(-0.92, -0.35, p[1]), p[6], 1, Math.random() < 0.02 ? 1 : 0);
  // Le voile : un brouillard de grains autour de chaque tête.
  for (let k = 0; k < 2; k++) for (let i = 0; i < 1800; i++) {
    const r = 0.5 + Math.abs(Math.random() + Math.random() - 1) * 0.7, th = Math.random() * Math.PI * 2, ph = Math.asin(Math.random() * 2 - 1);
    push(r * Math.cos(ph) * Math.sin(th), 0.38 + r * Math.sin(ph) * 1.2, r * Math.cos(ph) * Math.cos(th), 0, 0, 1, 0.14 * Math.exp(-(r - 0.5) * 2.5), -1, k, 0);
  }
  return C;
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

    let C: Cloud | null = null;
    let heat = new Float32Array(0), charOf = new Int8Array(0);
    let w = 0, h = 0, dpr = 1, W = 0, Hh = 0;
    let img: ImageData | null = null, bg: Uint8ClampedArray | null = null;
    let cx = 0, cy = 0, s = 200, R = 100;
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
      for (let i = 0; i < w * h * 0.0005; i++) {
        const X = Math.floor(Math.random() * W), Y = Math.floor(Math.random() * Hh), a = 0.15 + 0.6 * Math.random() ** 3;
        const o = (Y * W + X) * 4; bg[o] += 230 * a; bg[o + 1] += 236 * a; bg[o + 2] += 246 * a;
      }
      const spot = host.querySelector('[data-scene]')?.getBoundingClientRect();
      const box = spot ? { l: spot.left - r.left, t: spot.top - r.top, w: spot.width, h: spot.height } : { l: w * 0.5, t: h * 0.1, w: w * 0.45, h: h * 0.8 };
      const wide = w >= 1024;
      // Cadrage buste : têtes dans le haut de la colonne, épaules qui sortent par le bas du héros.
      const top = box.t + box.h * (wide ? 0.04 : 0.02);
      s = Math.min((box.w * (wide ? 1.55 : 1.15)) / 3.4, (h - top) / 1.66);
      cx = box.l + box.w / 2 + (wide ? box.w * 0.1 : 0);
      cy = box.t + box.h * (wide ? 0.5 : 0.42) + 0.4 * s;
      R = Math.max(70, s * 0.35);
    };

    const draw = (time: number) => {
      if (!img || !bg) return;
      const d = img.data;
      d.set(bg);
      if (!C) { ctx.putImageData(img, 0, 0); return; }
      const c = ((time % LOOP) / LOOP) * 16;
      const e = c < 3 ? 0 : c < 7.5 ? sstep(3, 7.5, c) : c < 11 ? 1 : c < 15.5 ? 1 - sstep(11, 15.5, c) : 0;
      const breath = Math.sin(time * ((Math.PI * 2) / 5.5));
      const gap = 1.5 - 0.3 * e;
      const chars: [number, number, number, number, number][] = [];
      const R2 = R * R;
      for (let k = 0; k < 2; k++) {
        const side = k === 0 ? -1 : 1;
        const ang = side * e * (Math.PI / 2) * 1.02 + look * 0.18 + side * 0.035 * Math.sin(time * 0.4);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const tl = 0.025 * breath, ct = Math.cos(tl), st = Math.sin(tl);
        const ox = cx + side * (gap / 2) * s;
        // Lumière forte, venue d'en haut et de l'extérieur de chaque buste.
        const L = [side * 0.78, 0.5, 0.38];
        for (let i = 0; i < C.n; i++) {
          if (C.who[i] !== k) continue;
          let x = C.x[i], y = C.y[i], z = C.z[i];
          const em = C.e[i];
          if (y < -0.15) { x *= 1 + 0.01 * breath; y += 0.008 * breath; } else y += 0.004 * breath;
          let a = C.a[i];
          if (C.veil[i]) {
            const f = (time * 0.07 + C.ph[i] / (Math.PI * 2)) % 1;
            y += f * 0.55; x += Math.sin(f * 6 + C.ph[i]) * 0.1 * f; z -= f * 0.12;
            a *= (1 - f) * 0.9;
          }
          const rx = x * ca + z * sa, rz = -x * sa + z * ca;
          const ry = y * ct - rz * st, rz2 = y * st + rz * ct;
          let vis = 1, lit = 1;
          if (em >= 0) {
            const nx = C.nx[i] * ca + C.nz[i] * sa, nz = -C.nx[i] * sa + C.nz[i] * ca, ny = C.ny[i];
            vis = sstep(-0.1, 0.2, nz);
            if (vis <= 0) continue;
            const dif = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
            const rim = (1 - Math.abs(nz)) ** 3;
            lit = 0.02 + 1.1 * dif ** 1.7 + 0.45 * rim * (0.25 + dif);
          }
          a *= vis * lit * (0.86 + 0.14 * Math.sin(time * 1.3 + C.ph[i]));
          if (em > 0) a = Math.max(a, vis * em * (0.8 + 0.2 * Math.sin(time * 2 + rx * 8)));
          const persp = 4 / (4 - rz2);
          let X = ox + rx * s * persp, Y = cy - ry * s * persp;
          const dx = X - px, dy = Y - py, d2 = dx * dx + dy * dy;
          const mm = d2 < R2 * 4 ? Math.exp(-d2 / R2) * hover : 0;
          heat[i] = Math.max(mm, heat[i] * 0.965);
          const hk = heat[i];
          if (mm > 0.01) { const f = (mm * 16) / Math.max(Math.sqrt(d2), 1); X += dx * f; Y += dy * f; }
          a = Math.min(1, a + hk * 0.45);
          if (a < 0.025) continue;
          let tint = k;
          if (hk > 0.3) tint = 2;
          if (em > 0) tint = 3;
          if (charOf[i] < 0 && a > 0.5 && Math.random() < 0.00015) charOf[i] = Math.floor(Math.random() * CHARS.length);
          else if (charOf[i] >= 0 && Math.random() < 0.03) charOf[i] = -1;
          if ((charOf[i] >= 0 || (hk > 0.35 && C.ph[i] < 2.2)) && chars.length < 700) {
            chars.push([X, Y, charOf[i] >= 0 ? charOf[i] : Math.floor(time * 9 + C.ph[i] * 4) % CHARS.length, tint, a]);
            continue;
          }
          const col = TINTS[tint];
          const XX = Math.round(X * dpr), YY = Math.round(Y * dpr);
          if (XX < 0 || YY < 0 || XX >= W - 1 || YY >= Hh) continue;
          const o = (YY * W + XX) * 4;
          d[o] += col[0] * a; d[o + 1] += col[1] * a; d[o + 2] += col[2] * a;
          if (em > 0) { d[o + 4] += col[0] * a * 0.5; d[o + 5] += col[1] * a * 0.5; d[o + 6] += col[2] * a * 0.5; }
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
    const onMove = (ev: PointerEvent) => { const r = host.getBoundingClientRect(); px = ev.clientX - r.left; py = ev.clientY - r.top; };
    const onLeave = () => { px = py = -1e4; };
    const io = new IntersectionObserver(([en]) => {
      const was = visible; visible = en.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) raf = requestAnimationFrame(tick);
    });
    const onVis = () => { const was = visible; visible = !document.hidden; if (visible && !was && !reduce) raf = requestAnimationFrame(tick); };

    Promise.all([
      fetch('/modeles/buste.bin').then((res) => res.arrayBuffer()),
      document.fonts ? document.fonts.ready : Promise.resolve(),
    ]).then(([buf]) => {
      if (!alive) return;
      C = build(buf);
      heat = new Float32Array(C.n); charOf = new Int8Array(C.n).fill(-1);
      layout();
      ro.observe(host);
      if (reduce) { draw(1); return; }
      io.observe(host);
      document.addEventListener('visibilitychange', onVis);
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
      raf = requestAnimationFrame(tick);
    }).catch(() => { /* sans le scan, le fond reste uni */ });
    return () => {
      alive = false;
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      <p className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] text-white/30">Scan : Lee Perry-Smith, Infinite Realities, CC BY 3.0</p>
    </>
  );
}
