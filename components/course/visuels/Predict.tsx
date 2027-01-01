'use client';
import { nb } from '../typo';
import { useEffect, useRef, useState } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Figure } from './Figure';

type Props = Extract<VisualBlock, { t: 'predict' }>;

export function Predict({ title, caption, start, tree, end }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [words, setWords] = useState<string[]>([]);
  const [at, setAt] = useState<string | undefined>('debut');
  const [auto, setAuto] = useState(false);
  const started = useRef(false);
  const options = at ? tree[at] : [];
  const best = options.reduce((m, o, i) => (o.p > options[m].p ? i : m), 0);

  const choose = (i: number) => { const o = options[i]; setWords((w) => [...w, o.w]); setAt(o.next); };

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { setAuto(false); return; }
      if (!started.current) { started.current = true; setAuto(true); }
    }, { rootMargin: '-35% 0px -35% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    if (!at) { setAuto(false); return; }
    const t = setTimeout(() => choose(best), 2400);
    return () => clearTimeout(t);
  });

  const reset = () => { started.current = true; setWords([]); setAt('debut'); };

  return (
    <Figure innerRef={ref} title={title} caption={caption} dark controls={
      <div className="vz-controls">
        {auto
          ? <button type="button" onClick={() => setAuto(false)}>Pause</button>
          : at && <button type="button" onClick={() => { started.current = true; setAuto(true); }}>Laisser l’IA continuer</button>}
        {words.length > 0 && <button type="button" onClick={() => { reset(); setAuto(false); }}>Recommencer et choisir moi-même</button>}
      </div>
    }>
      <p className="vz-sentence" aria-live={auto ? 'off' : 'polite'}>
        {start}{words.map((w, i) => <span key={`${i}${w}`}> <b className="swap-in">{w}</b></span>)}
        {at ? <i className="vz-caret" aria-hidden="true" /> : '.'}
      </p>
      <div className="vz-options">
        {at ? (
          <ul key={at}>
            {options.map((o, i) => (
              <li key={o.w}>
                <button type="button" onClick={() => { started.current = true; setAuto(false); choose(i); }} data-best={i === best}>
                  <span>{o.w}</span>
                  <span className="vz-bar" aria-hidden="true"><i style={{ width: `${o.p}%`, animationDelay: `${i * 70}ms` }} /></span>
                  <span className="vz-pct">{o.p} %</span>
                </button>
              </li>
            ))}
          </ul>
        ) : <p className="vz-end swap-in">{nb(end)}</p>}
      </div>
    </Figure>
  );
}
