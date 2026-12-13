'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface Etape {
  t: string;
  x: string;
  bon: string;
  href: string;
  cta: string;
}

/** Frise verticale : un trait bleu se remplit au défilement et allume chaque étape franchie. */
export function Parcours({ etapes }: { etapes: Etape[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return; }
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = ref.current!.getBoundingClientRect();
        const v = (innerHeight * 0.6 - r.top) / r.height;
        setP(Math.max(0, Math.min(1, v)));
      });
    };
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <ol ref={ref} className="relative mt-14">
      <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-2 w-px bg-line" />
      <span aria-hidden="true" className="absolute left-[19px] top-2 w-[2px] -translate-x-[0.5px] origin-top bg-blue" style={{ height: 'calc(100% - 2rem)', transform: `scaleY(${p})` }} />
      {etapes.map((e, n) => {
        const on = p >= n / etapes.length + 0.02;
        return (
          <li key={e.t} className="relative grid gap-x-10 gap-y-4 pb-14 pl-16 last:pb-0 lg:grid-cols-[1fr_minmax(0,22rem)]">
            <span className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border font-mono text-[13px] transition-[background-color,border-color,color,box-shadow] duration-500 ${on ? 'border-blue bg-blue text-white shadow-[0_0_0_6px_var(--color-blue-soft)]' : 'border-line-strong bg-white text-muted'}`}>
              {String(n + 1).padStart(2, '0')}
            </span>
            <div className={`transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-60'}`}>
              <h3 className="pt-1.5 text-2xl font-semibold tracking-tight">{e.t}</h3>
              <p className="measure mt-3 text-base leading-relaxed text-ink-2">{e.x}</p>
              <Link href={e.href} className="group mt-5 inline-flex items-center gap-2 text-[15px] font-medium">
                {e.cta}<span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            </div>
            <p className={`self-start rounded-xl border px-5 py-4 text-[15px] leading-relaxed transition-colors duration-500 ${on ? 'border-blue-ice bg-blue-soft/60 text-ink' : 'border-line bg-steel-50 text-ink-2'}`}>
              <span className="label-mono block !text-blue-deep">Bon à savoir</span>
              <span className="mt-1.5 block">{e.bon}</span>
            </p>
          </li>
        );
      })}
    </ol>
  );
}
