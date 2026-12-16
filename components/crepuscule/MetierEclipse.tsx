'use client';

import Link from 'next/link';
import { useId, useState } from 'react';

export interface MetierLite { slug: string; title: string; exposed: string[]; preserved: string[] }

/** Petit disque : soleil braise, lune qui avance avec le curseur. */
function Disque({ v }: { v: number }) {
  const off = 34 - (v / 100) * 34;
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 shrink-0" aria-hidden="true">
      <defs>
        <radialGradient id="dq-sun" cx="45%" cy="45%" r="60%">
          <stop offset="0" stopColor="#fff7ea" />
          <stop offset="0.7" stopColor="#ff8a4a" />
          <stop offset="1" stopColor="#ff4f1a" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r={30 + (v / 100) * 14} fill="#ff4f1a" opacity={(v / 100) * 0.18} />
      <circle cx="60" cy="60" r="30" fill="url(#dq-sun)" />
      <circle cx={60 + off} cy={60 - off * 0.25} r="30.5" fill="#1a1222" />
    </svg>
  );
}

/**
 * Démonstration sur de vraies fiches : le visiteur fait passer l'IA sur un métier.
 * Les tâches exposées s'éclipsent une à une, les tâches préservées ressortent.
 */
export function MetierEclipse({ metiers }: { metiers: MetierLite[] }) {
  const [i, setI] = useState(0);
  const [v, setV] = useState(65);
  const id = useId();
  const m = metiers[i];
  const n = m.exposed.length;
  const covered = (k: number) => v >= ((k + 1) / (n + 1)) * 100;
  const lit = v > 15;

  return (
    <div className="mt-14">
      <div role="tablist" aria-label="Choisir un métier" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {metiers.map((x, k) => (
          <button
            key={x.slug}
            role="tab"
            aria-selected={k === i}
            aria-controls={`${id}-panel`}
            onClick={() => setI(k)}
            className={`h-11 shrink-0 rounded-full border px-5 text-[15px] font-medium transition-colors ${k === i ? 'border-encre bg-encre text-sable' : 'border-encre/15 text-encre-2 hover:border-encre/40 hover:text-encre'}`}
          >
            {x.title}
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" className="mt-8 overflow-hidden rounded-[28px] border border-encre/10 bg-white">
        <div className="flex flex-col gap-6 border-b border-encre/10 p-6 sm:flex-row sm:items-center sm:gap-10 sm:p-10">
          <Disque v={v} />
          <div className="flex-1">
            <label htmlFor={`${id}-range`} className="text-[15px] font-medium text-encre">Faites passer l&apos;IA sur ce métier</label>
            <input
              id={`${id}-range`}
              type="range"
              min={0}
              max={100}
              value={v}
              onChange={(e) => setV(Number(e.target.value))}
              aria-valuetext={`${v} %`}
              className="range-soleil mt-2 text-encre"
            />
            <p className="mt-1 flex justify-between text-[13px] text-encre-2"><span>Aujourd&apos;hui</span><span>Demain</span></p>
          </div>
        </div>

        <div className="grid md:grid-cols-2">
          <div className="border-b border-encre/10 p-6 sm:p-10 md:border-b-0 md:border-r">
            <h3 className="text-lg font-semibold tracking-tight">Ce que l&apos;IA prend en charge</h3>
            <ul className="mt-6 space-y-2.5">
              {m.exposed.map((t, k) => {
                const c = covered(k);
                return (
                  <li key={t} className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-[15px] transition-[background-color,color] duration-500 ${c ? 'bg-encre text-brume-2' : 'bg-sable text-encre'}`}>
                    <span aria-hidden="true" className="relative h-4 w-4 shrink-0 overflow-hidden rounded-full bg-braise">
                      <span className={`absolute inset-0 rounded-full bg-encre transition-transform duration-500 ease-out ${c ? 'translate-x-0' : 'translate-x-[18px]'}`} />
                    </span>
                    <span className={c ? 'line-through decoration-white/25' : ''}>{t}</span>
                    {c && <span className="sr-only">(automatisée)</span>}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="p-6 sm:p-10">
            <h3 className="text-lg font-semibold tracking-tight">Ce qui reste à vous, et prend de la valeur</h3>
            <ul className="mt-6 space-y-2.5">
              {m.preserved.map((t, k) => {
                const on = lit && v >= 20 + k * 15;
                return (
                  <li key={t} className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-[15px] font-medium transition-[border-color,box-shadow] duration-500 ${on ? 'border-braise/60 shadow-[0_10px_30px_-16px_rgb(255_79_26/0.6)]' : 'border-encre/10'}`}>
                    <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-500 ${on ? 'bg-braise' : 'bg-encre/15'}`} />
                    {t}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-encre/10 px-6 py-5 text-[14px] text-encre-2 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>Source : fiche métier de l&apos;Observatoire. Indicatif, ne prédit pas la disparition d&apos;un métier.</p>
          <Link href={`/carriere/metiers/${m.slug}/`} className="link shrink-0 text-encre">Voir la fiche {m.title.toLowerCase()} →</Link>
        </div>
      </div>
    </div>
  );
}
