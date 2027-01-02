'use client';
import type { CSSProperties } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { nb } from '../typo';
import { Controls, Figure } from './Figure';
import { readingTime, useSteps } from './useSteps';

type Props = Extract<VisualBlock, { t: 'bars' }>;

export function Bars({ title, caption, max, line, items }: Props) {
  const s = useSteps(items.length, (i) => readingTime(items[i].text));
  return (
    <Figure innerRef={s.ref} title={title} caption={caption} controls={<Controls s={s} unit="Barre" />}>
      <div className="vz-bars" style={line && { '--line': line.value / max } as CSSProperties}>
        {line && <p className="vz-linelabel">{nb(line.label)}</p>}
        <ul>
          {items.map((x, k) => (
            <li key={x.label}>
              <button type="button" aria-pressed={k === s.i} onClick={() => s.go(k)}>
                <span className="vz-blabel">{nb(x.label)}<b>{nb(x.display)}</b></span>
                <span className="vz-track"><i data-over={line && x.value >= line.value} data-wait={k > s.i} style={{ '--v': x.value / max } as CSSProperties} /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="vz-panel" aria-live={s.playing ? 'off' : 'polite'}><p key={s.i} className="swap-in"><Inline text={items[s.i].text} /></p></div>
    </Figure>
  );
}
