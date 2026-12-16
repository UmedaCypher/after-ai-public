'use client';

import { useEffect, useRef } from 'react';

/**
 * Fond « Portraits » : deux bustes en particules fines, côte à côte, tirés d'un vrai scan 3D
 * de tête et d'épaules (Lee Perry-Smith, Infinite Realities, CC BY 3.0 ; public/modeles/buste.bin).
 * À gauche la personne : grain blanc, voilée, une part d'elle s'élève en fumée.
 * À droite son double mécanique : le même scan, passé en voxels et en plaques, avec des coutures,
 * une visière lumineuse, des disques à la place des oreilles et des circuits à l'arrière du crâne.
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

/** Lit le scan (positions en Int16 normalisées, normales en Int8) et fabrique les deux nuages. */
function build(buf: ArrayBuffer): Cloud {
  const dv = new DataView(buf);
  const m = dv.getUint32(0, true);
  const pos = new Int16Array(buf, 4, m * 3);
  const nor = new Int8Array(buf, 4 + m * 6, m * 3);
  const total = m * 2 + 3600;
  const C: Cloud = {
    x: new Float32Array(total), y: new Float32Array(total), z: new Float32Array(total),
    nx: new Float32Array(total), ny: new Float32Array(total), nz: new Float32Array(total),
    a: new Float32Array(total), e: new Float32Array(total), ph: new Float32Array(total),
    who: new Uint8Array(total), veil: new Uint8Array(total), n: 0,
  };
  const push = (x: number, y: number, z: number, nx: number, ny: number, nz: number, a: number, e: number, who: number, veil: number) => {
    const i = C.n++;
    C.x[i] = x; C.y[i] = y; C.z[i] = z; C.nx[i] = nx; C.ny[i] = ny; C.nz[i] = nz;
    C.a[i] = a; C.e[i] = e; C.who[i] = who; C.veil[i] = veil; C.ph[i] = Math.random() * Math.PI * 2;
  };
  for (let i = 0; i < m; i++) {
    const x = pos[i * 3] / 32767, y = pos[i * 3 + 1] / 32767, z = pos[i * 3 + 2] / 32767;
    const nx = nor[i * 3] / 127, ny = nor[i * 3 + 1] / 127, nz = nor[i * 3 + 2] / 127;
    // Le buste se dissout vers le bas.
    const fade = sstep(-0.92, -0.35, y);
    if (fade <= 0.01) continue;
    // La personne.
    push(x, y, z, nx, ny, nz, fade, 0, 0, Math.random() < 0.16 ? 1 : 0);

    // Son double mécanique.
    const head = y > 0.02;
    // Coutures : les grains disparaissent le long de quelques lignes (milieu du crâne, front, mâchoire, épaules).
    const seam =
      (head && Math.abs(x) < 0.012 && (z < 0.3 || y > 0.62)) ||
      (head && Math.abs(y - 0.62) < 0.01) ||
      (head && z > 0.2 && Math.abs(y - 0.2) < 0.009 && Math.abs(x) > 0.08) ||
      (!head && Math.abs(frac(x * 4 + 0.5) - 0.5) < 0.025 && y < -0.2) ||
      (!head && Math.abs(y + 0.24) < 0.01);
    if (seam && Math.random() < 0.9) continue;
    // Plaques : positions en paliers, normales arrondies à quelques directions (rendu facetté).
    const q = head ? 46 : 30;
    let rx = Math.round(x * q) / q + (Math.random() - 0.5) * 0.006;
    const ry = Math.round(y * q) / q + (Math.random() - 0.5) * 0.006;
    const rz = Math.round(z * q) / q + (Math.random() - 0.5) * 0.006;
    let fx = Math.round(nx * 2.2), fy = Math.round(ny * 2.2), fz = Math.round(nz * 2.2);
    const fl = Math.hypot(fx, fy, fz) || 1; fx /= fl; fy /= fl; fz /= fl;
    let e = 0;
    // Visière : une fente lumineuse à hauteur des yeux.
    if (z > 0.36 && Math.abs(y - 0.41) < 0.042 && Math.abs(x) < 0.3) e = 1;
    // Oreilles remplacées par des disques, cerclés de lumière.
    const er = Math.hypot(y - 0.33, (z - 0.02) * 1.1);
    if (Math.abs(x) > 0.3 && er < 0.11 && y > 0.18) {
      rx = Math.sign(x) * 0.385;
      fx = Math.sign(x); fy = 0; fz = 0;
      if (Math.abs(er - 0.085) < 0.012) e = 0.8;
    }
    // Circuits à l'arrière du crâne.
    if (head && z < -0.05 && y > 0.25 && (Math.abs(frac(y * 13) - 0.5) < 0.05 || Math.abs(frac(x * 11) - 0.5) < 0.04) && hash(Math.round(x * 11), Math.round(y * 13)) > 0.45) e = Math.max(e, 0.45);
    push(rx, ry, rz, fx, fy, fz, fade, e, 1, Math.random() < 0.03 ? 1 : 0);
  }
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
