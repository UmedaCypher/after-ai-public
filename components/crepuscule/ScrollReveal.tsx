'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { createScene } from './gl';

/**
 * Transition au défilement : l'écran reste fixé pendant qu'une colline de lumière bleue,
 * aux bords flous et granuleux, monte du bas et recouvre le blanc de la page jusqu'au noir
 * bleuté de la bande suivante. Le texte apparaît une fois l'écran couvert.
 * D'après « Scroll Gradient Reveal » (Cycloto), réécrit sur notre petit moteur WebGL.
 * Sans WebGL ou en mouvement réduit : un simple fondu du blanc au noir.
 */

const FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uScale, uP;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// Du blanc de la page au noir bleuté, en passant par les bleus du site.
vec3 ramp(float t) {
  vec3 c0 = vec3(1.0);                    // blanc
  vec3 c1 = vec3(0.918, 0.941, 1.0);      // --color-blue-soft
  vec3 c2 = vec3(0.812, 0.863, 1.0);      // --color-blue-ice
  vec3 c3 = vec3(0.184, 0.420, 1.0);      // --color-blue
  vec3 c4 = vec3(0.114, 0.310, 0.839);    // --color-blue-deep
  vec3 c5 = vec3(0.039, 0.047, 0.063);    // --color-ground-dark
  float s = t * 5.0;
  vec3 c = mix(c0, c1, clamp(s, 0.0, 1.0));
  c = mix(c, c2, clamp(s - 1.0, 0.0, 1.0));
  c = mix(c, c3, clamp(s - 2.0, 0.0, 1.0));
  c = mix(c, c4, clamp(s - 3.0, 0.0, 1.0));
  return mix(c, c5, clamp(s - 4.0, 0.0, 1.0));
}
void main() {
  vec2 uv = gl_FragCoord.xy / (uRes * uScale);
  float p = clamp(uP, 0.0, 1.0);
  // La colline pousse vite (un cran de molette montre déjà une lueur)…
  float g = clamp(p / 0.5, 0.0, 1.0);
  float grow = 1.0 - (1.0 - g) * (1.0 - g);
  // …pendant que l'ensemble monte, lentement puis plus vite, jusqu'à couvrir l'écran.
  float rise = pow(p * p * (3.0 - 2.0 * p), 1.35);
  float aspect = uRes.x / uRes.y;
  float band = 0.42;
  float w = 0.28 * clamp(1.6 / aspect, 1.0, 1.9);
  float a = (uv.x - 0.62) / w;
  float edge = rise * (1.0 + band + 0.02) + 0.6 * grow * exp(-a * a);
  float t = clamp((edge - uv.y) / band, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 col = ramp(t);
  col += (hash(gl_FragCoord.xy + fract(uP * 97.0)) - 0.5) * (5.0 / 255.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// La lumière occupe 85 % du défilement ; le reste laisse lire le texte sur le noir.
const revealOf = (raw: number) => clamp01(raw / 0.85);

export function ScrollReveal({ children, label, screens = 2.4 }: { children: ReactNode; label: string; screens?: number }) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tr = track.current!, st = stage.current!, cv = canvas.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = reduce ? null : createScene(cv, FRAG);
    if (!scene) { cv.style.display = 'none'; fade.current!.style.display = 'block'; }
    let shown = 0, target = 0, raf = 0, visible = true;

    const draw = () => {
      const reveal = revealOf(shown);
      if (!scene) { fade.current!.style.opacity = String(smooth(0.2, 0.8, reveal)); }
      else {
        const r = st.getBoundingClientRect();
        const scale = Math.min(window.devicePixelRatio || 1, 1.5);
        scene.resize(r.width, r.height, scale);
        scene.set('uRes', r.width, r.height);
        scene.set('uScale', scale);
        scene.set('uP', reveal);
        scene.draw();
        // Écran couvert : un aplat CSS prend le relais (pas de canevas à garder à jour au défilement).
        const done = reveal > 0.995;
        cv.style.visibility = done ? 'hidden' : 'visible';
        st.style.background = done ? 'var(--color-ground-dark)' : '#fff';
      }
      const k = smooth(0.78, 1, reveal);
      const el = text.current!;
      el.style.opacity = String(k);
      el.style.transform = `translateY(${(1 - k) * 24}px)`;
      el.style.filter = k < 0.99 ? `blur(${(1 - k) * 6}px)` : 'none';
    };
    const read = () => {
      const r = tr.getBoundingClientRect();
      const total = r.height - st.offsetHeight;
      target = total > 0 ? clamp01(-r.top / total) : 0;
    };
    const tick = () => {
      raf = 0;
      const d = target - shown;
      shown = Math.abs(d) < 0.0005 || reduce ? target : shown + d * 0.9 * (1 - 0.12);
      draw();
      if (shown !== target) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!visible) return; read(); if (!raf) raf = requestAnimationFrame(tick); };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
    io.observe(tr);
    const ro = new ResizeObserver(() => { draw(); kick(); });
    ro.observe(st);
    window.addEventListener('scroll', kick, { passive: true });
    read(); shown = target; draw();
    return () => {
      window.removeEventListener('scroll', kick);
      io.disconnect(); ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      scene?.destroy();
    };
  }, []);

  return (
    <section aria-label={label} className="relative">
      <div ref={track} className="relative" style={{ height: `${Math.max(1.5, screens) * 100}vh` }}>
        <div ref={stage} className="sticky top-0 h-screen w-full overflow-hidden bg-white [height:100lvh]">
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
          <div ref={fade} aria-hidden="true" className="absolute inset-0 hidden bg-ground-dark opacity-0" />
          <div ref={text} className="wrap absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
