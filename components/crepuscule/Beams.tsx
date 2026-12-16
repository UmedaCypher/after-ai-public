'use client';

import { useEffect, useRef } from 'react';

/**
 * Fond « Faisceaux » : des rayons de lumière bleue, flous et inclinés, qui montent lentement
 * sur le noir bleuté du site, avec un grain fin. Canvas 2D, sans dépendance.
 * Chaque couche de flou est rendue une fois dans un sprite, puis simplement tournée et posée :
 * pas de filtre ni de bruit recalculé à chaque image. Le pointeur éclaire les rayons qu'il survole.
 * Mouvement réduit : image fixe. Hors écran ou onglet caché : pause.
 */

type Beam = { x: number; y: number; w: number; len: number; speed: number; alpha: number; pulse: number; pulseSpeed: number; layer: number };

const LAYERS = 3;
const PER_LAYER = 7;
const ANGLE = (-32 * Math.PI) / 180;
// Bleu du site (#2f6bff) au cœur, bleu glacé (#cfdcff) pour la couche la plus proche.
const TINTS = ['47,107,255', '90,140,255', '207,220,255'];

function sprite(layer: number) {
  // Un faisceau vertical : dégradé en longueur, bords fondus en largeur, flou déjà intégré.
  const blur = 4 + layer * 4, w = 18 + layer * 8, h = 512;
  const c = document.createElement('canvas');
  c.width = w + blur * 6; c.height = h;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 0, h);
  const rgb = TINTS[layer - 1];
  grad.addColorStop(0, `rgba(${rgb},0)`);
  grad.addColorStop(0.2, `rgba(${rgb},0.5)`);
  grad.addColorStop(0.5, `rgba(${rgb},1)`);
  grad.addColorStop(0.8, `rgba(${rgb},0.5)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.filter = `blur(${blur}px)`;
  g.fillStyle = grad;
  g.fillRect(blur * 3, 0, w, h);
  return c;
}

function grain() {
  const c = document.createElement('canvas');
  c.width = c.height = 160;
  const g = c.getContext('2d')!;
  const img = g.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 11;
  }
  g.putImageData(img, 0, 0);
  return c;
}

export function Beams() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const host = cv.parentElement!;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sprites = [1, 2, 3].map(sprite);
    const noise = ctx.createPattern(grain(), 'repeat')!;
    let w = 0, h = 0, beams: Beam[] = [], raf = 0, visible = true;
    let px = -1e4, py = -1e4, glow = 0;

    const make = (layer: number, anywhere: boolean): Beam => ({
      x: Math.random() * (w + Math.min(h, 1100) * 0.6) - Math.min(h, 1100) * 0.6,
      y: anywhere ? Math.random() * h * 1.6 - h * 0.3 : h + 40,
      w: 1,
      len: Math.min(h, 1100) * (1.6 + Math.random() * 0.9),
      speed: 0.15 + layer * 0.15 + Math.random() * 0.15,
      alpha: (0.07 + layer * 0.045 + Math.random() * 0.07) * (w < 768 ? 1.6 : 1),
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.008 + Math.random() * 0.012,
      layer,
    });

    const layout = () => {
      const r = host.getBoundingClientRect();
      w = r.width; h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 768 ? 6 : PER_LAYER;
      beams = [];
      for (let l = 1; l <= LAYERS; l++) for (let i = 0; i < n; i++) beams.push(make(l, true));
    };

    const frame = (step: boolean) => {
      // Fond : noir bleuté, une lueur bleue très basse en bas à droite.
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0b0e14'); bg.addColorStop(1, '#0e1320');
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      const halo = ctx.createRadialGradient(w * 0.78, h * 1.05, 0, w * 0.78, h * 1.05, Math.max(w, h) * 0.7);
      halo.addColorStop(0, 'rgba(47,107,255,0.22)'); halo.addColorStop(1, 'rgba(47,107,255,0)');
      ctx.fillStyle = halo; ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'lighter';
      const sin = Math.sin(ANGLE), cos = Math.cos(ANGLE);
      for (const b of beams) {
        if (step) {
          b.y -= b.speed * (b.layer / LAYERS + 0.5);
          b.pulse += b.pulseSpeed;
          if (b.y + b.len < -60) Object.assign(b, make(b.layer, false));
        }
        const s = sprites[b.layer - 1];
        // Distance du pointeur à l'axe du faisceau : il s'éclaire quand on le survole.
        const dx = px - b.x, dy = py - b.y;
        const along = dx * -sin + dy * cos;
        const across = Math.abs(dx * cos + dy * sin);
        const near = along > 0 && along < b.len ? Math.exp(-across / 90) * glow : 0;
        ctx.globalAlpha = Math.min(1, b.alpha * (0.8 + Math.sin(b.pulse) * 0.4) * (1 + near * 2.2));
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(ANGLE);
        ctx.drawImage(s, -s.width / 2, 0, s.width, b.len);
        ctx.restore();
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = noise; ctx.fillRect(0, 0, w, h);
    };

    const tick = () => {
      glow += ((px > -1e3 ? 1 : 0) - glow) * 0.05;
      frame(true);
      if (visible) raf = requestAnimationFrame(tick);
    };

    layout();
    const ro = new ResizeObserver(() => { layout(); if (reduce) frame(false); });
    ro.observe(host);
    if (reduce) { frame(false); return () => ro.disconnect(); }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = host.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
    };
    const onLeave = () => { px = py = -1e4; };
    const io = new IntersectionObserver(([en]) => {
      const was = visible; visible = en.isIntersecting && !document.hidden;
      if (visible && !was) raf = requestAnimationFrame(tick);
    });
    io.observe(host);
    const onVis = () => { const was = visible; visible = !document.hidden; if (visible && !was) raf = requestAnimationFrame(tick); };
    document.addEventListener('visibilitychange', onVis);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
