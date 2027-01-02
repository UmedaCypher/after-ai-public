'use client';
import { nb } from '../typo';
import { useState } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Figure } from './Figure';

type Props = Extract<VisualBlock, { t: 'views' }>;

export function Views({ title, caption, labels, notes, lines }: Props) {
  const [v, setV] = useState<0 | 1>(0);
  const layer = (n: 0 | 1) => (
    <div className="vz-layer" data-layer={n} inert={v !== n}>
      {lines.map((l, i) => {
        const parts = l.filter((s) => typeof s === 'string' || (n ? s.b : s.a));
        return parts.length > 0 && <p key={i}>{parts.map((s, j) => (typeof s === 'string' ? nb(s) : <mark key={j}>{nb(n ? s.b : s.a)}</mark>))}</p>;
      })}
    </div>
  );
  return (
    <Figure title={title} caption={caption}>
      <div className="vz-tabs" role="group" aria-label={title}>
        {labels.map((l, n) => <button key={l} type="button" aria-pressed={v === n} onClick={() => setV(n as 0 | 1)}>{l}</button>)}
      </div>
      <div className="vz-views" data-v={v}>{layer(0)}{layer(1)}<span className="vz-scan" aria-hidden="true"><i /></span></div>
      <div className="vz-panel" aria-live="polite"><p key={v} className="swap-in">{nb(notes[v])}</p></div>
    </Figure>
  );
}
