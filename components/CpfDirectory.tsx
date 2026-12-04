'use client';

import { useMemo, useState } from 'react';

export interface Formation { title: string; org: string; level: string; metier: string; duration: string; price: number; mode: string }

const eur = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export function CpfDirectory({ formations }: { formations: Formation[] }) {
  const [q, setQ] = useState('');
  const [metier, setMetier] = useState('');
  const [level, setLevel] = useState('');
  const metiers = useMemo(() => [...new Set(formations.map((f) => f.metier))], [formations]);
  const levels = useMemo(() => [...new Set(formations.map((f) => f.level))], [formations]);
  const t = q.trim().toLowerCase();
  const list = formations.filter((f) =>
    (!t || `${f.title} ${f.org} ${f.metier}`.toLowerCase().includes(t)) && (!metier || f.metier === metier) && (!level || f.level === level));

  return (
    <>
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white/70 p-4 sm:flex-row sm:items-end">
        <label className="flex-1 text-sm"><span className="font-semibold">Recherche</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex. comptabilité, prompts…" className="field !py-2.5" />
        </label>
        <label className="text-sm sm:w-52"><span className="font-semibold">Métier</span>
          <select value={metier} onChange={(e) => setMetier(e.target.value)} className="field !px-3 !py-2.5">
            <option value="">Tous</option>{metiers.map((m) => <option key={m}>{m}</option>)}
          </select>
        </label>
        <label className="text-sm sm:w-44"><span className="font-semibold">Niveau</span>
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="field !px-3 !py-2.5">
            <option value="">Tous</option>{levels.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-ink-soft" aria-live="polite">{list.length} formation{list.length > 1 ? 's' : ''}</p>
      <ul className="mt-4 grid gap-4">
        {list.map((f) => (
          <li key={f.title} className="card grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <div className="flex flex-wrap gap-2 text-xs"><span className="tag">{f.metier}</span><span className="tag !bg-paper-deep !text-ink-soft">{f.level}</span></div>
              <h2 className="mt-3 font-sans text-lg font-semibold">{f.title}</h2>
              <p className="mt-1 text-sm text-ink-soft">{f.org} · {f.duration} · {f.mode}</p>
            </div>
            <div className="flex items-center gap-4 sm:flex-col sm:items-end">
              <p className="font-display text-2xl tabular-nums">{eur.format(f.price)}</p>
              <span className="btn-ghost !py-2 opacity-60" aria-disabled="true">Bientôt disponible</span>
            </div>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="mt-6 text-ink-soft">Aucune formation ne correspond. Essayez d&apos;autres filtres.</p>}
    </>
  );
}
