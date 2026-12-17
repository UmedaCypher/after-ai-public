'use client';

import { useState } from 'react';
import type { ExerciseBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { Frame } from './Frame';

type Props = Extract<ExerciseBlock, { t: 'checklist' }>;

/** Exercice à faire dans son propre outil : on coche au fur et à mesure. */
export function Checklist({ title, instructions, items }: Props) {
  const [done, setDone] = useState<boolean[]>(items.map(() => false));
  const n = done.filter(Boolean).length;
  return (
    <Frame kind="Exercice · dans votre outil" title={title} instructions={instructions}>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-line px-4 py-3 text-[15px] text-ink-2">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-ink" checked={done[i]} onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))} />
              <span className={done[i] ? 'text-muted line-through' : ''}><Inline text={it} /></span>
            </label>
          </li>
        ))}
      </ul>
      <p className="label mt-4" aria-live="polite">{n} sur {items.length} {n === items.length ? '· exercice terminé' : ''}</p>
    </Frame>
  );
}
