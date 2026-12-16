'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import type { MetierLite } from './MetierEclipse';

const annees = ['2026', '2027', '2028', '2029', '2030'];

/**
 * La ligne d'horizon d'un métier : en avançant dans le temps, les tâches exposées
 * passent sous l'horizon, les tâches préservées et les compétences à acquérir montent.
 */
export function MetierHorizon({ metiers }: { metiers: (MetierLite & { skills: string[] })[] }) {
  const [i, setI] = useState(0);
  const [y, setY] = useState(2);
  const id = useId();
  const m = metiers[i];
  const t = y / (annees.length - 1);
  const montent = [...m.preserved.slice(0, 3), ...m.skills.slice(0, 2)];

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[17rem_1fr]">
      <div>
        <p id={`${id}-l`} className="text-[15px] font-medium">Choisissez un métier</p>
        <ul role="listbox" aria-labelledby={`${id}-l`} className="mt-4 border-t border-encre/12">
          {metiers.map((x, k) => (
            <li key={x.slug} role="option" aria-selected={k === i}>
              <button onClick={() => setI(k)} className={`flex h-12 w-full items-center justify-between border-b border-encre/12 text-left text-[15px] transition-colors ${k === i ? 'font-medium text-encre' : 'text-encre-2 hover:text-encre'}`}>
                {x.title}
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full transition-colors ${k === i ? 'bg-braise' : 'bg-transparent'}`} />
              </button>
            </li>
          ))}
        </ul>
        <label htmlFor={`${id}-r`} className="mt-10 block text-[15px] font-medium">Avancer dans le temps</label>
        <input id={`${id}-r`} type="range" min={0} max={annees.length - 1} step={1} value={y} onChange={(e) => setY(Number(e.target.value))} aria-valuetext={annees[y]} className="range-soleil mt-1 text-encre" />
        <p className="flex justify-between text-[13px] tabular-nums text-encre-2">{annees.map((a, k) => <span key={a} className={k === y ? 'font-medium text-encre' : ''}>{a}</span>)}</p>
      </div>

      <div className="relative overflow-hidden rounded-[28px] bg-nuit text-white">
        {/* Ciel en strates : il se réchauffe à mesure qu'on avance */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2">
          {['#161026', '#2b1d45', '#5b3563', '#a2577a', '#e0705a'].map((c, k) => (
            <span key={c} className="block h-1/5 transition-opacity duration-700" style={{ background: c, opacity: k < 2 ? 1 : 0.35 + t * 0.65 }} />
          ))}
        </div>
        <div aria-hidden="true" className="absolute left-[84%] top-1/2 hidden h-28 w-28 rounded-full sm:block sm:h-36 sm:w-36 bg-[radial-gradient(circle_at_50%_40%,#fff4dc,#ffc861_45%,#ff4f1a)] transition-transform duration-700 ease-out" style={{ transform: `translate(-50%, ${-50 - t * 30}%)` }} />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-nuit" />
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-lueur/60" />

        <div className="relative grid min-h-[34rem] grid-rows-2">
          <div className="flex flex-col justify-end p-6 pb-5 sm:p-10 sm:pb-6 sm:pr-[22%]">
            <p className="text-[13px] font-medium text-lueur">Ce qui monte</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {montent.map((x, k) => {
                const on = t >= k * 0.18;
                return (
                  <li key={x} className={`rounded-full px-3.5 py-2 text-[14px] font-medium transition-[background-color,color,transform] duration-500 ${on ? 'bg-sable text-encre' : 'border border-white/30 bg-nuit/45 text-white/85'}`} style={{ transform: `translateY(${on ? 0 : 6}px)` }}>{x}</li>
                );
              })}
            </ul>
          </div>
          <div className="p-6 pt-5 sm:p-10 sm:pt-6">
            <p className="text-[13px] font-medium text-brume-2">Ce qui passe sous l&apos;horizon</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {m.exposed.map((x, k) => {
                const gone = t > (k + 1) / (m.exposed.length + 1);
                return (
                  <li key={x} className={`rounded-full border px-3.5 py-2 text-[14px] transition-[opacity,transform,border-color] duration-500 ${gone ? 'border-white/10 text-brume-2' : 'border-white/30 text-white'}`} style={{ opacity: gone ? 0.55 : 1, transform: `translateY(${gone ? 8 : 0}px)` }}>
                    {x}{gone && <span className="sr-only"> (automatisée d’ici {annees[y]})</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="relative flex flex-col gap-2 border-t border-white/10 px-6 py-4 text-[13px] text-brume-2 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>D&apos;après la fiche métier de l&apos;Observatoire. Rythme indicatif.</p>
          <Link href={`/carriere/metiers/${m.slug}/`} className="font-medium text-white hover:text-or">Voir la fiche complète →</Link>
        </div>
      </div>
    </div>
  );
}
