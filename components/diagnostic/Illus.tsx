'use client';
import { useEffect, useState } from 'react';
import type { Illus as IllusId, Task, TaskId } from '@/lib/diagnostic';
import { tasks } from '@/lib/diagnostic';

export const frame = 'relative overflow-hidden rounded-2xl border border-line bg-white/90 p-5 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] backdrop-blur sm:p-6';

/** Couleur de chaque famille de tâches : niveaux de gris pour le bureau, trames pour l'humain. Le bleu est réservé à l'IA. */
export const swatch: Record<TaskId, string> = {
  redaction: 'bg-ink',
  donnees: 'bg-steel-700',
  questions: 'bg-steel-500',
  synthese: 'bg-steel-300',
  recherche: 'bg-steel-200',
  creation: 'bg-[#4b5f86]',
  code: 'bg-[#93a6c8]',
  reunions: 'bg-steel-100 border border-steel-200',
  relation: 'dg-hatch',
  terrain: 'dg-dots',
};

const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];

/**
 * La semaine en cinq colonnes. Chaque colonne empile les familles de tâches.
 * `ai` (0 à 1 par tâche) recouvre en bleu la part que l'IA peut prendre.
 */
export function WeekBoard({ hours, alloc, ai, caption }: { hours: number; alloc: Partial<Record<TaskId, number>>; ai?: Partial<Record<TaskId, number>>; caption?: string }) {
  const perDay = hours / 5;
  const allocated = tasks.reduce((s, t) => s + (alloc[t.id] ?? 0), 0);
  const rest = Math.max(0, hours - allocated);
  return (
    <div className={frame}>
      <div className="flex items-center justify-between">
        <p className="label-mono flex items-center gap-2"><span className="live-dot" />Votre semaine</p>
        <p className="font-mono text-[12.5px] tabular-nums text-muted">{hours} h</p>
      </div>
      <div className="mt-5 flex h-[168px] items-end gap-2.5 sm:h-[220px]">
        {days.map((d, n) => (
          <div key={d} className="flex h-full flex-1 flex-col justify-end">
            <div className="dg-col flex flex-col-reverse gap-[2px] overflow-hidden rounded-lg bg-white ring-1 ring-line" style={{ height: `${Math.min(100, (perDay / 12) * 100)}%`, transitionDelay: `${n * 40}ms` }}>
              {tasks.map((t) => {
                const h = alloc[t.id] ?? 0;
                if (!h) return null;
                const a = ai?.[t.id] ?? 0;
                return (
                  <div key={t.id} className={`dg-seg relative ${swatch[t.id]}`} style={{ flexGrow: h, flexBasis: 0 }}>
                    <div className="dg-ai absolute inset-x-0 bottom-0 bg-spectre" style={{ height: `${a * 100}%`, transitionDelay: `${300 + n * 60}ms` }} />
                  </div>
                );
              })}
              {rest > 0 && <div className="dg-seg bg-steel-50" style={{ flexGrow: rest, flexBasis: 0 }} />}
            </div>
            <p className="mt-2 text-center font-mono text-[11.5px] text-muted">{d}</p>
          </div>
        ))}
      </div>
      {caption && <p className="mt-4 border-t border-line pt-4 text-[13px] text-muted">{caption}</p>}
    </div>
  );
}

const metiers = ['Chef de projet', 'Monteuse vidéo', 'Comptable', 'Social media manager', 'Photographe', 'Designer', 'Juriste'];

function Search() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % metiers.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <div className={frame}>
      <p className="label-mono">Recherche</p>
      <div className="mt-4 flex h-12 items-center gap-3 rounded-xl border border-line-strong px-4">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-muted"><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" /><path d="m11 11 3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        <span key={i} className="dg-type text-[15px]" style={{ ['--w' as string]: `${metiers[i].length + 1}ch`, animationDuration: '2.4s' }}>{metiers[i]}</span>
        <span className="typing" />
      </div>
      <ul className="mt-4 space-y-2">
        {['Tâches exposées', 'Tâches préservées', 'Compétences à acquérir'].map((t, n) => (
          <li key={t} className="flex items-center justify-between rounded-lg bg-steel-50 px-3 py-2.5 text-[14px]">
            <span>{t}</span>
            <span className="h-1.5 rounded-full bg-steel-200" style={{ width: `${70 - n * 18}px` }}><span key={i} className="block h-full rounded-full bg-spectre transition-[width] duration-700" style={{ width: `${[78, 30, 55][(n + i) % 3]}%` }} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Repeat({ top }: { top?: Task }) {
  const subject = top?.id === 'donnees' ? 'Saisie facture' : top?.id === 'questions' ? 'Re : délai de livraison ?' : 'Relance dossier';
  return (
    <div className={frame}>
      <div className="flex items-center justify-between">
        <p className="label-mono">Cette semaine</p>
        <p className="font-mono text-[12.5px] text-muted">× 27</p>
      </div>
      <div className="relative mt-5 h-[170px] sm:h-[210px]">
        {[0, 1, 2].map((n) => (
          <div key={n} className="dg-card absolute inset-x-0 rounded-xl border border-line bg-white p-4" style={{ top: n * 22, animationDelay: `${n * 1.4}s`, zIndex: 3 - n }}>
            <p className="text-[14px] font-medium">{subject} n° {1041 + n}</p>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-11/12 rounded-full bg-steel-100" />
              <div className="h-1.5 w-9/12 rounded-full bg-steel-100" />
              <div className="h-1.5 w-10/12 rounded-full bg-steel-100" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 border-t border-line pt-4 text-[13px] text-muted">Même structure, d’autres noms : le terrain idéal de l’IA.</p>
    </div>
  );
}

function Screen() {
  return (
    <div className={frame}>
      <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-steel-200" /><span className="h-2.5 w-2.5 rounded-full bg-steel-200" /><span className="h-2.5 w-2.5 rounded-full bg-steel-200" /></div>
      <div className="relative mt-4 flex h-[180px] gap-4 sm:h-[220px]">
        <div className="w-14 space-y-2 rounded-lg bg-steel-50 p-2">{[0, 1, 2, 3].map((n) => <div key={n} className="h-2 rounded-full bg-steel-200" />)}</div>
        <div className="flex-1 space-y-2">
          {[0, 1, 2, 3, 4].map((n) => (
            <div key={n} className="dg-row-hl flex items-center gap-3 rounded-md px-2 py-2" style={{ animationDelay: `${n * 1.2 - 0.6}s` }}>
              <span className="h-2 w-2 rounded-full bg-steel-300" /><span className="h-2 flex-1 rounded-full bg-steel-100" /><span className="h-2 w-10 rounded-full bg-steel-200" />
            </div>
          ))}
        </div>
        <svg className="dg-cursor absolute left-0 top-0" width="16" height="20" viewBox="0 0 16 20"><path d="M1 1v15l4-4 3 7 3-1-3-7h6z" fill="#091734" stroke="#fff" strokeWidth="1.2" /></svg>
      </div>
    </div>
  );
}

function Template() {
  const fields: [string, string][] = [['Client', 'Martin & Fils'], ['Date', '12 mars'], ['Montant', '1 240 €'], ['Objet', 'Devis n° 1043']];
  return (
    <div className={frame}>
      <p className="label-mono">Modèle · devis</p>
      <div className="mt-5 space-y-3">
        {fields.map(([k, v], n) => (
          <div key={k} className="flex items-center gap-4 border-b border-line pb-3 text-[14px]">
            <span className="w-20 text-muted">{k}</span>
            <span className="dg-type font-medium" style={{ ['--w' as string]: `${v.length + 1}ch`, animationDelay: `${n * 0.5}s` }}>{v}</span>
            <span className="ml-auto rounded-full bg-blue-soft px-2 py-0.5 text-[11px] font-medium text-blue-deep">IA</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Risk() {
  return (
    <div className={frame}>
      <p className="label-mono">Contrat · page 3</p>
      <div className="relative mt-5 h-[170px] space-y-2.5 sm:h-[200px]">
        {[11, 9, 10, 8, 11, 7].map((w, n) => (
          <div key={n} className={`rounded px-1 py-1 ${n === 3 ? 'dg-flag' : ''}`}>
            <div className="h-1.5 rounded-full bg-steel-200" style={{ width: `${w * 9}%` }} />
          </div>
        ))}
        <span className="dg-stamp absolute bottom-2 right-2 rounded-lg border-2 border-ink px-3 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-wider">Relu par un humain</span>
      </div>
    </div>
  );
}

function Chat() {
  return (
    <div className={frame}>
      <p className="label-mono">Assistant IA</p>
      <div className="mt-5 flex h-[180px] flex-col gap-3 sm:h-[210px]">
        <p className="dg-msg1 ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[14px] text-white">Résume ce compte rendu en 5 points.</p>
        <div className="relative">
          <span className="dg-msg2 absolute left-0 top-0 flex gap-1 rounded-2xl bg-steel-50 px-4 py-3"><span className="typing" /><span className="typing [animation-delay:.2s]" /><span className="typing [animation-delay:.4s]" /></span>
          <div className="dg-msg3 max-w-[85%] space-y-2 rounded-2xl rounded-bl-md bg-steel-50 px-4 py-3">
            {[90, 75, 82, 60].map((w, n) => <div key={n} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue" /><span className="h-1.5 rounded-full bg-steel-200" style={{ width: `${w}%` }} /></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Fork() {
  return (
    <div className={frame}>
      <p className="label-mono">Deux chemins</p>
      <svg viewBox="0 0 320 200" className="mt-3 h-[180px] w-full sm:h-[210px]" fill="none">
        <path className="dg-path" d="M10 100 H120 C170 100 170 40 220 40 H310" stroke="#2843de" strokeWidth="2.5" />
        <path className="dg-path" d="M10 100 H120 C170 100 170 160 220 160 H310" stroke="#091734" strokeWidth="2.5" />
        <circle cx="120" cy="100" r="5" fill="#091734" />
        <text className="dg-fade" x="220" y="28" fontSize="12.5" fill="#394b68" fontFamily="inherit">Même métier, augmenté</text>
        <text className="dg-fade" x="220" y="186" fontSize="12.5" fill="#394b68" fontFamily="inherit">Nouveau métier</text>
      </svg>
    </div>
  );
}

export function Illus({ id, top }: { id: IllusId | 'search'; top?: Task }) {
  switch (id) {
    case 'search': return <Search />;
    case 'repeat': return <Repeat top={top} />;
    case 'screen': return <Screen />;
    case 'template': return <Template />;
    case 'risk': return <Risk />;
    case 'chat': return <Chat />;
    case 'fork': return <Fork />;
  }
}
