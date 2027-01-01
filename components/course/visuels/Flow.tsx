'use client';
import { nb } from '../typo';
import type { CSSProperties } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { Controls, Figure } from './Figure';
import { FlowIcon } from './icons';
import { readingTime, useSteps } from './useSteps';

type Props = Extract<VisualBlock, { t: 'flow' }>;

export function Flow({ title, caption, nodes, steps, loop }: Props) {
  const s = useSteps(steps.length, (i) => readingTime(steps[i].text + (steps[i].sample ?? '')), (i) => !!steps[i].gate);
  const step = steps[s.i];
  const from = steps[s.i - 1]?.at;
  const back = from !== undefined && step.at < from;
  // Un nœud est « passé » dès qu'il a été atteint, même si une boucle ramène en arrière.
  const reached = Math.max(...steps.slice(0, s.i + 1).map((x) => x.at));

  return (
    <Figure innerRef={s.ref} title={title} caption={caption} controls={<Controls s={s} />}>
      <ol className="vz-flow" style={{ '--n': nodes.length } as CSSProperties}>
        {nodes.map((n, k) => {
          const first = steps.findIndex((x) => x.at === k);
          return (
            <li key={n.label} style={{ '--k': k + 1 } as CSSProperties}
              data-state={k === step.at ? 'on' : k <= reached ? 'past' : 'next'} data-kind={n.kind}>
              {k < nodes.length - 1 && <span className="vz-wire" data-fill={k < reached} aria-hidden="true"><i /></span>}
              <button type="button" onClick={() => s.go(first)} disabled={first < 0} aria-current={k === step.at ? 'step' : undefined}>
                <span className="vz-node"><FlowIcon name={n.icon} /></span>
                <span className="vz-label">{n.label}</span>
              </button>
            </li>
          );
        })}
        {loop && (
          <li className="vz-loop" data-on={back} style={{ '--a': loop.to + 1, '--b': loop.from + 2, '--span': loop.from - loop.to + 1 } as CSSProperties}>
            <span>{loop.label}</span>
          </li>
        )}
      </ol>
      <div className="vz-panel" aria-live={s.playing ? 'off' : 'polite'}>
        <div key={s.i} className="swap-in">
          <p><Inline text={step.text} /></p>
          {step.sample && <p className="vz-sample">{nb(step.sample)}</p>}
          {step.gate && (
            <button type="button" className="btn-primary mt-4" onClick={() => (s.i < s.last ? s.play(s.i + 1) : s.play(0))}>{step.gate}</button>
          )}
        </div>
      </div>
    </Figure>
  );
}
