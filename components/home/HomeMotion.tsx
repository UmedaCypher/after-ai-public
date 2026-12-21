'use client';
import { useEffect, useRef, type ReactNode } from 'react';

export function HomeMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('present');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    ref.current.querySelectorAll('.pole-card, .donnees dl > div, .revue .card-link, .parcours .card-link, .conviction').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="continuite">{children}</div>;
}
