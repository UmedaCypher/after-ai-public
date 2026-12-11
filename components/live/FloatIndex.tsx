'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface IndexItem { slug: string; title: string; label: string; date: string; src?: string }

/**
 * Sommaire complet : une ligne par article. Au survol, les autres lignes s'effacent
 * et la photo de l'article flotte sous le pointeur, avec un léger retard et une inclinaison.
 */
export function FloatIndex({ items }: { items: IndexItem[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const float = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = float.current, ul = list.current;
    if (!el || !ul || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, first = true;
    const tick = () => {
      const k = still ? 1 : 0.14;
      const dx = tx - x;
      x += dx * k; y += (ty - y) * k;
      const tilt = still ? 0 : Math.max(-8, Math.min(8, dx * 0.06));
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX - 150; ty = e.clientY - 225 - 56;
      if (first) { x = tx; y = ty; first = false; }
    };
    ul.addEventListener('pointermove', move);
    raf = requestAnimationFrame(tick);
    return () => { ul.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  const cur = hover !== null ? items[hover] : null;

  return (
    <>
      <ol ref={list} className="findex" onPointerLeave={() => setHover(null)} data-active={hover !== null || undefined}>
        {items.map((a, i) => (
          <li key={a.slug} className={hover === i ? 'is-hover' : ''} onPointerEnter={() => setHover(i)}>
            <Link href={`/actualites/${a.slug}/`} onFocus={() => setHover(null)}
              className="findex-row grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-b border-line py-5 sm:grid-cols-[3rem_9rem_1fr_auto] sm:gap-x-6 lg:py-6">
              <span className="font-mono text-[12.5px] text-steel-400">{String(i + 1).padStart(2, '0')}</span>
              <span className="label-mono hidden text-blue sm:block">{a.label}</span>
              <span className="findex-title text-[19px] font-medium leading-snug tracking-tight text-balance sm:text-[clamp(1.25rem,0.9rem+1vw,1.75rem)]">{a.title}</span>
              <span className="col-start-2 mt-1 text-[13px] text-muted sm:col-start-auto sm:mt-0">{a.date}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={float} aria-hidden="true" className={`findex-float ${cur?.src ? 'is-on' : ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {cur?.src && <img key={cur.slug} src={cur.src} alt="" className="findex-img" />}
      </div>
    </>
  );
}
