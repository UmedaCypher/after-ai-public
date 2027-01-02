'use client';
import { useEffect, useRef } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { Controls, Figure } from './Figure';
import { readingTime, useSteps } from './useSteps';

type Props = Extract<VisualBlock, { t: 'sheet' }>;

const col = (c: number) => String.fromCharCode(65 + c);

export function Sheet({ title, caption, rows, formulas }: Props) {
  const s = useSteps(formulas.length, (i) => readingTime(formulas[i].text + formulas[i].formula));
  const cur = formulas[s.i];
  // Sur téléphone, seule la colonne calculée du moment s'ajoute aux données.
  const extra = (c: number) => formulas.some((f) => f.at[0] === col(c) && rows.slice(1).every((r) => !r[c])) && cur.at[0] !== col(c);
  // Sur téléphone le tableau défile : la cellule du résultat reste toujours visible.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    const td = el?.querySelector<HTMLElement>('[data-at=true]');
    if (el && td) el.scrollLeft = Math.max(0, td.offsetLeft + td.offsetWidth - el.clientWidth);
  }, [s.i]);
  return (
    <Figure innerRef={s.ref} title={title} caption={caption} controls={<Controls s={s} unit="Calcul" />}>
      <div className="vz-tabs" data-n={formulas.length} role="group" aria-label="Calculs">
        {formulas.map((f, k) => <button key={f.label} type="button" aria-pressed={k === s.i} onClick={() => s.go(k)}>{f.label}</button>)}
      </div>
      <div className="vz-grid">
        <p className="vz-fx"><b>{cur.at}</b><code key={s.i} className="swap-in">{cur.formula}</code></p>
        <div ref={box} className="vz-scroll" tabIndex={0} role="region" aria-label={title}>
          <table>
            <thead><tr><td />{rows[0].map((_, c) => <th key={c} scope="col" data-extra={extra(c)}>{col(c)}</th>)}</tr></thead>
            <tbody>
              {rows.map((r, n) => (
                <tr key={n}>
                  <th scope="row">{n + 1}</th>
                  {r.map((v, c) => {
                    const id = col(c) + (n + 1);
                    const done = formulas.findIndex((f) => f.at === id);
                    return <td key={c} data-used={cur.cells.includes(id)} data-at={cur.at === id} data-num={c > 0} data-extra={extra(c)}>{done >= 0 && done <= s.i ? <span className="swap-in">{formulas[done].result}</span> : v}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="vz-panel" aria-live={s.playing ? 'off' : 'polite'}><p key={s.i} className="swap-in"><Inline text={cur.text} /></p></div>
    </Figure>
  );
}
