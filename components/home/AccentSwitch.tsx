'use client';

import { useEffect, useState } from 'react';

/** Couleurs d'accent à comparer (piste de charte). `mark` sert au surlignage, `line` au fil. */
export const accents = [
  { id: 'lime', label: 'Lime', fill: '#d4ff3f', mark: '#d4ff3f', line: '#b9e81c' },
  { id: 'chartreuse', label: 'Chartreuse', fill: '#c6e04a', mark: '#d6eb6e', line: '#a9c42c' },
  { id: 'vert', label: 'Vert vif', fill: '#3ddc84', mark: '#8ef0b6', line: '#22c46c' },
  { id: 'sans', label: 'Sans (bleu actuel)', fill: '#2f6bff', mark: '#cfdcff', line: '#2f6bff' },
] as const;

export type AccentId = (typeof accents)[number]['id'];

export function applyAccent(id: string) {
  const a = accents.find((x) => x.id === id) ?? accents[0];
  const root = document.querySelector<HTMLElement>('[data-accent-root]');
  if (!root) return a.id;
  root.style.setProperty('--accent', a.fill);
  root.style.setProperty('--accent-mark', a.mark);
  root.style.setProperty('--accent-line', a.line);
  root.dataset.accent = a.id;
  return a.id;
}

/** Petit sélecteur flottant : change l'accent en direct, et garde le choix dans l'adresse (?accent=). */
export function AccentSwitch() {
  const [cur, setCur] = useState<string>('lime');
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('accent');
    setCur(applyAccent(q ?? 'lime'));
  }, []);
  const pick = (id: string) => {
    setCur(applyAccent(id));
    const u = new URL(location.href);
    u.searchParams.set('accent', id);
    history.replaceState(null, '', u);
  };
  return (
    <div role="radiogroup" aria-label="Couleur d'accent" className="fixed bottom-20 right-4 z-50 flex items-center gap-1 rounded-full border border-white/15 bg-ink/90 p-1.5 text-[12px] font-medium text-steel-300 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md">
      <span className="hidden px-2 sm:block">Accent</span>
      {accents.map((a) => (
        <button key={a.id} type="button" role="radio" aria-checked={cur === a.id} aria-label={a.label} title={a.label} onClick={() => pick(a.id)}
          className={`flex h-8 items-center gap-2 rounded-full px-2 transition-colors ${cur === a.id ? 'bg-white text-ink' : 'hover:text-white'}`}>
          <span className="h-4 w-4 rounded-full ring-1 ring-white/30" style={{ background: a.fill }} />
          <span className="hidden md:inline">{a.label.split(' (')[0]}</span>
        </button>
      ))}
    </div>
  );
}
