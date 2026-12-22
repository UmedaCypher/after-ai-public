'use client';
import { useEffect, useState } from 'react';

const options = [
  'Écris un e-mail de relance.',
  'Tu es assistante dans une PME. Rédige une relance courtoise pour une facture de 1 200 € en retard de 15 jours, en 5 lignes.',
  'Relance client facture.',
];

/** Un module de l'Académie qui se joue tout seul : survol, choix, correction, progression. */
export function MiniLesson() {
  const [s, setS] = useState(0); // 0..7
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setS(5); return; }
    const id = setInterval(() => setS((n) => (n + 1) % 8), 1100);
    return () => clearInterval(id);
  }, []);
  const hover = s === 1 ? 0 : s === 2 || s === 3 ? 1 : -1;
  const chosen = s >= 4 ? 1 : -1;
  const progress = s >= 5 ? 60 : 40;
  return (
    <div className="relative rounded-2xl border border-line bg-white/90 p-6 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] backdrop-blur sm:p-7">
      <div className="flex items-center justify-between">
        <p className="label-mono">Module 2 sur 5 · Écrire une bonne demande</p>
        <span className="font-mono text-[12.5px] tabular-nums text-muted">{progress} %</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-steel-100">
        <div className="h-full rounded-full bg-spectre transition-[width] duration-700" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-7 text-xl font-semibold tracking-tight">Quelle demande donnera la meilleure réponse ?</p>
      <ul className="mt-5 space-y-2.5">
        {options.map((o, n) => {
          const isChosen = chosen === n;
          return (
            <li key={n} className={`relative rounded-xl border px-4 py-3 text-[14.5px] leading-snug transition-colors duration-300 ${isChosen ? 'border-blue bg-blue-ice text-ink' : hover === n ? 'border-line-strong bg-steel-50' : 'border-line'}`}>
              <span className="mr-2 font-mono text-[12.5px] text-muted">{String.fromCharCode(65 + n)}</span>{o}
              {(hover === n || (isChosen && s === 4)) && (
                <svg width="18" height="18" viewBox="0 0 18 18" className={`absolute -bottom-2 right-8 drop-shadow ${s === 3 ? 'scale-90' : ''} transition-transform`} aria-hidden="true">
                  <path d="M3 2l11 6.5-5 1.2L6.8 15z" fill="#091734" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          );
        })}
      </ul>
      <div className={`mt-5 flex items-start gap-3 rounded-xl bg-ground-dark p-4 text-[14px] text-steel-300 transition-all duration-500 ${s >= 5 ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue text-[11px] text-white">✓</span>
        <span><strong className="text-white">Bonne réponse.</strong> Un rôle, un contexte, un format : l&apos;IA sait exactement quoi produire.</span>
      </div>
    </div>
  );
}
