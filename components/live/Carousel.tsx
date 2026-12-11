'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface SlideItem { slug: string; title: string; label: string; meta: string; src?: string }

/** Carrousel d'un dossier : grandes photos, titre posé sur l'image, flèches et barre de progression. */
export function Carousel({ items }: { items: SlideItem[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [p, setP] = useState(0);
  const [edge, setEdge] = useState<{ start: boolean; end: boolean }>({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      setP(max > 0 ? el.scrollLeft / max : 0);
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    on();
    el.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { el.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 24), behavior: still ? 'auto' : 'smooth' });
  };

  const btn = 'flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink disabled:opacity-30 disabled:hover:border-line';

  return (
    <div>
      <ul ref={track} className="carousel no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 px-6 sm:-mx-12 sm:scroll-px-12 sm:px-12 lg:-mx-20 lg:scroll-px-20 lg:px-20">
        {items.map((a, i) => (
          <li key={a.slug} className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">
            <Link href={`/actualites/${a.slug}/`} className="story group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-ground-dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {a.src && <img src={a.src} alt="" loading="lazy" decoding="async" className="cover-art absolute inset-0 h-full w-full object-cover" />}
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" aria-hidden="true" />
              <span className="absolute left-4 top-4 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[12px] text-white backdrop-blur-sm">{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
              <span className="absolute inset-x-0 bottom-0 p-6">
                <span className="label-mono block text-white/70">{a.label}</span>
                <span className="mt-3 block text-[22px] font-semibold leading-snug tracking-tight text-balance text-white">{a.title}</span>
                <span className="mt-3 block text-[13px] text-white/60">{a.meta}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-line" aria-hidden="true">
          <span className="absolute inset-y-[-1px] left-0 bg-blue" style={{ width: `${Math.max(8, p * 100)}%` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edge.start} aria-label="Article précédent">←</button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edge.end} aria-label="Article suivant">→</button>
        </div>
      </div>
    </div>
  );
}
