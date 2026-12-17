'use client';

import { useState } from 'react';
import type { ExerciseBlock } from '@/lib/courses';
import { CopyPrompt } from '../CopyPrompt';
import { Frame } from './Frame';

type Props = Extract<ExerciseBlock, { t: 'rewrite' }>;

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Écrire, puis se comparer à une grille et à un modèle. La grille repère les mots-clés ; la personne ajuste elle-même. */
export function Rewrite({ title, instructions, start, criteria, model }: Props) {
  const [text, setText] = useState(start ?? '');
  const [shown, setShown] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>([]);

  function compare() {
    const t = norm(text);
    setTicks(criteria.map((c) => (c.keywords ?? []).some((k) => t.includes(norm(k)))));
    setShown(true);
  }
  const score = ticks.filter(Boolean).length;

  return (
    <Frame kind="Exercice · réécrire" title={title} instructions={instructions}>
      <label className="block text-[15px] font-medium text-ink">
        Votre version
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} className="field mt-2 !h-auto min-h-32 w-full resize-y py-3 leading-relaxed" />
      </label>
      {!shown ? (
        <button type="button" className="btn-primary mt-5 disabled:opacity-40" disabled={text.trim().length < 20 || text.trim() === start?.trim()} onClick={compare}>Comparer à la grille</button>
      ) : (
        <div className="mt-6" aria-live="polite">
          <p className="text-[15px] font-semibold text-ink">Grille · {score} critère{score > 1 ? 's' : ''} sur {criteria.length}</p>
          <p className="mt-1 text-[14px] text-muted">Repérage automatique et indicatif : cochez ou décochez selon ce que dit vraiment votre texte.</p>
          <ul className="mt-4 space-y-2">
            {criteria.map((c, i) => (
              <li key={i}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-2.5 text-[15px] text-ink-2">
                  <input type="checkbox" className="h-4 w-4 accent-ink" checked={!!ticks[i]} onChange={() => setTicks((t) => t.map((v, j) => (j === i ? !v : v)))} />
                  {c.label}
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-6"><CopyPrompt title="Une version possible" text={model} /></div>
          <button type="button" className="btn-secondary mt-2" onClick={() => setShown(false)}>Retravailler ma version</button>
        </div>
      )}
    </Frame>
  );
}
