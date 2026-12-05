'use client';
import { useEffect, useRef, useState } from 'react';

/** Texte qui s'encre mot à mot au défilement. Les mots entre *astérisques* sont mis en relief. */
export function Scrub({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return; }
    const on = () => {
      const r = ref.current!.getBoundingClientRect();
      const v = (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35);
      setP(Math.max(0, Math.min(1, v)));
    };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const words = text.split(' ');
  return (
    <p ref={ref} className="text-[clamp(2rem,1.2rem+3vw,4.25rem)] font-semibold leading-[1.08] tracking-tight">
      {words.map((w, i) => {
        const hot = w.startsWith('*');
        const clean = w.replace(/\*/g, '');
        const on = i / words.length < p;
        return <span key={i} className={`transition-colors duration-300 ${on ? (hot ? 'misreg text-ink' : 'text-ink') : 'text-steel-200'}`}>{clean} </span>;
      })}
    </p>
  );
}
