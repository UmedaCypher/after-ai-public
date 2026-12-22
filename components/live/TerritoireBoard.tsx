'use client';
import { useEffect, useState } from 'react';

/** Illustration vivante du programme territorial : un tableau de bord qui avance sur trois mois. Exemple fictif. */
const steps = ['Diagnostic', 'Sensibilisation', 'Académie', 'Entreprises', 'Bilan'];
const contour = 'M30 46C46 20 92 14 124 22S206 14 238 36s54 40 46 72-22 62-62 72-68-2-104 6-76-4-94-34S16 70 30 46Z';
const communes = [[48, 60], [110, 40], [160, 92], [92, 120], [210, 58], [236, 128], [140, 150], [58, 150], [190, 170], [260, 86]] as const;

function useTick(max: number, ms: number) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setT(max); return; }
    const id = setInterval(() => setT((x) => (x >= max + 6 ? 0 : x + 1)), ms);
    return () => clearInterval(id);
  }, [max, ms]);
  return Math.min(t, max);
}

export function TerritoireBoard() {
  const t = useTick(30, 260); // 30 pas = 3 mois
  const p = t / 30;
  const step = Math.min(steps.length - 1, Math.floor(p * steps.length));
  const reached = Math.round(p * communes.length);
  const kpis = [
    ['Habitants sensibilisés', Math.round(p * 640)],
    ['Accès Académie utilisés', `${Math.round(p * 100)} / 100`],
    ['Entreprises accompagnées', Math.round(p * 24)],
  ] as const;
  return (
    <div className="relative rounded-2xl border border-line bg-white p-5 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] sm:p-6">
      <div className="flex items-center justify-between">
        <p className="label-mono flex items-center gap-2"><span className="live-dot" />Communauté de communes · programme</p>
        <p className="label-mono">exemple</p>
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_170px]">
        <svg viewBox="0 0 300 200" className="w-full rounded-xl bg-steel-50" role="img" aria-label="Carte d'exemple : les communes rejointes par le programme s'allument.">
          <defs>
            <linearGradient id="tb-trait" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1482d3" /><stop offset=".52" stopColor="#2843de" /><stop offset="1" stopColor="#6528cd" /></linearGradient>
            <linearGradient id="tb-fond" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#dfe5ff" /></linearGradient>
          </defs>
          <path d={contour} fill="url(#tb-fond)" stroke="url(#tb-trait)" strokeWidth="1.5" />
          {[0.87, 0.74, 0.61, 0.48, 0.35, 0.22].map((k) => (
            <path key={k} d={contour} fill="none" stroke="url(#tb-trait)" strokeOpacity={0.55 - k * 0.32} strokeWidth="1.1" vectorEffect="non-scaling-stroke" transform={`translate(${(1 - k) * 178} ${(1 - k) * 84}) scale(${k})`} />
          ))}
          {communes.map(([x, y], i) => (
            <g key={i}>
              {i < reached && <circle cx={x} cy={y} r="13" fill="rgb(72 104 240 / .18)" />}
              <circle cx={x} cy={y} r={i < reached ? 5 : 3.5} fill={i < reached ? '#2843de' : '#a9bbde'} stroke="#fff" strokeWidth={1.5} style={{ transition: 'all .4s' }} />
            </g>
          ))}
        </svg>
        <ul className="grid gap-3">
          {kpis.map(([k, v]) => (
            <li key={k} className="rounded-lg border border-line px-3 py-2">
              <p className="text-[12px] text-muted">{k}</p>
              <p className="font-mono text-lg font-medium tabular-nums">{v}</p>
            </li>
          ))}
        </ul>
      </div>
      <ol className="mt-5 grid grid-cols-5 gap-1.5">
        {steps.map((s, n) => (
          <li key={s}>
            <span className="block h-1.5 overflow-hidden rounded-full bg-steel-100">
              <span className={`block h-full rounded-full ${n < step ? 'bg-ink' : n === step ? 'bg-spectre' : ''}`} style={{ width: n < step ? '100%' : n === step ? `${(p * steps.length - n) * 100}%` : '0%' }} />
            </span>
            <span className={`mt-1.5 block truncate text-[11.5px] ${n <= step ? 'text-ink' : 'text-muted'}`}>{s}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 font-mono text-[12px] text-muted">Mois {Math.min(3, Math.floor(p * 3) + 1)} sur 3</p>
    </div>
  );
}
