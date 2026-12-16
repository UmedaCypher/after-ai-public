'use client';

import { useEffect, useRef } from 'react';

/**
 * Fond « Caractères » : une scène faite de fines particules sur le noir bleuté.
 * Un relief parcouru de lignes, un ciel d'étoiles, et deux silhouettes qui se tendent la main :
 * une IA (bleu, translucide, qui scintille) et une personne (blanc, liseré lumineux), en marche.
 * Un courant de particules monte du bas, compose l'IA, traverse les mains jointes et s'élance
 * vers le haut à droite : c'est lui qui donne l'élan à la scène.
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

type Pose = { lean: number; stride: number; reach: number };

/** Un point du corps (u, v en unités de hauteur, pieds en 0, tête vers -1), penché autour des pieds. */
function bodyPoint(x: number, ground: number, H: number, dir: number, lean: number, u: number, v: number): [number, number] {
  const a = dir * lean, X = dir * u * H, Y = v * H;
  return [x + X * Math.cos(a) - Y * Math.sin(a), ground + X * Math.sin(a) + Y * Math.cos(a)];
}

/**
 * Une silhouette en marche, penchée vers l'autre, le bras tendu (dir = +1 : regarde à droite).
 * stride écarte les jambes, reach lève la main tendue.
 */
function figure(g: CanvasRenderingContext2D, x: number, ground: number, H: number, dir: number, pose: Pose) {
  const P = (u: number, v: number) => bodyPoint(x, ground, H, dir, pose.lean, u, v);
  const seg = (pts: [number, number][], w: number) => {
    g.lineWidth = w * H; g.beginPath(); g.moveTo(...P(...pts[0]));
    for (let i = 1; i < pts.length; i++) g.lineTo(...P(...pts[i]));
    g.stroke();
  };
  const blob = (u: number, v: number, rx: number, ry: number, rot = 0) => {
    const [a, b] = P(u, v); g.beginPath(); g.ellipse(a, b, rx * H, ry * H, (rot + pose.lean) * dir, 0, Math.PI * 2); g.fill();
  };
  const st = pose.stride, rh = pose.reach;
  g.lineCap = 'round'; g.lineJoin = 'round';
  // Tête, tournée vers l'autre, et nuque.
  blob(0.018, -0.918, 0.052, 0.064, 0.2);
  seg([[0.0, -0.87], [0.006, -0.825]], 0.042);
  // Torse : épaules, poitrine, taille, bassin.
  g.beginPath();
  const torso: [number, number][] = [[-0.098, -0.818], [-0.06, -0.832], [0.06, -0.832], [0.1, -0.812], [0.096, -0.72], [0.076, -0.6], [0.07, -0.52], [0.082, -0.47], [-0.08, -0.47], [-0.07, -0.53], [-0.082, -0.64], [-0.1, -0.74]];
  g.moveTo(...P(...torso[0])); torso.slice(1).forEach((q) => g.lineTo(...P(...q))); g.closePath(); g.fill();
  // Jambe arrière, tendue, talon levé ; jambe avant fléchie, pied à plat.
  seg([[-0.035, -0.48], [-0.035 - st * 0.55, -0.25]], 0.07);
  seg([[-0.035 - st * 0.55, -0.25], [-0.04 - st, -0.04]], 0.05);
  blob(-0.03 - st, -0.022, 0.05, 0.017, 0.35);
  seg([[0.04, -0.48], [0.06 + st * 0.7, -0.27]], 0.07);
  seg([[0.06 + st * 0.7, -0.27], [0.05 + st * 0.75, -0.035]], 0.05);
  blob(0.085 + st * 0.75, -0.016, 0.052, 0.018);
  // Bras arrière qui balance.
  seg([[-0.085, -0.79], [-0.14, -0.63]], 0.044);
  seg([[-0.14, -0.63], [-0.17, -0.49]], 0.036);
  blob(-0.175, -0.465, 0.02, 0.03, -0.3);
  // Bras tendu vers l'autre, main ouverte.
  seg([[0.075, -0.79], [0.17, -0.72 - rh * 0.5]], 0.044);
  seg([[0.17, -0.72 - rh * 0.5], [0.262, -0.69 - rh]], 0.034);
  blob(0.285, -0.69 - rh, 0.03, 0.017, -0.1);
}

/** Courbe de Bézier cubique : point et tangente. */
function bez(p: number[][], t: number) {
  const m = 1 - t;
  const x = m * m * m * p[0][0] + 3 * m * m * t * p[1][0] + 3 * m * t * t * p[2][0] + t * t * t * p[3][0];
  const y = m * m * m * p[0][1] + 3 * m * m * t * p[1][1] + 3 * m * t * t * p[2][1] + t * t * t * p[3][1];
  const dx = 3 * m * m * (p[1][0] - p[0][0]) + 6 * m * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]);
  const dy = 3 * m * m * (p[1][1] - p[0][1]) + 6 * m * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
  const l = Math.hypot(dx, dy) || 1;
  return { x, y, nx: -dy / l, ny: dx / l };
}

// mode 0 : fixe ; 1 : s'assemble en venant du courant (u, v = décalage de départ) ;
// 2 : suit le courant (u = position sur la courbe, v = écart à la courbe, k donne la courbe).
type Parts = {
  x: Float32Array; y: Float32Array; a: Float32Array; ph: Float32Array; k: Uint8Array; sz: Uint8Array;
  md: Uint8Array; u: Float32Array; v: Float32Array; n: number;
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
    let P: Parts = { x: new Float32Array(0), y: new Float32Array(0), a: new Float32Array(0), ph: new Float32Array(0), k: new Uint8Array(0), sz: new Uint8Array(0), md: new Uint8Array(0), u: new Float32Array(0), v: new Float32Array(0), n: 0 };
    let curves: number[][][] = [];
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

      const xs: number[] = [], ys: number[] = [], as: number[] = [], ks: number[] = [], szs: number[] = [], mds: number[] = [], us: number[] = [], vs: number[] = [];
      const add = (x: number, y: number, a: number, k: number, s = 1, md = 0, u = 0, v = 0) => { xs.push(x); ys.push(y); as.push(a); ks.push(k); szs.push(s); mds.push(md); us.push(u); vs.push(v); };
      const area = w * h;

      // Où se tient la scène : dans la colonne laissée libre (data-scene) si elle existe,
      // sinon dans l'espace entre les textes et la carte (grand écran seulement).
      const spot = host.querySelector('[data-scene]')?.getBoundingClientRect();
      const card = host.querySelector('.enter + .enter')?.getBoundingClientRect();
      let scene: { cx: number; ground: number; FH: number } | null = null;
      if (spot) {
        const FH = Math.min(spot.height * (wide ? 0.6 : 0.62), 330);
        scene = { cx: spot.left - r.left + spot.width * (wide ? 0.52 : 0.5), ground: spot.bottom - r.top - spot.height * (wide ? 0.1 : 0.08), FH };
      } else if (wide) {
        scene = { cx: card ? card.left - r.left - 118 : w * 0.48, ground: h - Math.max(16, h * 0.025), FH: Math.min(h * 0.26, 190) };
      }
      const big = !!spot;

      // Relief. En grand format : une crête sous les silhouettes, qui descend vers la gauche (sous
      // les textes) et monte doucement vers la droite, parcourue de lignes et de chemins.
      const ridge = big && scene
        ? (x: number) => scene.ground + 3 + (scene.cx - x) * (wide ? 0.09 : 0.05) + 10 * Math.sin(x * 0.008 + 1) + 6 * Math.sin(x * 0.021)
        : wide
          ? (x: number) => h * 0.975 - h * 0.36 * sstep(w * 0.25, w * 1.05, x) - 12 * Math.sin(x * 0.006 + 1)
          : (x: number) => h * 0.985 - h * 0.05 * sstep(0, w, x) - 8 * Math.sin(x * 0.01 + 1);

      // Étoiles.
      for (let i = 0; i < area * 0.0007; i++) {
        const x = Math.random() * w, y = Math.random() * h;
        if (y < ridge(x)) add(x, y, 0.15 + 0.7 * Math.random() ** 3, 0, Math.random() < 0.08 ? 2 : 1);
      }
      // Relief : on tire des points au hasard et on garde selon la densité (crête, lignes, matière).
      const tries = area * (big ? 0.16 : wide ? 0.09 : 0.06);
      for (let i = 0; i < tries; i++) {
        const x = Math.random() * w, y = Math.random() * h;
        const rd = ridge(x), d = y - rd;
        let v: number;
        if (d < 0) v = (big ? 0.45 : 0.35) * Math.exp(d / (big ? 10 : 14));
        else {
          v = 0.05 + 0.55 * Math.exp(-d / 16) + (big ? 0.16 : 0.1) * Math.exp(-d / 160);
          const L = big ? 8 : 5;
          for (let l = 1; l <= L; l++) {
            const ly = rd + l * l * (big ? 5 : 8) + 12 * Math.sin(x * (0.004 + l * 0.0011) + l * 1.7);
            v += 0.7 * Math.exp(-Math.abs(y - ly) / 1.6) * (0.5 + 0.5 * Math.sin(x * 0.01 * l + l));
          }
          if (big && scene) {
            // Des dunes en plans successifs : chaque crête s'allume puis s'éteint vers le bas.
            for (let l = 1; l <= 3; l++) {
              const cy = rd + l * 48 + 22 * Math.sin(x * (0.004 + l * 0.0013) + l * 2.3);
              const e = y - cy;
              if (e > 0) v += (0.42 - l * 0.06) * Math.exp(-e / 26);
            }
            v += 0.1 * Math.exp(-d / 300);
            // Des chemins qui partent des pieds et se croisent dans la plaine.
            for (let l = 0; l < 3; l++) {
              const ty = scene.ground + 6 + (x - scene.cx) * (l === 0 ? 0.32 : l === 1 ? -0.22 : 0.12) + 18 * Math.sin(x * 0.006 + l * 2);
              v += 0.55 * Math.exp(-Math.abs(y - ty) / 2.2) * sstep(0, 40, d);
            }
            // Le relief est éclairé depuis les mains jointes.
            v *= 0.45 + 0.55 * Math.exp(-Math.abs(x - scene.cx) / (w * 0.35));
          }
        }
        if (wide) v *= (big ? 0.25 : 0.35) + (big ? 0.75 : 0.65) * sstep(w * 0.1, w * 0.5, x);
        if (Math.random() < v) add(x, y, Math.min(1, 0.25 + v * 0.9), 0, v > 0.75 && Math.random() < 0.3 ? 2 : 1);
      }

      // Silhouettes : dessinées en pleine résolution, puis échantillonnées en particules,
      // en volume : plus denses et plus vives du côté de la lumière (les mains jointes).
      hand = { x: -1e4, y: -1e4 };
      curves = [];
      if (scene) {
        const { cx, FH, ground } = scene;
        // L'IA s'avance, la personne marche vers elle ; on place la personne pour que les mains se rejoignent.
        const aiPose: Pose = { lean: 0.09, stride: 0.1, reach: 0.04 };
        const huPose: Pose = { lean: 0.13, stride: 0.15, reach: 0.06 };
        const aiX = cx - FH * 0.3;
        const aiHand = bodyPoint(aiX, ground, FH, 1, aiPose.lean, 0.3, -0.69 - aiPose.reach);
        const huHand0 = bodyPoint(0, ground, FH, -1, huPose.lean, 0.3, -0.69 - huPose.reach);
        const huX = aiHand[0] - huHand0[0];
        hand = { x: aiHand[0], y: (aiHand[1] + huHand0[1]) / 2 };
        const x0 = Math.max(0, Math.floor(aiX - FH * 0.6)), y0 = Math.max(0, Math.floor(ground - FH * 1.05));
        const bw = Math.ceil(huX - aiX + FH * 1.2), bh = Math.ceil(FH * 1.1);
        const off = document.createElement('canvas'); off.width = bw; off.height = bh;
        const g = off.getContext('2d', { willReadFrequently: true })!;
        g.translate(-x0, -y0);
        g.fillStyle = g.strokeStyle = 'rgb(0,0,255)'; figure(g, aiX, ground, FH, 1, aiPose);
        g.fillStyle = g.strokeStyle = 'rgb(255,0,0)'; figure(g, huX, ground, FH, -1, huPose);
        const data = g.getImageData(0, 0, bw, bh).data;
        const at = (i: number, j: number) => (i < 0 || j < 0 || i >= bw || j >= bh ? 0 : Math.max(data[(j * bw + i) * 4], data[(j * bw + i) * 4 + 2]));

        // Le courant : il monte du bas à gauche, se resserre en traversant l'IA et les mains jointes,
        // puis s'élance vers le haut à droite, derrière la carte.
        curves = [
          [[-0.08 * w, h * 0.9], [w * 0.18, h * 1.02], [aiX - FH * 0.6, ground - FH * 0.1], [aiX, ground - FH * 0.55]],
          big
            ? [[hand.x, hand.y], [hand.x + w * 0.06, hand.y - h * 0.18], [Math.min(w * 0.97, hand.x + w * 0.2), h * 0.22], [w * 1.08, -h * 0.06]]
            : [[hand.x, hand.y], [hand.x + w * 0.16, hand.y - h * 0.05], [w * 0.78, h * 0.32], [w * 1.08, -h * 0.06]],
        ];
        const flowN = Math.round(area * 0.004);
        for (let c = 0; c < 2; c++) {
          for (let i = 0; i < flowN; i++) {
            const t = Math.random();
            const spread = c === 0 ? 4 + 60 * (1 - t) ** 1.5 : 3 + 70 * t ** 1.3;
            const off2 = (Math.random() + Math.random() + Math.random() - 1.5) * spread;
            add(0, 0, 0.3 + 0.6 * Math.random() ** 2, c === 0 ? 2 : 0, Math.random() < 0.05 ? 2 : 1, 2, t, off2 + c * 10000);
          }
        }

        for (let j = 0; j < bh; j++) {
          for (let i = 0; i < bw; i++) {
            const o = (j * bw + i) * 4, rr = data[o], bb = data[o + 2];
            if (rr < 40 && bb < 40) continue;
            const ai = bb > rr;
            const edge = at(i - 2, j) < 40 || at(i + 2, j) < 40 || at(i, j - 2) < 40 || at(i, j + 2) < 40;
            const x = x0 + i + Math.random() - 0.5, y = y0 + j + Math.random() - 0.5;
            const lit = Math.exp(-Math.abs(x - hand.x) / (FH * 0.42)) * (0.6 + 0.4 * Math.exp(-Math.abs(y - hand.y) / (FH * 0.6)));
            const rim = edge && lit > 0.25 ? 0.35 : edge ? 0.12 : 0;
            const p = ai ? 0.16 + 0.4 * lit + rim : 0.26 + 0.5 * lit + rim;
            if (Math.random() > p) continue;
            const a = Math.min(1, ai ? 0.3 + 0.55 * lit + rim : 0.4 + 0.6 * lit + rim);
            // L'arrière de l'IA est fait du courant : ses grains arrivent du bas à gauche et s'assemblent.
            const back = ai ? sstep(aiX + FH * 0.05, aiX - FH * 0.15, x) : 0;
            if (ai && Math.random() < 0.15 + back * 0.6) {
              const d = 40 + Math.random() * 160;
              add(x, y, a, 2, 1, 1, -d * 0.85 + (Math.random() - 0.5) * 30, d * 0.5 + (Math.random() - 0.5) * 30);
            } else if (!ai && Math.random() < 0.05) {
              // La personne laisse s'envoler un peu de poussière vers l'avant et le haut.
              const d = 30 + Math.random() * 120;
              add(x, y, a * 0.8, 1, 1, 1, d * 0.7, -d * 0.6);
            } else add(x, y, a, ai ? 2 : 1, 1);
          }
        }
        // La lumière des mains jointes : un halo granuleux et quelques rayons.
        const rays = Array.from({ length: 7 }, (_, i) => -Math.PI / 2 + (i - 3) * 0.55 + (Math.random() - 0.5) * 0.3);
        for (let i = 0; i < (big ? 2600 : 900); i++) {
          const ray = Math.random() < 0.35;
          const ang = ray ? rays[i % rays.length] + (Math.random() - 0.5) * 0.04 : Math.random() * Math.PI * 2;
          const rr = ray ? -Math.log(Math.random()) * FH * 0.22 : Math.abs(Math.random() + Math.random() - 1) * FH * 0.16;
          const x = hand.x + Math.cos(ang) * rr, y = hand.y + Math.sin(ang) * rr;
          add(x, y, Math.min(1, 0.95 * Math.exp(-rr / (FH * (ray ? 0.25 : 0.12))) + 0.1), 1, rr < FH * 0.03 ? 2 : 1);
        }
      }

      const n = xs.length;
      P = { x: Float32Array.from(xs), y: Float32Array.from(ys), a: Float32Array.from(as), k: Uint8Array.from(ks), sz: Uint8Array.from(szs), md: Uint8Array.from(mds), u: Float32Array.from(us), v: Float32Array.from(vs), ph: new Float32Array(n), n };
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
        const k = P.k[i], md = P.md[i];
        let a = P.a[i] * (0.8 + 0.2 * Math.sin(time * 1.5 + P.ph[i]));
        if (md === 2) {
          // Le long du courant : avance, ondule, s'efface aux deux bouts.
          const c = P.v[i] > 5000 ? 1 : 0, off = P.v[i] - c * 10000;
          const t = (P.u[i] + time * (c === 0 ? 0.035 : 0.03) + P.ph[i] * 0.002) % 1;
          const q = bez(curves[c], t);
          const wave = Math.sin(t * 14 - time * 1.6 + P.ph[i] * 0.3) * (6 + 14 * (c === 0 ? 1 - t : t));
          x = q.x + q.nx * (off + wave); y = q.y + q.ny * (off + wave);
          a *= sstep(0, 0.12, t) * sstep(1, 0.8, t);
        } else if (md === 1) {
          // Grains qui s'assemblent (IA) ou s'envolent (personne), en boucle.
          const f = (time * 0.22 + P.ph[i] / (Math.PI * 2)) % 1;
          const e = k === 2 ? 1 - (1 - f) ** 3 : f * f;
          const kx = k === 2 ? 1 - e : e;
          x += P.u[i] * kx + Math.sin(time + P.ph[i]) * 4 * kx; y += P.v[i] * kx;
          a *= k === 2 ? 0.25 + 0.75 * e : 1 - e;
        }
        if (k === 2) a *= 0.7 + 0.3 * Math.sin(time * 3 + y * 0.09);   // l'IA scintille
        if (k === 0) a *= 1 + 0.6 * Math.exp(-(((x - sweep) / 150) ** 2));
        // Souris : écart, chaleur qui retombe doucement.
        const dx = x - px, dy = y - py, d2 = dx * dx + dy * dy;
        const m = d2 < R2 * 4 ? Math.exp(-d2 / R2) * hover : 0;
        heat[i] = Math.max(m, heat[i] * 0.965);
        const hk = heat[i];
        if (m > 0.01) { const f = (m * 16) / Math.max(Math.sqrt(d2), 1); x += dx * f; y += dy * f; }
        const touch = md === 2 ? 0 : Math.exp(-Math.hypot(x - hand.x, y - hand.y) / 18) * pulse;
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
