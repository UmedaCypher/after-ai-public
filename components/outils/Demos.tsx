'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Trois démos qui se jouent seules, une par outil de /outils/ : on voit l'outil fonctionner avant de cliquer.
 * Elles ne tournent que visibles à l'écran, et s'arrêtent sur leur état final en mouvement réduit.
 */
function useLoop(steps: number, ms: number, final: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setS(final); return; }
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(() => setS((n) => (n + 1) % steps), ms);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(id); };
  }, [steps, ms, final]);
  return [ref, s] as const;
}

const frame = 'relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] sm:p-7';

/* 01 · Diagnostic métier : la semaine se trie tâche par tâche, puis le verdict tombe. */
const taches = [
  { t: 'Répondre aux e-mails clients', h: 6, ia: true },
  { t: 'Saisir les factures', h: 4, ia: true },
  { t: 'Rendez-vous clients', h: 8, ia: false },
  { t: 'Préparer les comptes rendus', h: 3, ia: true },
  { t: 'Gérer les imprévus', h: 5, ia: false },
];

export function DemoDiagnostic() {
  const [ref, s] = useLoop(9, 900, 7); // 0 : vide ; 1-5 : tri ; 6-8 : verdict
  const tri = Math.min(s, taches.length);
  const heures = taches.slice(0, tri).filter((t) => t.ia).reduce((a, t) => a + t.h, 0);
  return (
    <div ref={ref} className={frame} aria-hidden="true">
      <div className="flex items-center justify-between">
        <p className="label-mono">Votre semaine · Assistante commerciale</p>
        <span className="font-mono text-[12px] tabular-nums text-muted">{tri}/{taches.length}</span>
      </div>
      <ul className="mt-6 space-y-2">
        {taches.map((t, i) => {
          const done = i < tri;
          const cur = i === tri && s < taches.length;
          return (
            <li key={t.t} className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 text-[14px] transition-colors duration-300 ${cur ? 'border-line-strong bg-steel-50' : 'border-line'}`}>
              <span className="flex-1">{t.t}</span>
              <span className="font-mono text-[12px] tabular-nums text-muted">{t.h} h</span>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-center sm:w-[7.5rem] text-[11.5px] font-medium transition-all duration-300 ${done ? 'opacity-100' : 'scale-90 opacity-0'} ${t.ia ? 'bg-blue-soft text-blue-deep' : 'bg-steel-100 text-steel-700'}`}>
                <span className="sm:hidden">{t.ia ? 'IA' : 'Vous'}</span><span className="hidden sm:inline">{t.ia ? 'L’IA peut aider' : 'Reste à vous'}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className={`mt-5 flex items-end justify-between rounded-xl bg-ground-dark px-5 py-4 text-white transition-all duration-500 ${s >= 6 ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
        <span className="text-[14px] text-steel-300">Temps que l’IA peut vous rendre</span>
        <span className="text-3xl font-semibold tabular-nums tracking-tight">{heures} h<span className="text-base font-normal text-steel-300"> / sem.</span></span>
      </div>
    </div>
  );
}

/* 02 · Calculateur : le curseur du temps gagné glisse, le gain et les barres suivent. */
const minutes = [4, 8, 12, 16, 20, 24, 20, 12];

export function DemoCalculateur() {
  const [ref, s] = useLoop(minutes.length, 1000, 4);
  const m = minutes[s];
  // Mêmes hypothèses que le calculateur : 10 licences à 18,20 €, 25 % de relecture, 80 % d'adoption, 44 €/h, 18 jours.
  const gain = Math.round(8 * m * 0.75 * 18 / 60 * 44 - 182);
  const bars = Array.from({ length: 12 }, (_, i) => {
    const rampe = i === 0 ? 0.5 : i === 1 ? 0.75 : 1;
    return gain + 182 - (gain + 182) * (1 - rampe);
  });
  let cumul = -1500;
  const serie = bars.map((v) => (cumul += v - 182));
  const max = Math.max(1500, ...serie.map(Math.abs));
  return (
    <div ref={ref} className={frame} aria-hidden="true">
      <p className="label-mono">10 licences · 18,20 € HT par mois</p>
      <div className="mt-6 flex items-baseline justify-between text-[14.5px]">
        <span className="font-medium">Temps gagné par jour</span>
        <span className="font-mono tabular-nums">{m} min</span>
      </div>
      <div className="relative mt-3 h-1.5 rounded-full bg-steel-200">
        <div className="absolute inset-y-0 left-0 rounded-full bg-spectre transition-[width] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ width: `${(m / 30) * 100}%` }} />
        <div className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-blue shadow transition-[left] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ left: `${(m / 30) * 100}%` }} />
      </div>
      <div className="mt-7 grid grid-cols-[1fr_auto] items-end gap-4">
        <div>
          <p className="font-mono text-[11.5px] text-muted">Gain net par mois</p>
          <p className={`mt-1 text-4xl font-semibold tabular-nums tracking-tight transition-colors ${gain > 0 ? 'text-ink' : 'text-steel-500'}`}>{gain.toLocaleString('fr-FR')} €</p>
        </div>
        <svg viewBox="0 0 120 56" className="h-14 w-32">
          <line x1="0" x2="120" y1="28" y2="28" className="stroke-line-strong" strokeWidth="1" />
          {serie.map((v, i) => {
            const h = (Math.abs(v) / max) * 26;
            return <rect key={i} x={i * 10 + 1} width="6" rx="1.5" y={v >= 0 ? 28 - h : 28} height={Math.max(1, h)}
              className={`transition-all duration-700 ${v >= 0 ? 'fill-blue' : 'fill-steel-300'}`} />;
          })}
        </svg>
      </div>
      <p className="mt-5 border-t border-line pt-4 text-[13.5px] text-ink-2">Rentable dès <strong className="text-ink">2,3 min</strong> gagnées par jour et par personne.</p>
    </div>
  );
}

/* 03 · Financements : la situation change, les droits CPF montent avec les années. */
const situations = [
  { l: 'Salarié', ans: 4, plafond: 5000, par: 500, d: ['CPF', 'Projet de transition professionnelle'] },
  { l: 'Demandeur d’emploi', ans: 6, plafond: 5000, par: 500, d: ['CPF sans reste à charge', 'Aides de France Travail'] },
  { l: 'Indépendant', ans: 3, plafond: 5000, par: 500, d: ['CPF', 'Fonds d’assurance formation'] },
];

export function DemoFinancements() {
  const [ref, s] = useLoop(situations.length * 2, 1400, 0);
  const sit = situations[Math.floor(s / 2)];
  const plein = s % 2 === 1;
  const droits = plein ? sit.ans * sit.par : Math.round(sit.ans * sit.par * 0.35 / 100) * 100;
  return (
    <div ref={ref} className={frame} aria-hidden="true">
      <p className="label-mono">Votre situation</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {situations.map((x) => (
          <span key={x.l} className={`rounded-full border px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-300 ${x === sit ? 'border-ink bg-ink text-white' : 'border-line-strong text-ink'}`}>{x.l}</span>
        ))}
      </div>
      <ul key={sit.l} className="mt-6 space-y-2">
        {sit.d.map((d, i) => (
          <li key={d} className="swap-in flex items-center gap-3 text-[14.5px]" style={{ animationDelay: `${i * 80}ms` }}>
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />{d}
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-xl bg-steel-50 px-5 py-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[11.5px] text-muted">Droits CPF estimés · {sit.ans} ans</p>
          <p className="whitespace-nowrap text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl">{droits.toLocaleString('fr-FR')} €</p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-steel-200">
          <div className="h-full rounded-full bg-spectre transition-[width] duration-1000 ease-[cubic-bezier(.22,1,.36,1)]" style={{ width: `${(droits / sit.plafond) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
