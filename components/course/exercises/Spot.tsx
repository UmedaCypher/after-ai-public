'use client';

import { useState } from 'react';
import type { ExerciseBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { Frame } from './Frame';

type Props = Extract<ExerciseBlock, { t: 'spot' }>;

/** Repérer les passages faux d'un texte. */
export function Spot({ title, label, instructions, segments, lesson }: Props) {
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const errors = segments.filter((s) => s.wrong).length;
  const found = segments.filter((s, i) => s.wrong && picked.has(i)).length;
  const falseAlarms = segments.filter((s, i) => !s.wrong && picked.has(i)).length;
  const toggle = (i: number) => setPicked((p) => { const n = new Set(p); if (n.has(i)) n.delete(i); else n.add(i); return n; });

  return (
    <Frame kind="Exercice · repérer l’erreur" title={title} instructions={instructions}>
      <div className="rounded-2xl border border-line bg-steel-50 p-5 sm:p-6">
        <p className="label-mono">{label ?? 'Réponse de l’assistant'}</p>
        <p className="mt-3 text-[16px] leading-[1.9] text-ink">
          {segments.map((s, i) => {
            const on = picked.has(i);
            const cls = !checked
              ? on ? 'bg-ink text-white' : 'hover:bg-blue-soft'
              : s.wrong ? (on ? 'bg-blue-soft text-ink ring-1 ring-blue' : 'bg-[#fdf3f2] text-ink ring-1 ring-[#e8b4ae]') : on ? 'text-muted line-through' : '';
            return (
              <span key={i}>
                <button type="button" disabled={checked} aria-pressed={on} onClick={() => toggle(i)}
                  className={`rounded-md px-1 py-0.5 text-left transition-colors disabled:cursor-default ${cls}`}>{s.text}</button>{' '}
              </span>
            );
          })}
        </p>
      </div>
      {checked && (
        <ul className="mt-5 space-y-3">
          {segments.map((s, i) => s.wrong && (
            <li key={i} className="rounded-2xl border border-line p-4 text-[15px]">
              <p className="font-medium text-ink">« {s.text} »</p>
              <p className={`mt-1 ${picked.has(i) ? 'text-blue-deep' : 'text-[#b8322a]'}`}>{picked.has(i) ? 'Trouvée. ' : 'Manquée. '}<span className="text-ink-2"><Inline text={s.wrong} /></span></p>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6" aria-live="polite">
        {!checked ? (
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" className="btn-primary disabled:opacity-40" disabled={!picked.size} onClick={() => setChecked(true)}>Vérifier</button>
            <span className="label">{picked.size} phrase{picked.size > 1 ? 's' : ''} sélectionnée{picked.size > 1 ? 's' : ''}</span>
          </div>
        ) : (
          <>
            <p className="text-base"><strong className="font-semibold">{found} erreur{found > 1 ? 's' : ''} sur {errors}</strong>{falseAlarms > 0 && `, et ${falseAlarms} phrase${falseAlarms > 1 ? 's' : ''} juste${falseAlarms > 1 ? 's' : ''} soupçonnée${falseAlarms > 1 ? 's' : ''} à tort`}.</p>
            {lesson && <p className="mt-3 text-[15px] text-ink-2"><Inline text={lesson} /></p>}
            <button type="button" className="btn-secondary mt-5" onClick={() => { setPicked(new Set()); setChecked(false); }}>Recommencer</button>
          </>
        )}
      </div>
    </Frame>
  );
}
