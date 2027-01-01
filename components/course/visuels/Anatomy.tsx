'use client';
import { nb } from '../typo';
import type { VisualBlock } from '@/lib/courses';
import { Controls, Figure } from './Figure';
import { readingTime, useSteps } from './useSteps';

type Props = Extract<VisualBlock, { t: 'anatomy' }>;

export function Anatomy({ title, caption, segments }: Props) {
  const notes = segments.filter((x) => x.note);
  const s = useSteps(notes.length, (i) => readingTime(notes[i].note!));
  const cur = notes[s.i];
  return (
    <Figure innerRef={s.ref} title={title} caption={caption} controls={<Controls s={s} unit="Passage" />}>
      <p className="vz-anatomy">
        {segments.map((x, i) => {
          const k = notes.indexOf(x);
          return k < 0 ? <span key={i}>{nb(x.text)} </span>
            : <span key={i}><button type="button" aria-pressed={k === s.i} onClick={() => s.go(k)}>{nb(x.text)}</button> </span>;
        })}
      </p>
      <div className="vz-panel" aria-live={s.playing ? 'off' : 'polite'}>
        <div key={s.i} className="swap-in"><p><strong>{cur.label}</strong></p><p className="mt-1">{nb(cur.note!)}</p></div>
      </div>
    </Figure>
  );
}
