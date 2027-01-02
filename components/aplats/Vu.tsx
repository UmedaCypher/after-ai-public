'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/** Joue une fois l'entrée de son contenu quand il arrive à l'écran. Sans script, tout est déjà en place. */
export function Vu({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('attend');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('vu'); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
