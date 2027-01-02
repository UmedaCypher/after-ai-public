'use client';
import type { CSSProperties } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { nb } from '../typo';
import { Controls, Figure } from './Figure';
import { readingTime, useSteps } from './useSteps';

type Props = Extract<VisualBlock, { t: 'levels' }>;

export function Levels({ title, caption, shape, items }: Props) {
  const s = useSteps(items.length, (i) => readingTime(items[i].text + (items[i].sample ?? '')));
  const cur = items[s.i];
  return (
    <Figure innerRef={s.ref} title={title} caption={caption} controls={<Controls s={s} unit="Niveau" />}>
      <ol className="vz-levels" data-shape={shape}>
        {items.map((x, k) => (
          <li key={x.label} style={{ '--w': `${shape === 'pyramide' ? 52 + (48 * k) / (items.length - 1) : 100}%`, '--k': k } as CSSProperties}>
            <button type="button" aria-pressed={k === s.i} onClick={() => s.go(k)}>{x.label}</button>
          </li>
        ))}
      </ol>
      <div className="vz-panel" aria-live={s.playing ? 'off' : 'polite'}>
        <div key={s.i} className="swap-in">
          <p><strong>{cur.label}</strong></p>
          <p className="mt-1"><Inline text={cur.text} /></p>
          {cur.sample && <p className="vz-sample">{nb(cur.sample)}</p>}
        </div>
      </div>
    </Figure>
  );
}
