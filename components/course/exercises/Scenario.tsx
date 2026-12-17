'use client';

import { useState } from 'react';
import type { ExerciseBlock } from '@/lib/courses';
import { Frame } from './Frame';

type Props = Extract<ExerciseBlock, { t: 'scenario' }>;

/** Mise en situation à embranchements : chaque choix montre sa conséquence. */
export function Scenario({ title, start, steps }: Props) {
  const [path, setPath] = useState<{ step: string; choice?: number }[]>([{ step: start }]);
  const current = path[path.length - 1];
  const step = steps[current.step];
  const ended = !step?.choices?.length;
  const good = path.every((p) => p.choice === undefined || steps[p.step].choices?.[p.choice]?.good);

  return (
    <Frame kind="Exercice · mise en situation" title={title}>
      <ol className="space-y-4">
        {path.map((p, i) => {
          const s = steps[p.step];
          const c = p.choice !== undefined ? s.choices?.[p.choice] : undefined;
          return (
            <li key={i} className="space-y-3">
              <p className={`rounded-2xl p-5 text-[15.5px] leading-relaxed ${!s.choices?.length ? (good ? 'bg-blue-soft text-ink' : 'bg-[#fdf3f2] text-ink') : 'bg-steel-50 text-ink'}`}>{s.text}</p>
              {c && (
                <div className="ml-4 border-l-2 border-line pl-4 sm:ml-8">
                  <p className="text-[15px] font-medium text-ink">→ {c.label}</p>
                  <p className={`mt-1 text-[14.5px] ${c.good ? 'text-blue-deep' : 'text-[#b8322a]'}`}>{c.feedback}</p>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {!ended ? (
        <div className="mt-5 grid gap-2">
          {step.choices!.map((c, j) => (
            <button key={j} type="button" onClick={() => setPath((p) => [...p.slice(0, -1), { step: current.step, choice: j }, { step: c.next }])}
              className="min-h-12 rounded-xl border border-line px-4 py-3 text-left text-[15px] text-ink-2 transition-colors hover:border-ink hover:text-ink">
              {c.label}
            </button>
          ))}
        </div>
      ) : (
        <button type="button" className="btn-secondary mt-5" onClick={() => setPath([{ step: start }])}>Recommencer la situation</button>
      )}
    </Frame>
  );
}
