'use client';

import { useState } from 'react';
import type { ExerciseBlock } from '@/lib/courses';
import { Frame } from './Frame';

type Props = Extract<ExerciseBlock, { t: 'sort' }>;

/** Ranger des cartes dans des colonnes. Au toucher plutôt qu'au glisser : fiable au clavier et sur téléphone. */
export function Sort({ title, instructions, columns, items }: Props) {
  const [placed, setPlaced] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const score = items.reduce((s, it, i) => s + (placed[i] === it.col ? 1 : 0), 0);
  const complete = Object.keys(placed).length === items.length;

  return (
    <Frame kind="Exercice · classer" title={title} instructions={instructions}>
      <ul className="space-y-3">
        {items.map((it, i) => {
          const right = checked && placed[i] === it.col;
          const wrong = checked && placed[i] !== it.col;
          return (
            <li key={i} className={`rounded-2xl border p-4 transition-colors ${right ? 'border-blue bg-blue-soft/60' : wrong ? 'border-[#e8b4ae] bg-[#fdf3f2]' : 'border-line'}`}>
              <p className="text-[15px] font-medium text-ink">{it.text}</p>
              <div role="radiogroup" aria-label={`Ranger : ${it.text}`} className="mt-3 flex flex-wrap gap-2">
                {columns.map((c, j) => (
                  <button key={j} type="button" role="radio" aria-checked={placed[i] === j} disabled={checked}
                    onClick={() => setPlaced((p) => ({ ...p, [i]: j }))}
                    className={`min-h-10 rounded-full border px-4 text-[14px] transition-colors ${placed[i] === j ? 'border-ink bg-ink text-white' : 'border-line-strong text-ink-2 hover:border-ink'} disabled:cursor-default`}>
                    {c}
                  </button>
                ))}
              </div>
              {checked && <p className={`mt-3 text-[14.5px] ${right ? 'text-blue-deep' : 'text-[#b8322a]'}`}>{right ? 'Juste. ' : `Plutôt « ${columns[it.col]} ». `}<span className="text-ink-2">{it.why}</span></p>}
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-4" aria-live="polite">
        {!checked
          ? <button type="button" className="btn-primary disabled:opacity-40" disabled={!complete} onClick={() => setChecked(true)}>Vérifier</button>
          : <><p className="text-base"><strong className="font-semibold">{score} sur {items.length}.</strong> {score === items.length ? 'Parfait.' : 'Lisez les explications.'}</p>
              <button type="button" className="btn-secondary" onClick={() => { setPlaced({}); setChecked(false); }}>Recommencer</button></>}
      </div>
    </Frame>
  );
}
