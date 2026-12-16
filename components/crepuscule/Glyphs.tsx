'use client';

import { useEffect, useRef } from 'react';

/**
 * Fond « Caractères » : une scène faite de particules, des points de tailles variées dont
 * certains deviennent des caractères à chasse fixe.
 * Un relief de dunes parcouru de lignes, un ciel piqué d'étoiles, et deux silhouettes qui se
 * tendent la main : une personne (blanc) et une IA (bleu, translucide, qui scintille).
 * Chaque caractère vit : il change de signe, d'intensité, une lumière balaie le relief.
 * Au passage de la souris, les caractères s'écartent, s'éclairent en bleu et se brouillent.
 * Canvas 2D : densités calculées une fois par mise en page, signes prérendus dans un atlas.
 * Mouvement réduit : image fixe. Hors écran ou onglet caché : pause.
 */

// Les 5 premières colonnes de l'atlas sont des points (du plus fin au plus gros), puis les caractères.
const DOTS = [0.45, 0.7, 0.95, 1.25, 1.6];
const CHARS = '01<>/\\{}[]#$%&?*+=:;xai';
const GLYPHS = [...DOTS.map(() => ''), ...CHARS.split('')];
const CHAR_I = CHARS.split('').map((_, i) => DOTS.length + i);
const COLORS = ['#e6ebf4', '#8fb0ff', '#2f6bff'];

const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const sstep = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Une silhouette debout qui tend un bras vers l'autre (dir = +1 vers la droite). */
function figure(g: CanvasRenderingContext2D, x: number, ground: number, H: number, dir: number) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  const top = ground - H;
  g.beginPath(); g.arc(x, top + H * 0.075, H * 0.062, 0, Math.PI * 2); g.fill();
  g.lineWidth = H * 0.05; g.beginPath(); g.moveTo(x, top + H * 0.13); g.lineTo(x, top + H * 0.18); g.stroke();
  // Torse, un peu plus large aux épaules.
  g.beginPath();
  g.moveTo(x - H * 0.1, top + H * 0.19); g.lineTo(x + H * 0.1, top + H * 0.19);
  g.lineTo(x + H * 0.075, top + H * 0.53); g.lineTo(x - H * 0.075, top + H * 0.53); g.closePath(); g.fill();
  // Jambes.
  g.lineWidth = H * 0.075;
  g.beginPath(); g.moveTo(x - H * 0.04, top + H * 0.5); g.lineTo(x - H * 0.06 - dir * H * 0.03, ground); g.stroke();
  g.beginPath(); g.moveTo(x + H * 0.04, top + H * 0.5); g.lineTo(x + H * 0.05 + dir * H * 0.05, ground); g.stroke();
  // Bras le long du corps, et bras tendu.
  g.lineWidth = H * 0.045;
  g.beginPath(); g.moveTo(x - dir * H * 0.09, top + H * 0.22); g.lineTo(x - dir * H * 0.12, top + H * 0.5); g.stroke();
  g.beginPath(); g.moveTo(x + dir * H * 0.08, top + H * 0.22); g.quadraticCurveTo(x + dir * H * 0.17, top + H * 0.27, x + dir * H * 0.28, top + H * 0.3); g.stroke();
}

export function Glyphs() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const host = cv.parentElement!;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() || 'ui-monospace, monospace';

    let w = 0, h = 0, cell = 8, cols = 0, rows = 0, dpr = 1;
    let dens = new Float32Array(0), kind = new Uint8Array(0), phase = new Float32Array(0), heat = new Float32Array(0), ox = new Float32Array(0), oy = new Float32Array(0), ch = new Int16Array(0);
    let atlas: HTMLCanvasElement | null = null;
    let hand = { x: -1e4, y: -1e4 }, wide = true;
    let px = -1e4, py = -1e4, hover = 0, raf = 0, visible = true;
    const t0 = performance.now();

    const buildAtlas = () => {
      const s = Math.ceil(cell * dpr);
      const a = document.createElement('canvas');
      a.width = s * GLYPHS.length; a.height = s * COLORS.length;
      const g = a.getContext('2d')!;
      g.font = `500 ${Math.round(cell * 1.18 * dpr)}px ${mono}`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      COLORS.forEach((c, j) => {
        g.fillStyle = c;
        DOTS.forEach((r, i) => { g.beginPath(); g.arc(i * s + s / 2, j * s + s / 2, r * dpr, 0, Math.PI * 2); g.fill(); });
        CHARS.split('').forEach((ch, i) => g.fillText(ch, (DOTS.length + i) * s + s / 2, j * s + s / 2 + 0.5));
      });
      atlas = a;
    };

    const layout = () => {
      const r = host.getBoundingClientRect();
      w = r.width; h = r.height; wide = w >= 1024;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cell = wide ? 7 : 6;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      cols = Math.ceil(w / cell); rows = Math.ceil(h / cell);
      const n = cols * rows;
      dens = new Float32Array(n); kind = new Uint8Array(n); phase = new Float32Array(n); heat = new Float32Array(n); ox = new Float32Array(n); oy = new Float32Array(n); ch = new Int16Array(n).fill(-1);

      // Les silhouettes, dessinées à la résolution des cellules (1 px = 1 caractère).
      const fig = document.createElement('canvas'); fig.width = cols; fig.height = rows;
      const g = fig.getContext('2d', { willReadFrequently: true })!;
      // Sur grand écran, les silhouettes se tiennent dans l'espace libre entre les textes et la carte,
      // sous la pastille ; le relief monte vers la droite et reparaît autour de la carte.
      const card = host.querySelector('.enter + .enter')?.getBoundingClientRect();
      const cx = wide && card ? card.left - r.left - 100 : w * 0.7;
      const ridge = wide
        ? (x: number) => h * 0.97 - h * 0.34 * sstep(w * 0.25, w * 1.05, x) - 14 * Math.sin(x * 0.006 + 1)
        : (x: number) => h * 0.985 - h * 0.05 * sstep(0, w, x) - 8 * Math.sin(x * 0.01 + 1);
      const H = wide ? Math.min(h * 0.25, 180) : 0;
      const showFig = wide;
      const figGround = h - Math.max(18, h * 0.03);
      g.scale(1 / cell, 1 / cell);
      if (showFig) {
        g.fillStyle = g.strokeStyle = 'rgb(0,0,255)'; figure(g, cx - H * 0.3, figGround, H, 1);   // l'IA, à gauche
        g.fillStyle = g.strokeStyle = 'rgb(255,0,0)'; figure(g, cx + H * 0.3, figGround, H, -1);  // la personne, à droite
        hand = { x: cx, y: figGround - H * 0.7 };
      } else hand = { x: -1e4, y: -1e4 };
      const img = g.getImageData(0, 0, cols, rows).data;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i, x = (i + 0.5) * cell, y = (j + 0.5) * cell;
          const rd = ridge(x), d = y - rd;
          let v = 0;
          if (d < 0) {
            // Ciel : étoiles rares, voile près de la crête, plus sombre derrière les textes à gauche.
            if (hash(i, j) > 0.975) v = 0.15 + 0.6 * hash(j, i) ** 2;
            v += 0.22 * Math.exp(d / 26) * (0.5 + 0.5 * hash(i * 3, j));
          } else {
            // Relief : bord de crête lumineux, lignes de flux, matière granuleuse.
            v = 0.08 + 0.4 * Math.exp(-d / 24) + 0.18 * hash(i, j) * Math.exp(-d / 220);
            for (let l = 1; l <= 4; l++) {
              const ly = rd + l * l * 9 + 14 * Math.sin(x * (0.005 + l * 0.0012) + l * 1.7);
              v += 0.55 * Math.exp(-Math.abs(y - ly) / 2.6) * (0.4 + 0.6 * hash(i, l));
            }
          }
          // Plus discret derrière la colonne de textes, sur grand écran.
          if (wide) v *= 0.45 + 0.55 * sstep(w * 0.12, w * 0.5, x);
          let kd = 0;
          const fr = img[k * 4], fb = img[k * 4 + 2];
          if (fr > 20) { v = Math.max(v, 0.45 + 0.55 * (fr / 255)); kd = 1; }
          if (fb > 20) { v = Math.max(v, 0.4 + 0.55 * (fb / 255)); kd = 2; }
          dens[k] = Math.min(1, v); kind[k] = kd; phase[k] = hash(i + 7, j + 3) * Math.PI * 2;
          ox[k] = (hash(i + 1, j + 9) - 0.5) * cell * 0.9; oy[k] = (hash(i + 5, j + 2) - 0.5) * cell * 0.9;
        }
      }
      buildAtlas();
    };

    const draw = (time: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#0b0e14'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!atlas) return;
      const s = Math.ceil(cell * dpr), cd = cell * dpr;
      const sweep = ((time * 0.06) % 1.4 - 0.2) * w;     // une lumière qui balaie le relief
      const pulse = 0.5 + 0.5 * Math.sin(time * 2.2);     // les mains qui se touchent
      const R = wide ? 120 : 90;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const x = (i + 0.5) * cell, y = (j + 0.5) * cell;
          let a = dens[k];
          const kd = kind[k];
          let col = kd === 2 ? 1 : 0;
          // Souris : chaleur qui monte vite et retombe doucement.
          const dx = x - px, dy = y - py, d2 = dx * dx + dy * dy;
          const m = d2 < R * R * 4 ? Math.exp(-d2 / (R * R)) * hover : 0;
          heat[k] = Math.max(m, heat[k] * 0.96);
          const hk = heat[k];
          const dh = Math.hypot(x - hand.x, y - hand.y);
          const touch = Math.exp(-dh / 26) * (0.5 + 0.5 * pulse);
          if (a < 0.02 && hk < 0.05 && touch < 0.05) continue;
          const sh = 0.78 + 0.22 * Math.sin(time * 1.4 + phase[k]);
          a *= sh * (1 + 0.5 * Math.exp(-(((x - sweep) / 140) ** 2)));
          if (kd === 2) a *= 0.75 + 0.25 * Math.sin(time * 3 + y * 0.07); // l'IA scintille comme un hologramme
          a = Math.min(1, a + hk * 0.55 * (a + 0.15) + touch * 0.8);
          if (a < 0.03) continue;
          // Un point dont la taille suit l'intensité ; parfois, un caractère prend sa place un moment.
          let gi = Math.min(DOTS.length - 1, Math.floor(a * DOTS.length));
          if (ch[k] < 0 && a > 0.2 && Math.random() < 0.0008) ch[k] = CHAR_I[Math.floor(Math.random() * CHAR_I.length)];
          else if (ch[k] >= 0 && Math.random() < 0.02) ch[k] = -1;
          if (ch[k] >= 0) gi = ch[k];
          if (hk > 0.18) gi = CHAR_I[(Math.floor(time * 10 + phase[k] * 5) + i + j) % CHAR_I.length];
          if (hk > 0.25 || touch > 0.3) col = col === 0 && hk < 0.5 && touch < 0.3 ? 1 : 2;
          // Les caractères s'écartent du pointeur.
          const push = m > 0.02 ? (m * 14) / Math.max(Math.sqrt(d2), 1) : 0;
          const drift = Math.sin(time * 0.5 + phase[k]) * 1.2;
          const X = x + ox[k] + dx * push + drift, Y = y + oy[k] + dy * push;
          ctx.globalAlpha = Math.min(1, gi < DOTS.length ? 0.35 + a * 0.75 : a);
          ctx.drawImage(atlas, gi * s, col * s, s, s, X * dpr - cd / 2, Y * dpr - cd / 2, cd, cd);
          // Les silhouettes sont plus denses : deux grains de plus par cellule.
          if (kd && gi < DOTS.length) {
            const g2 = Math.max(0, gi - 2);
            ctx.drawImage(atlas, g2 * s, col * s, s, s, (X - ox[k] * 0.9 + cell * 0.25) * dpr - cd / 2, (Y - oy[k] * 1.1) * dpr - cd / 2, cd, cd);
            ctx.drawImage(atlas, g2 * s, col * s, s, s, (X + oy[k] * 0.8) * dpr - cd / 2, (Y + ox[k] * 0.7 - cell * 0.25) * dpr - cd / 2, cd, cd);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      hover += ((px > -1e3 ? 1 : 0) - hover) * 0.08;
      draw((now - t0) / 1000);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      layout();
      if (reduce) { draw(3); return; }
    };
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    let alive = true;
    const ro = new ResizeObserver(() => { layout(); if (reduce) draw(3); });
    const onMove = (e: PointerEvent) => { const r = host.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
    const onLeave = () => { px = py = -1e4; };
    const io = new IntersectionObserver(([en]) => {
      const was = visible; visible = en.isIntersecting && !document.hidden;
      if (visible && !was && !reduce) raf = requestAnimationFrame(tick);
    });
    const onVis = () => { const was = visible; visible = !document.hidden; if (visible && !was && !reduce) raf = requestAnimationFrame(tick); };
    fontsReady.then(() => {
      if (!alive) return;
      start();
      ro.observe(host);
      if (reduce) return;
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
