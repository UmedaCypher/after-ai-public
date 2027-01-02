'use client';
import { nb } from '../typo';
import { useState } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Figure, Controls } from './Figure';
import { Affiche } from './Affiche';
import { useSteps } from './useSteps';

type Props = Extract<VisualBlock, { t: 'build' }>;

export function Build({ title, caption, base, parts, resultLabel, result, art }: Props) {
  const s = useSteps(parts.length + 1, (i) => (i === 0 ? 2600 : 3800));
  // Le lecteur peut activer les parties dans l'ordre qu'il veut ; sinon elles suivent la lecture.
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? parts.map((_, k) => k < s.i);
  const toggle = (k: number) => { s.pause(); setOwn(on.map((v, j) => (j === k ? !v : v))); };
  const steps = { ...s, go: (n: number) => { setOwn(null); s.go(n); }, play: (n?: number) => { setOwn(null); s.play(n); } };

  return (
    <Figure innerRef={s.ref} title={title} caption={caption} controls={<Controls s={steps} />}>
      <div className="vz-build">
        <div>
          <p className="vz-side">Votre demande</p>
          <p className="vz-base">{base}</p>
          <ul>
            {parts.map((p, k) => (
              <li key={p.label} data-c={k}>
                <button type="button" aria-pressed={on[k]} onClick={() => toggle(k)}>
                  <span className="vz-switch" aria-hidden="true" />
                  <span><b>{p.label}</b><span className="vz-part">{nb(p.text)}</span></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="vz-side">{resultLabel}</p>
          {art && <Affiche on={on} />}
          <div className="vz-sheet" data-art={art}>
            {result.map((r, k) => (
              <p key={k} data-c={r.part} data-on={on[r.part]}>
                <span key={String(on[r.part])} className="swap-in">{on[r.part] ? nb(r.after) : nb(r.before)}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </Figure>
  );
}
