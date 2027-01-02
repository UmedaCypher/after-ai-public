'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { Figure } from './Figure';

type Props = Extract<VisualBlock, { t: 'timeline' }>;

export function Timeline({ title, caption, events }: Props) {
  const [sel, setSel] = useState(0);
  // Nombre d'échéances passées : connu seulement dans le navigateur, les pages sont générées à l'avance.
  const [past, setPast] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date().toLocaleDateString('sv-SE');
    const n = events.filter((e) => e.date <= now).length;
    setPast(n);
    setSel(Math.min(n, events.length - 1));
  }, [events]);
  const e = events[sel];
  return (
    <Figure title={title} caption={caption}>
      <ol className="vz-time" style={{ '--n': events.length } as CSSProperties}>
        {events.map((x, k) => (
          <li key={x.date} data-past={past !== null && k < past}>
            <button type="button" aria-pressed={k === sel} onClick={() => setSel(k)}>
              <span className="vz-dot" aria-hidden="true" />
              <span><b>{x.when}</b><span className="vz-tlabel">{x.label}</span></span>
            </button>
            {past !== null && k === past - 1 && k < events.length - 1 && <span className="vz-now">Aujourd’hui</span>}
          </li>
        ))}
      </ol>
      <div className="vz-panel" aria-live="polite">
        <div key={sel} className="swap-in">
          <p><strong>{past === null ? e.when : `${sel < past ? 'Depuis le' : 'À partir du'} ${e.when}`}</strong></p>
          <p className="mt-1"><Inline text={e.text} /></p>
        </div>
      </div>
    </Figure>
  );
}
