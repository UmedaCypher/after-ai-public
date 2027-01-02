'use client';
import type { CSSProperties } from 'react';
import type { VisualBlock } from '@/lib/courses';
import { Inline } from '../Inline';
import { nb } from '../typo';
import { Controls, Figure } from './Figure';
import { readingTime, useSteps } from './useSteps';

type Props = Extract<VisualBlock, { t: 'share' }>;

/** Cent points. Un point entamé (3,3 %) est rempli en proportion. */
export function Share({ title, caption, groups, rest }: Props) {
  const s = useSteps(groups.length, (i) => readingTime(groups[i].text));
  return (
    <Figure innerRef={s.ref} title={title} caption={caption} controls={<Controls s={s} unit="Chiffre" />}>
      <div className="vz-share">
        <svg viewBox="0 0 200 200" role="img" aria-label={groups.map((g) => `${g.value.toLocaleString('fr-FR')} % : ${g.label}`).join('. ')}>
          {Array.from({ length: 100 }, (_, n) => {
            const cx = (n % 10) * 20 + 10;
            const cy = Math.floor(n / 10) * 20 + 10;
            return (
              <g key={n}>
                <circle cx={cx} cy={cy} r="7" fill="#d3deF3" />
                {groups.map((g, k) => {
                  const part = Math.min(1, g.value - n);
                  return part > 0 && (
                    <circle key={k} cx={cx} cy={cy} r="7" data-c={k} className="vz-pt" style={{ opacity: k <= s.i ? 1 : 0, transitionDelay: `${n * 8}ms`, clipPath: part < 1 ? `inset(0 ${100 - part * 100}% 0 0)` : undefined } as CSSProperties} />
                  );
                })}
              </g>
            );
          })}
        </svg>
        <ul>
          {groups.map((g, k) => (
            <li key={g.label}>
              <button type="button" data-c={k} aria-pressed={k === s.i} onClick={() => s.go(k)}>
                <b>{g.value.toLocaleString('fr-FR')} %</b><span>{nb(g.label)}</span>
              </button>
            </li>
          ))}
          <li className="vz-rest">{nb(rest)}</li>
        </ul>
      </div>
      <div className="vz-panel" aria-live={s.playing ? 'off' : 'polite'}><p key={s.i} className="swap-in"><Inline text={groups[s.i].text} /></p></div>
    </Figure>
  );
}
