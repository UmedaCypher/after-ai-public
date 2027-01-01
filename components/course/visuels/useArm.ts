'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Pour les dessins joués une seule fois à l'écran. Sans JavaScript ou en mouvement réduit : état final, directement.
 * undefined (état final) → 'wait' (sous la ligne de flottaison, image de départ) → 'play'.
 */
export function useArm<T extends Element>(threshold = 0.6) {
  const ref = useRef<T>(null);
  const [arm, setArm] = useState<'wait' | 'play'>();
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.5) return; // déjà lu : on ne le fait pas disparaître
    setArm('wait');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setArm('play'); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, arm] as const;
}
