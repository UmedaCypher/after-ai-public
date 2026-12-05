'use client';
import { useEffect, useState } from 'react';

type Who = 'ia' | 'relu' | 'humain';
const rows: { t: string; task: string; who: Who; min: number }[] = [
  { t: '09:05', task: 'Tri des e-mails du matin', who: 'ia', min: 25 },
  { t: '09:40', task: 'Compte rendu du comité', who: 'relu', min: 70 },
  { t: '11:00', task: 'Rendez-vous client', who: 'humain', min: 0 },
  { t: '14:15', task: 'Relances de factures', who: 'ia', min: 35 },
  { t: '15:30', task: 'Arbitrage budget avec la direction', who: 'humain', min: 0 },
  { t: '17:10', task: 'Premier jet du devis', who: 'relu', min: 50 },
];
const tag: Record<Who, { label: string; cls: string }> = {
  ia: { label: 'IA', cls: 'bg-blue text-white' },
  relu: { label: 'IA · relu', cls: 'bg-blue-soft text-blue-deep' },
  humain: { label: 'Humain', cls: 'bg-ink text-white' },
};
const fmt = (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;

/** Illustration vivante : une journée de travail où l'IA prend une partie des tâches. */
export function LiveDay() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(rows.length * 2); return; }
    const id = setInterval(() => setStep((s) => (s >= rows.length * 2 + 4 ? 0 : s + 1)), 650);
    return () => clearInterval(id);
  }, []);
  const shown = Math.min(rows.length, Math.ceil(step / 2));
  const saved = rows.slice(0, Math.floor(step / 2)).reduce((a, r) => a + r.min, 0);
  return (
    <div className="relative rounded-2xl border border-line bg-white/90 p-6 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] backdrop-blur sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="label-mono flex items-center gap-2"><span className="live-dot" />Mardi, en direct</p>
          <p className="mt-2 text-xl font-semibold tracking-tight">La journée de Claire, assistante de direction</p>
        </div>
      </div>
      <ul className="relative mt-6 min-h-[312px]">
        <span className="scanline" aria-hidden="true" />
        {rows.slice(0, shown).map((r, n) => {
          const pending = n === shown - 1 && step % 2 === 1;
          return (
            <li key={r.t} className="live-row flex items-center gap-4 border-b border-line py-3 last:border-0">
              <span className="font-mono text-[12.5px] tabular-nums text-muted">{r.t}</span>
              <span className="flex-1 text-[15px]">{r.task}</span>
              {pending
                ? <span className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[12px] text-muted"><span className="typing" />En cours</span>
                : <span className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${tag[r.who].cls}`}>{tag[r.who].label}</span>}
            </li>
          );
        })}
      </ul>
      <div className="mt-4 flex items-end justify-between rounded-xl bg-steel-50 p-4">
        <span className="label">Temps rendu à Claire</span>
        <span className="font-mono text-2xl tabular-nums tracking-tight text-ink">{fmt(saved)}</span>
      </div>
    </div>
  );
}
