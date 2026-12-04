'use client';

import { useEffect, useRef } from 'react';

/** Grille fine et halo bleu qui suit doucement le pointeur dans la section parente.
 *  Immobile au toucher et en mouvement réduit. */
export function Glow({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = parent.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    parent.addEventListener('pointermove', move);
    return () => parent.removeEventListener('pointermove', move);
  }, []);
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <div className="grid-ground absolute inset-0" />
      <div ref={ref} className="glow absolute inset-0" />
    </div>
  );
}
