'use client';

import { useEffect, useRef } from 'react';
import { createScene, renderScale } from './gl';
import { ECLIPSE_FRAG, HORIZON_FRAG } from './shaders';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Fond lumineux du héros, calculé en WebGL. Il remplace la grille et le halo de l'accueil,
 * sans toucher aux textes. Le pointeur déplace la lune (éclipse) ou le soleil (horizon) ;
 * sans pointeur, la scène vit seule. Mouvement réduit : image fixe. Sans WebGL : fond CSS.
 */
export function LightBackground({ kind }: { kind: 'eclipse' | 'horizon' }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current!;
    const host = cv.parentElement!;
    const scene = createScene(cv, kind === 'eclipse' ? ECLIPSE_FRAG : HORIZON_FRAG);
    if (!scene) { cv.classList.add(`${kind}-fallback`); return; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, scale = 1, R = 100, wide = true;
    // Éclipse : soleil fixe (sx, sy), lune mobile (mx, my). Horizon : soleil mobile (sx, élévation se).
    let sx = 0, sy = 0, mx = 0, my = 0, tx = 0, ty = 0, H0 = 0, x0 = 0, x1 = 0, se = 0.2, te = 0.2;
    let lastPointer = -1e9, raf = 0, visible = true, ready = false;
    const t0 = performance.now();

    const layout = () => {
      const r = host.getBoundingClientRect();
      w = r.width; h = r.height; scale = renderScale(w);
      scene.resize(w, h, scale);
      wide = w >= 1024;
      if (kind === 'eclipse') {
        R = wide ? Math.min(w * 0.12, h * 0.26) : Math.min(w * 0.3, h * 0.12);
        sx = wide ? w * 0.82 : w * 0.82;
        sy = wide ? h * 0.3 : h * 0.1;
        if (!ready) { mx = sx + R * 2; my = sy + R * 0.6; tx = mx; ty = my; }
      } else {
        R = wide ? Math.min(w * 0.09, h * 0.18) : Math.min(w * 0.22, h * 0.08);
        H0 = wide ? h * 0.78 : h * 0.36;
        x0 = wide ? w * 0.5 : w * 0.7;
        x1 = wide ? w * 0.92 : w * 0.98;
        if (!ready) { sx = x0 + (x1 - x0) * 0.6; tx = sx; }
      }
      ready = true;
    };

    const draw = (now: number) => {
      const time = (now - t0) / 1000 + 12;
      scene.set('uRes', w, h);
      scene.set('uScale', scale);
      scene.set('uTime', time);
      scene.set('uR', R);
      if (kind === 'eclipse') {
        scene.set('uCov', clamp(1 - Math.hypot(mx - sx, my - sy) / R / 2.04));
        scene.set('uSun', sx, h - sy);
        scene.set('uMoon', mx, h - my);
      } else {
        const uH = h - H0;
        scene.set('uH', uH);
        scene.set('uElev', se);
        scene.set('uSun', sx, uH + se * R * 1.6);
      }
      scene.draw();
    };

    const tick = (now: number) => {
      const idle = now - lastPointer > 3500;
      const tt = (now - t0) / 1000;
      if (kind === 'eclipse') {
        // Au repos, la lune passe lentement devant la lumière.
        if (idle) { tx = sx + Math.sin(tt * 0.18) * R * 2.2; ty = sy + Math.cos(tt * 0.18) * R * 0.5; }
        mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      } else {
        // Au repos, le soleil respire au ras de l'horizon.
        if (idle) { tx = x0 + (x1 - x0) * (0.6 + 0.25 * Math.sin(tt * 0.12)); te = 0.2 + 0.18 * Math.sin(tt * 0.3); }
        sx += (tx - sx) * 0.05; se += (te - se) * 0.05;
      }
      draw(now);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = host.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      if (kind === 'eclipse') {
        const dx = px - sx, dy = py - sy, d = Math.hypot(dx, dy), max = R * 2.6;
        const f = d > max ? max / d : 1;
        tx = sx + dx * f; ty = sy + dy * f;
      } else {
        tx = x0 + (x1 - x0) * clamp(px / w);
        te = clamp((H0 - py) / (H0 * 0.7), -0.4, 1);
      }
      lastPointer = performance.now();
    };

    layout();
    const ro = new ResizeObserver(() => { layout(); if (reduce) draw(t0 + 4000); });
    ro.observe(host);
    if (reduce) {
      if (kind === 'eclipse') { mx = sx + R * 0.6; my = sy + R * 0.2; }
      draw(t0 + 4000);
      return () => { ro.disconnect(); scene.destroy(); };
    }
    const io = new IntersectionObserver(([en]) => {
      const was = visible;
      visible = en.isIntersecting && !document.hidden;
      if (visible && !was) raf = requestAnimationFrame(tick);
    });
    io.observe(host);
    const onVis = () => { const was = visible; visible = !document.hidden; if (visible && !was) raf = requestAnimationFrame(tick); };
    document.addEventListener('visibilitychange', onVis);
    host.addEventListener('pointermove', onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); scene.destroy();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
    };
  }, [kind]);

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
