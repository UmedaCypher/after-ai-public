'use client';

import { useEffect } from 'react';

/**
 * Dévoile les éléments [data-reveal] quand ils entrent à l'écran :
 * la photo s'ouvre comme un rideau, le texte monte doucement.
 * Sans JavaScript ou avec la réduction des animations, tout reste visible.
 */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    const io = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty('--rv-d', `${n++ * 110}ms`);
        el.classList.add('is-in');
        io.unobserve(el);
        window.setTimeout(() => el.classList.add('rv-done'), 1900 + n * 110);
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    // Ce qui est déjà visible au chargement ne s'anime pas.
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) el.classList.add('is-in', 'rv-done');
      else io.observe(el);
    }
    root.classList.add('reveal-on');
    return () => { io.disconnect(); root.classList.remove('reveal-on'); };
  }, []);
  return null;
}
