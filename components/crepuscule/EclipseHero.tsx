'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

/** Ce que l'éclipse révèle : les compétences qui restent humaines. */
const revelees = ['Jugement', 'Relation', 'Créativité', 'Responsabilité', 'Négociation', 'Sens du contexte', 'Éthique', 'Coopération'];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

/**
 * Héros Éclipse : un soleil, une lune que le visiteur déplace.
 * Plus la lune couvre le soleil, plus la couronne apparaît, et avec elle les compétences humaines.
 * Sans pointeur, la lune passe seule. Mouvement réduit : image fixe à la totalité.
 */
export function EclipseHero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const words = useRef<(HTMLLIElement | null)[]>([]);
  const readout = useRef<HTMLSpanElement>(null);
  const meter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1, R = 100, sx = 0, sy = 0;
    let mx = 0, my = 0, tx = 0, ty = 0;
    let lastPointer = -1e9;
    let raf = 0, visible = true, t0 = performance.now();

    // Rayons de la couronne : tirés une fois, ils respirent ensuite.
    const rays = Array.from({ length: 180 }, (_, i) => ({
      a: (i / 180) * Math.PI * 2 + (Math.random() - 0.5) * 0.05,
      l: 0.25 + Math.pow(Math.random(), 2.2) * 1.6,
      w: 0.6 + Math.random() * 1.6,
      p: Math.random() * Math.PI * 2,
    }));
    const proms = Array.from({ length: 7 }, () => ({ a: Math.random() * Math.PI * 2, s: 0.04 + Math.random() * 0.07 }));

    const layout = () => {
      const r = el.getBoundingClientRect();
      w = r.width; h = r.height; dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = w >= 1024;
      R = wide ? Math.min(w * 0.115, h * 0.2) : Math.min(w * 0.22, h * 0.12);
      sx = wide ? w * 0.7 : w * 0.5;
      sy = wide ? h * 0.48 : h * 0.24;
      // Les mots en orbite autour du soleil.
      words.current.forEach((li, i) => {
        if (!li) return;
        // Sur grand écran, un arc côté droit (le texte occupe la gauche) ; sur mobile, le cercle entier.
        const n = revelees.length;
        const a = wide ? -Math.PI * 0.62 + (i / (n - 1)) * Math.PI * 1.24 : (i / n) * Math.PI * 2 - Math.PI / 2 + 0.2;
        const rr = R * (wide ? 1.9 : 1.75);
        li.style.left = `${sx + Math.cos(a) * rr * (wide ? 1.15 : 1)}px`;
        li.style.top = `${sy + Math.sin(a) * rr}px`;
      });
      if (!mx) { mx = sx + R * 2.4; my = sy - R * 0.5; }
    };

    const coverage = () => {
      const d = Math.hypot(mx - sx, my - sy) / R;
      return clamp(1 - d / 2.04);
    };

    const draw = (time: number) => {
      const c = coverage();
      const k = smooth(0.72, 0.985, c); // intensité de la couronne
      ctx.clearRect(0, 0, w, h);

      // Ciel : la lumière diffusée baisse avec la couverture.
      const sky = ctx.createRadialGradient(sx, sy, R * 0.5, sx, sy, Math.max(w, h) * 0.9);
      const day = 1 - c;
      sky.addColorStop(0, `rgba(244,184,142,${0.55 * day + 0.06})`);
      sky.addColorStop(0.18, `rgba(216,131,138,${0.42 * day + 0.05})`);
      sky.addColorStop(0.45, `rgba(91,53,99,${0.45 * day + 0.12})`);
      sky.addColorStop(1, 'rgba(12,9,22,0)');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Couronne.
      if (k > 0.001) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const halo = ctx.createRadialGradient(sx, sy, R * 0.95, sx, sy, R * 2.6);
        halo.addColorStop(0, `rgba(255,236,214,${0.85 * k})`);
        halo.addColorStop(0.25, `rgba(255,190,150,${0.32 * k})`);
        halo.addColorStop(1, 'rgba(255,120,80,0)');
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(sx, sy, R * 2.6, 0, Math.PI * 2); ctx.fill();
        const tt = time / 1000;
        for (const r of rays) {
          const len = R * r.l * (0.75 + 0.25 * Math.sin(tt * 0.6 + r.p));
          const x0 = sx + Math.cos(r.a) * R, y0 = sy + Math.sin(r.a) * R;
          const x1 = sx + Math.cos(r.a) * (R + len), y1 = sy + Math.sin(r.a) * (R + len);
          const g = ctx.createLinearGradient(x0, y0, x1, y1);
          g.addColorStop(0, `rgba(255,228,196,${0.42 * k})`);
          g.addColorStop(1, 'rgba(255,228,196,0)');
          ctx.strokeStyle = g; ctx.lineWidth = r.w;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        }
        ctx.restore();
      }

      // Soleil : assombrissement centre-bord, bord braise.
      const sun = ctx.createRadialGradient(sx - R * 0.15, sy - R * 0.15, 0, sx, sy, R);
      sun.addColorStop(0, '#fff7ea');
      sun.addColorStop(0.55, '#ffd2a1');
      sun.addColorStop(0.86, '#ff8a4a');
      sun.addColorStop(1, '#ff4f1a');
      ctx.fillStyle = sun;
      ctx.beginPath(); ctx.arc(sx, sy, R, 0, Math.PI * 2); ctx.fill();

      // Protubérances fuchsia, visibles à la totalité.
      if (k > 0.2) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const p of proms) {
          const px = sx + Math.cos(p.a) * R * 1.01, py = sy + Math.sin(p.a) * R * 1.01;
          const g = ctx.createRadialGradient(px, py, 0, px, py, R * p.s * 2.2);
          g.addColorStop(0, `rgba(255,46,122,${0.95 * (k - 0.2)})`);
          g.addColorStop(1, 'rgba(255,46,122,0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(px, py, R * p.s * 2.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // Lune.
      ctx.fillStyle = '#0c0916';
      ctx.beginPath(); ctx.arc(mx, my, R * 1.015, 0, Math.PI * 2); ctx.fill();
      // Lumière cendrée sur le bord de la lune tourné vers le soleil.
      const ang = Math.atan2(sy - my, sx - mx);
      ctx.strokeStyle = `rgba(255,190,150,${0.1 + 0.15 * (1 - c)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(mx, my, R * 1.015, ang - 0.9, ang + 0.9); ctx.stroke();

      // Anneau de diamant : un éclat juste avant la totalité.
      const ring = Math.exp(-Math.pow((c - 0.955) / 0.022, 2));
      if (ring > 0.02) {
        const dx = sx - mx, dy = sy - my, dn = Math.hypot(dx, dy) || 1;
        const bx = sx + (dx / dn) * R, by = sy + (dy / dn) * R;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, R * 0.9);
        g.addColorStop(0, `rgba(255,255,255,${ring})`);
        g.addColorStop(0.15, `rgba(255,236,214,${0.6 * ring})`);
        g.addColorStop(1, 'rgba(255,200,160,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(bx, by, R * 0.9, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Mots révélés et compteur (sans rendu React).
      const wv = smooth(0.7, 0.97, c);
      words.current.forEach((li, i) => {
        if (!li) return;
        const v = clamp(wv * 1.4 - (i % 4) * 0.1);
        li.style.opacity = String(v);
        li.style.transform = `translate(-50%, -50%) scale(${0.94 + 0.06 * v})`;
      });
      if (readout.current) readout.current.textContent = `${Math.round(c * 100)} %`;
      if (meter.current) meter.current.style.transform = `scaleX(${c})`;
    };

    const tick = (now: number) => {
      // Sans pointeur depuis 3,5 s : la lune passe seule, lentement, et traverse le soleil.
      if (now - lastPointer > 3500) {
        const tt = (now - t0) / 1000;
        const s = Math.sin(tt * 0.22);
        tx = sx + s * R * 2.3;
        ty = sy + Math.cos(tt * 0.22) * R * 0.35 - R * 0.05;
      }
      mx += (tx - mx) * 0.075;
      my += (ty - my) * 0.075;
      draw(now);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      // La lune reste dans le voisinage du soleil : on la tire vers le pointeur, sans la laisser fuir.
      const dx = px - sx, dy = py - sy, d = Math.hypot(dx, dy), max = R * 2.6;
      const f = d > max ? max / d : 1;
      tx = sx + dx * f; ty = sy + dy * f;
      lastPointer = performance.now();
    };

    layout();
    if (reduce) {
      mx = sx + R * 0.06; my = sy - R * 0.04;
      draw(0);
      const ro = new ResizeObserver(() => { layout(); mx = sx + R * 0.06; my = sy - R * 0.04; draw(0); });
      ro.observe(el);
      return () => ro.disconnect();
    }

    tx = mx; ty = my; t0 = performance.now();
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
      <ul aria-hidden="true" className="pointer-events-none absolute inset-0">
        {revelees.map((m, i) => (
          <li
            key={m}
            ref={(n) => { words.current[i] = n; }}
            className="absolute whitespace-nowrap text-[13px] font-medium tracking-tight text-lueur opacity-0 sm:text-[15px]"
            style={{ transform: 'translate(-50%, -50%)' }}
          >
            {m}
          </li>
        ))}
      </ul>

      <div className="wrap relative flex min-h-[100svh] flex-col justify-end pb-36 pt-[46svh] lg:justify-center lg:pb-32 lg:pt-32">
        <div className="enter max-w-[34rem]">
          <h1 className="t-h1 text-white">L&apos;IA éclipse des tâches. <span className="text-peche">Pas les métiers.</span></h1>
          <p className="t-lead mt-7 text-brume">
            L&apos;Institut 1801 observe ce que l&apos;IA change vraiment dans le travail, et prépare salariés, entreprises et territoires à ce qui vient.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/carriere/diagnostic/#diagnostic" className="btn-braise">Tester mon métier <span aria-hidden="true">→</span></Link>
            <Link href="/business/" className="btn-ghost-light">Auditer mon entreprise</Link>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-20 hidden sm:block">
        <div className="wrap flex items-center justify-between gap-6 text-[13px] text-brume-2">
          <p className="hidden sm:block">Déplacez la lune avec le curseur : à la totalité, ce qui compte apparaît.</p>
          <p className="sm:hidden">Touchez le ciel pour déplacer la lune.</p>
          <p className="flex shrink-0 items-center gap-3 tabular-nums" aria-hidden="true">
            Couverture <span className="relative h-[2px] w-20 overflow-hidden rounded-full bg-white/15"><span ref={meter} className="absolute inset-0 origin-left bg-braise" /></span>
            <span ref={readout} className="w-10 text-right text-white">0 %</span>
          </p>
        </div>
      </div>
      <p className="sr-only">Illustration interactive : une lune passe devant un soleil. À la totalité apparaissent les compétences qui restent humaines : {revelees.join(', ')}.</p>
    </section>
  );
}
