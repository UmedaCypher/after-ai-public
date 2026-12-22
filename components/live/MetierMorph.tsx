'use client';
import { useEffect, useRef, useState } from 'react';

const fiches = [
  { m: 'Comptable', level: 'Exposition forte', tasks: [['Saisie et lettrage', 85], ['Rapprochements bancaires', 75], ['Analyse et prévisionnel', 35], ['Conseil au dirigeant', 12]] },
  { m: 'Assistante de direction', level: 'Exposition forte', tasks: [['Comptes rendus', 80], ['Agenda et logistique', 55], ['Suivi des dossiers', 40], ['Relation avec les équipes', 10]] },
  { m: 'Chargé de marketing', level: 'Exposition moyenne', tasks: [['Rédaction de contenus', 70], ['Reporting', 65], ['Stratégie de marque', 25], ['Événements et partenariats', 10]] },
  { m: 'Conseiller client', level: 'Exposition moyenne', tasks: [['Réponses aux questions simples', 75], ['Saisie des demandes', 60], ['Réclamations délicates', 20], ['Fidélisation', 15]] },
] as const;

/** Fiche métier qui change de métier toutes les quelques secondes ; les barres se remplissent de la part prise par l'IA. */
export function MetierMorph() {
  const [i, setI] = useState(0);
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.3 });
    io.observe(ref.current!);
    const id = reduce ? undefined : setInterval(() => setI((n) => (n + 1) % fiches.length), 3600);
    return () => { io.disconnect(); if (id) clearInterval(id); };
  }, []);
  const f = fiches[i];
  return (
    <div ref={ref} className="relative rounded-2xl border border-line bg-white/90 p-6 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] backdrop-blur sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="label-mono">Fiche métier · exemple</p>
          <p key={f.m} className="swap-in mt-2 truncate text-2xl font-semibold tracking-tight">{f.m}</p>
        </div>
        <span key={f.level} className={`swap-in shrink-0 rounded-full px-3 py-1 text-[13px] font-medium ${f.level === 'Exposition forte' ? 'bg-ink text-white' : 'bg-blue-soft text-blue-deep'}`}>{f.level}</span>
      </div>
      <div className="mt-8 space-y-5">
        {f.tasks.map(([t, v], n) => (
          <div key={n}>
            <div className="mb-2 flex justify-between text-[15px]">
              <span key={t} className="swap-in">{t}</span>
              <span className="font-mono text-[13px] tabular-nums text-muted">{on ? v : 0} %</span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-steel-100">
              <div className="absolute inset-y-0 left-0 rounded-full bg-spectre transition-[width] duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)]" style={{ width: on ? `${v}%` : '0%', transitionDelay: `${n * 90}ms` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-7 flex items-center gap-5 border-t border-line pt-5 text-[13px] text-muted">
        <span className="flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-spectre" />Part que l&apos;IA peut prendre</span>
        <span className="flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-steel-100" />Reste humain</span>
      </div>
      <div className="mt-5 flex gap-1.5" aria-hidden="true">
        {fiches.map((_, n) => <span key={n} className={`h-1 flex-1 rounded-full transition-colors ${n === i ? 'bg-ink' : 'bg-steel-100'}`} />)}
      </div>
    </div>
  );
}
