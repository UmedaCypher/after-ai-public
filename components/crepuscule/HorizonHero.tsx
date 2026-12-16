'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

/** Repères posés sur l'horizon : on avance dans le temps en déplaçant le soleil. */
const reperes = [
  { y: '2024', t: '60 % des emplois des économies avancées exposés à l’IA', s: 'FMI' },
  { y: 'Aujourd’hui', t: 'Le moment de comprendre ce qui change dans votre métier', s: 'Institut 1801' },
  { y: '2030', t: '170 M d’emplois créés, 92 M supprimés dans le monde', s: 'Forum économique mondial' },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number[], b: number[], t: number) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgb = (c: number[], a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// Ciels de référence, du haut vers l'horizon : heure bleue (soleil couché), coucher, heure dorée.
const SKY = {
  bleue: ['#0c0916', '#161026', '#2b1d45', '#5b3563', '#8a4f7d'].map(hex),
  coucher: ['#0c0916', '#2b1d45', '#7a3f6e', '#ff6a3d', '#ffc58a'].map(hex),
  doree: ['#1b1430', '#4a2f5e', '#c4607a', '#ff9a52', '#ffe0b0'].map(hex),
};

/**
 * Héros Horizon solaire : un soleil au ras de l'eau. Le visiteur le déplace :
 * à l'horizontale, il avance de 2024 à 2030 ; à la verticale, il lève ou couche le soleil, et tout le ciel suit.
 * Sans pointeur, le soleil respire au ras de l'horizon et glisse d'un repère à l'autre.
 */
export function HorizonHero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const marks = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1, R = 80, H0 = 0, x0 = 0, x1 = 0, wide = true;
    let sx = 0, se = 0.15, tx = 0, te = 0.15; // position du soleil : x en px, élévation de -0.6 à 1
    let lastPointer = -1e9, raf = 0, visible = true;
    const t0 = performance.now();
    const markX = [0, 0.45, 1];

    const layout = () => {
      const r = el.getBoundingClientRect();
      w = r.width; h = r.height; dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wide = w >= 1024;
      H0 = wide ? h * 0.76 : h * 0.42;
      R = wide ? Math.min(w * 0.075, h * 0.12) : Math.min(w * 0.17, h * 0.085);
      x0 = wide ? w * 0.54 : w * 0.18;
      x1 = wide ? w * 0.9 : w * 0.82;
      marks.current.forEach((li, i) => {
        if (!li) return;
        li.style.left = `${x0 + (x1 - x0) * markX[i]}px`;
        li.style.top = `${H0}px`;
      });
      if (!sx) { sx = x0 + (x1 - x0) * 0.45; tx = sx; }
    };

    const draw = (now: number) => {
      const tt = (now - t0) / 1000;
      // Couleurs du ciel selon l'élévation.
      const stops = se < 0
        ? SKY.coucher.map((c, i) => mix(c, SKY.bleue[i], clamp(-se / 0.6)))
        : SKY.coucher.map((c, i) => mix(c, SKY.doree[i], clamp(se)));
      const sky = ctx.createLinearGradient(0, 0, 0, H0);
      sky.addColorStop(0, rgb(stops[0]));
      sky.addColorStop(0.35, rgb(stops[1]));
      sky.addColorStop(0.68, rgb(stops[2]));
      sky.addColorStop(0.9, rgb(stops[3]));
      sky.addColorStop(1, rgb(stops[4]));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, H0 + 1);

      const sy = H0 - se * R * 2.4;
      const light = clamp(1 + se * 1.2); // 0 quand le soleil est bien couché

      // Halo autour du soleil.
      const glow = ctx.createRadialGradient(sx, sy, R * 0.6, sx, sy, R * 7);
      glow.addColorStop(0, `rgba(255,190,110,${0.55 * light})`);
      glow.addColorStop(0.3, `rgba(255,106,61,${0.22 * light})`);
      glow.addColorStop(1, 'rgba(255,106,61,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, H0);

      // Soleil, coupé par l'horizon.
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, w, H0); ctx.clip();
      const sun = ctx.createRadialGradient(sx, sy - R * 0.2, 0, sx, sy, R);
      sun.addColorStop(0, '#fff4dc');
      sun.addColorStop(0.5, '#ffc861');
      sun.addColorStop(0.85, '#ff8a2a');
      sun.addColorStop(1, '#ff4f1a');
      ctx.fillStyle = sun;
      ctx.beginPath(); ctx.arc(sx, sy, R, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // L'eau : strates d'aplats qui reprennent le ciel en plus sombre.
      const water = [stops[3], stops[2], stops[1], stops[0], hex('#0c0916')];
      const bands = 26;
      for (let k = 0; k < bands; k++) {
        const a = k / bands, b = (k + 1) / bands;
        const ya = H0 + Math.pow(a, 1.6) * (h - H0), yb = H0 + Math.pow(b, 1.6) * (h - H0);
        const idx = a * (water.length - 1), i = Math.floor(idx);
        const c = mix(water[i], water[Math.min(i + 1, water.length - 1)], idx - i);
        ctx.fillStyle = rgb(mix(c, [12, 9, 22], 0.35));
        ctx.fillRect(0, ya, w, yb - ya + 1);
      }

      // Reflet : des traits qui scintillent sous le soleil.
      if (light > 0.02) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const n = 22;
        for (let k = 0; k < n; k++) {
          const f = k / n;
          const y = H0 + 4 + Math.pow(f, 1.4) * (h - H0) * (wide ? 0.92 : 0.3);
          const half = R * (0.35 + f * 1.4) * (0.7 + 0.3 * Math.sin(tt * 1.3 + k * 1.7));
          const off = Math.sin(tt * 0.8 + k * 0.9) * R * 0.12 * (1 + f);
          const a = (0.75 - f * 0.6) * light * (0.6 + 0.4 * Math.sin(tt * 2.1 + k * 2.3));
          ctx.fillStyle = k % 3 === 0 ? `rgba(255,179,26,${a})` : `rgba(255,120,60,${a * 0.8})`;
          ctx.fillRect(sx - half + off, y, half * 2, 1.5 + f * 3);
        }
        ctx.restore();
      }

      // La ligne d'horizon.
      ctx.fillStyle = 'rgba(255,228,196,0.55)';
      ctx.fillRect(0, H0, w, 1);

      // Repère le plus proche du soleil : mis en avant.
      const p = clamp((sx - x0) / (x1 - x0));
      marks.current.forEach((li, i) => {
        if (!li) return;
        const d = Math.abs(p - markX[i]);
        const v = clamp(1 - d / 0.22);
        li.style.setProperty('--on', String(v));
      });
    };

    const tick = (now: number) => {
      if (now - lastPointer > 3500) {
        // Au repos : le soleil glisse d'un repère à l'autre et respire au ras de l'eau.
        const tt = (now - t0) / 1000;
        tx = x0 + (x1 - x0) * (0.5 - 0.5 * Math.cos(tt * 0.16));
        te = 0.12 + 0.12 * Math.sin(tt * 0.35);
      }
      sx += (tx - sx) * 0.06;
      se += (te - se) * 0.06;
      draw(now);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      tx = x0 + (x1 - x0) * clamp(px / w);
      te = clamp((H0 - py) / (H0 * 0.75), -0.6, 1);
      lastPointer = performance.now();
    };

    layout();
    if (reduce) {
      se = 0.1; draw(0);
      const ro = new ResizeObserver(() => { layout(); draw(0); });
      ro.observe(el);
      return () => ro.disconnect();
    }
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    const io = new IntersectionObserver(([en]) => {
      const was = visible;
      visible = en.isIntersecting && !document.hidden;
      if (visible && !was) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    const onVis = () => { const was = visible; visible = !document.hidden; if (visible && !was) raf = requestAnimationFrame(tick); };
    document.addEventListener('visibilitychange', onVis);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerdown', onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerdown', onMove);
    };
  }, []);

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden bg-nuit text-white [touch-action:pan-y]">
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />

      {/* Repères de l'horizon (grand écran) */}
      <ul className="pointer-events-none absolute inset-0 hidden lg:block">
        {reperes.map((r, i) => (
          <li
            key={r.y}
            ref={(n) => { marks.current[i] = n; }}
            className="absolute w-56 -translate-x-1/2"
            style={{ ['--on' as string]: 0 }}
          >
            <span className="absolute -top-2 left-1/2 h-4 w-px -translate-x-1/2 bg-lueur/70" aria-hidden="true" />
            <span className="mt-4 block text-center text-[13px] font-medium tabular-nums text-lueur" style={{ opacity: 'calc(0.6 + var(--on) * 0.4)' }}>{r.y}</span>
            <span className="mt-2 block rounded-xl bg-sable px-3.5 py-2.5 text-center text-[13.5px] leading-snug text-encre shadow-[0_12px_28px_-14px_rgb(0_0_0/0.7)]" style={{ opacity: 'var(--on)', transform: 'translateY(calc((1 - var(--on)) * 8px))' }}>
              {r.t}
              <span className="mt-1 block text-[12px] text-encre-2">{r.s}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="wrap relative flex min-h-[100svh] flex-col justify-end pb-28 pt-[50svh] lg:justify-start lg:pb-24 lg:pt-[19svh]">
        <div className="enter max-w-[44rem]">
          <h1 className="t-h1-long text-white">Le travail change.<br /><span className="text-or">Préparons l&apos;avenir.</span></h1>
          <p className="t-lead mt-6 max-w-[34rem] text-white/85">
            L&apos;Institut 1801 regarde plus loin que l&apos;actualité : ce que l&apos;IA change dans les métiers, et comment s&apos;y préparer, pour les salariés, les entreprises et les territoires.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/carriere/diagnostic/#diagnostic" className="btn-braise">Tester mon métier <span aria-hidden="true">→</span></Link>
            <Link href="/business/" className="btn-ghost-light">Auditer mon entreprise</Link>
          </div>
        </div>
      </div>

      <p className="wrap pointer-events-none absolute inset-x-0 bottom-20 hidden text-[13px] text-brume sm:block">
        Déplacez le soleil : de 2024 à 2030, l&apos;horizon se précise.
      </p>
      <div className="sr-only">
        <p>Illustration interactive : un soleil au ras de l&apos;horizon, que l&apos;on déplace dans le temps.</p>
        <ul>{reperes.map((r) => <li key={r.y}>{r.y} : {r.t} ({r.s}).</li>)}</ul>
      </div>
    </section>
  );
}
