'use client';
import { useEffect, useState } from 'react';

/** Illustration vivante de l'Observatoire : un baromètre sectoriel qui se recalcule. Valeurs d'exemple, pas des mesures. */
const sets = [
  { title: 'Exposition des tâches à l’IA', unit: 'par famille de métiers', rows: [['Administratif', 0.82], ['Finance et gestion', 0.71], ['Relation client', 0.64], ['Commerce', 0.46], ['Santé et soin', 0.22], ['Bâtiment', 0.12]] },
  { title: 'Adoption de l’IA dans les PME', unit: 'par secteur', rows: [['Services aux entreprises', 0.68], ['Commerce', 0.49], ['Industrie', 0.41], ['Bâtiment', 0.24], ['Hôtellerie', 0.21], ['Transport', 0.18]] },
  { title: 'Compétences en hausse', unit: 'dans les offres d’emploi', rows: [['Usage des outils IA', 0.88], ['Analyse de données', 0.66], ['Relation et conseil', 0.58], ['Gestion de projet', 0.47], ['Rédaction', 0.31], ['Saisie', 0.14]] },
] as const;

export function Barometre({ dark = false }: { dark?: boolean }) {
  const [i, setI] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t0 = setTimeout(() => setOn(true), 200);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => clearTimeout(t0);
    const id = setInterval(() => { setOn(false); setTimeout(() => { setI((x) => (x + 1) % sets.length); setOn(true); }, 450); }, 4200);
    return () => { clearTimeout(t0); clearInterval(id); };
  }, []);
  const s = sets[i];
  return (
    <div className={`relative rounded-2xl border p-6 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] ${dark ? 'border-white/10 bg-white/[0.03] text-white' : 'border-line bg-white'}`}>
      <div className="flex items-center justify-between">
        <p className={`flex items-center gap-2 font-mono text-[12.5px] ${dark ? 'text-steel-500' : 'text-muted'}`}><span className="live-dot" />Baromètre</p>
        <p className={`font-mono text-[12.5px] ${dark ? 'text-steel-500' : 'text-muted'}`}>exemple</p>
      </div>
      <p key={s.title} className="swap-in mt-5 text-xl font-semibold tracking-tight">{s.title}</p>
      <p className={`text-[14px] ${dark ? 'text-steel-300' : 'text-ink-2'}`}>{s.unit}</p>
      <ul className="mt-6 space-y-3.5">
        {s.rows.map(([label, v], n) => (
          <li key={label + i} className="grid grid-cols-[150px_1fr] items-center gap-4 text-[14px]">
            <span className="truncate">{label}</span>
            <span className={`h-2.5 overflow-hidden rounded-full ${dark ? 'bg-white/10' : 'bg-steel-100'}`}>
              <span className={`block h-full rounded-full ${n === 0 ? 'bg-blue' : dark ? 'bg-steel-300' : 'bg-ink'}`}
                style={{ width: on ? `${v * 100}%` : '0%', transition: `width .9s cubic-bezier(.22,1,.36,1) ${n * 70}ms` }} />
            </span>
          </li>
        ))}
      </ul>
      <div className={`mt-6 flex items-center gap-2 border-t pt-4 ${dark ? 'border-white/10' : 'border-line'}`}>
        {sets.map((x, n) => <span key={x.title} className={`h-1.5 rounded-full transition-all ${n === i ? 'w-6 bg-blue' : `w-1.5 ${dark ? 'bg-white/20' : 'bg-steel-300'}`}`} />)}
        <span className={`ml-auto font-mono text-[12px] ${dark ? 'text-steel-500' : 'text-muted'}`}>Données illustratives</span>
      </div>
    </div>
  );
}
