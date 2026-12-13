'use client';
import type { CSSProperties } from 'react';
import { useInView } from './useInView';

/** Étapes d'un programme : un rail se remplit et allume chaque étape à son tour, la description apparaît. */
export function Programme({ etapes }: { etapes: { t: string; x?: string }[] }) {
  const [ref, on] = useInView<HTMLOListElement>();
  const step = 2.4 / etapes.length;
  return (
    <ol ref={ref} className={`relative self-end ${on ? 'is-on' : ''}`} style={{ '--p': on ? 1 : 0 } as CSSProperties}>
      <span aria-hidden="true" className="absolute bottom-6 left-[15px] top-6 w-px bg-line" />
      <span aria-hidden="true" className="prog-rail absolute bottom-6 left-[15px] top-6 w-px bg-ink" />
      {etapes.map((e, i) => (
        <li key={e.t} className="prog-step relative flex gap-5 py-3.5" style={{ '--d': `${i * step}s` } as CSSProperties}>
          <span className="prog-n relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-white font-mono text-[12.5px]">0{i + 1}</span>
          <span className="pt-1">
            <span className="block text-lg leading-snug">{e.t}</span>
            {e.x && <span className="prog-x mt-1 block text-[15px] leading-relaxed text-ink-2">{e.x}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
