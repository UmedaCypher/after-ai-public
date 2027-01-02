'use client';
import type { VisualBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { Controls, Figure } from './Figure';
import { readingTime, useSteps } from './useSteps';

type Props = Extract<VisualBlock, { t: 'matrix' }>;

export function Matrix({ title, caption, x, y, zones, points, filter }: Props) {
  const s = useSteps(points.length, (i) => readingTime(points[i].text));
  const cur = points[s.i];
  const placed = cur.x !== undefined && cur.y !== undefined;
  const zone = placed ? (cur.y! >= 50 ? 0 : 2) + (cur.x! >= 50 ? 1 : 0) : -1;
  const dot = (p: Props['points'][number], k: number) => (
    <button key={p.label} type="button" aria-label={p.label} aria-pressed={k === s.i} onClick={() => s.go(k)}
      style={p.x === undefined ? undefined : { left: `${p.x}%`, bottom: `${p.y}%` }}>{k + 1}</button>
  );
  return (
    <Figure innerRef={s.ref} title={title} caption={caption} controls={<Controls s={s} unit="Exemple" />}>
      {filter && <div className="vz-filter" data-on={!placed}><span>{filter}</span>{points.map((p, k) => p.x === undefined && dot(p, k))}</div>}
      <div className="vz-matrix">
        <span className="vz-y">{y}</span>
        <div className="vz-plane">
          {zones.map((z, k) => <span key={k} data-on={k === zone}>{z}</span>)}
          {points.map((p, k) => p.x !== undefined && dot(p, k))}
        </div>
        <span className="vz-x">{x}</span>
      </div>
      <div className="vz-panel" aria-live={s.playing ? 'off' : 'polite'}>
        <div key={s.i} className="swap-in"><p><strong>{s.i + 1}. {cur.label}</strong></p><p className="mt-1"><Inline text={cur.text} /></p></div>
      </div>
    </Figure>
  );
}
