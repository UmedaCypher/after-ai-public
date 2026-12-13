'use client';
import type { CSSProperties } from 'react';
import { useInView } from './useInView';

const COLS = 16, ROWS = 6, N = COLS * ROWS;
// Quelques points mis en relief, répartis sans motif apparent
const HI = new Set([5, 19, 30, 44, 51, 63, 72, 86, 93]);

/** Une foule de points qui s'allument un à un, dans le désordre : « chacun », pas seulement quelques-uns. */
export function Foule({ className = '' }: { className?: string }) {
  const [ref, on] = useInView<HTMLDivElement>(0.5);
  return (
    <div ref={ref} aria-hidden="true" className={`grid w-max gap-2.5 sm:gap-4 ${on ? 'is-on' : ''} ${className}`} style={{ gridTemplateColumns: `repeat(${COLS}, 0.625rem)` }}>
      {Array.from({ length: N }, (_, i) => (
        <span key={i} className={`foule-dot h-2.5 w-2.5 rounded-full bg-steel-200 ${HI.has(i) ? 'hi' : ''}`} style={{ '--d': `${((i * 37) % N) * 22}ms` } as CSSProperties} />
      ))}
    </div>
  );
}
