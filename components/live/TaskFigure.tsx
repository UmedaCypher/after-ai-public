'use client';

import { useEffect, useState } from 'react';

type State = 'auto' | 'aug' | 'hum';
const legend: Record<State, { label: string; cls: string }> = {
  auto: { label: 'Peut être en partie automatisée', cls: 'bg-ink' },
  aug: { label: 'Peut être assistée par l’IA', cls: 'bg-blue' },
  hum: { label: 'Repose surtout sur l’humain', cls: 'dg-hatch' },
};

// Exemples illustratifs, rédigés par After AI : ils montrent la méthode (analyse par tâche), pas une mesure.
const examples: { metier: string; tasks: [string, State][] }[] = [
  { metier: 'Assistant·e de direction', tasks: [['Comptes rendus de réunion', 'auto'], ['Gestion des agendas', 'aug'], ['Courriers et relances', 'auto'], ['Accueil et relation', 'hum'], ['Arbitrer les priorités', 'hum']] },
  { metier: 'Technicien·ne de maintenance', tasks: [['Rapports d’intervention', 'auto'], ['Diagnostic de panne', 'aug'], ['Planification préventive', 'aug'], ['Intervention sur site', 'hum'], ['Sécurité des équipements', 'hum']] },
  { metier: 'Chargé·e de recrutement', tasks: [['Rédaction des annonces', 'auto'], ['Tri des candidatures', 'aug'], ['Prise de rendez-vous', 'auto'], ['Entretiens', 'hum'], ['Conseil aux managers', 'hum']] },
  { metier: 'Conseiller·ère clientèle', tasks: [['Réponses aux questions fréquentes', 'auto'], ['Recherche dans les dossiers', 'aug'], ['Synthèse des échanges', 'auto'], ['Situations sensibles', 'hum'], ['Fidélisation', 'hum']] },
];

/** Figure du héros : un métier décomposé en tâches, qui change toutes les quelques secondes. */
export function TaskFigure() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % examples.length), 4200);
    return () => clearInterval(id);
  }, [paused]);
  const ex = examples[i];
  return (
    <figure className="relative border border-line bg-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <p className="label-mono">Fig. 01 · Un métier, tâche par tâche</p>
        <div className="flex gap-1.5" role="tablist" aria-label="Exemples de métiers">
          {examples.map((e, n) => (
            <button key={e.metier} type="button" role="tab" aria-selected={n === i} aria-label={e.metier} onClick={() => { setI(n); setPaused(true); }}
              className={`h-1.5 rounded-full transition-all ${n === i ? 'w-6 bg-ink' : 'w-1.5 bg-steel-300 hover:bg-steel-500'}`} />
          ))}
        </div>
      </div>
      <div className="px-5 pb-5 pt-6 sm:px-7">
        <p key={ex.metier} className="swap-in text-2xl font-semibold tracking-tight" aria-live="polite">{ex.metier}</p>
        <ul className="mt-5 border-t border-line">
          {ex.tasks.map(([t, s], n) => (
            <li key={ex.metier + t} className="live-row flex items-center gap-4 border-b border-line py-3" style={{ animationDelay: `${n * 70}ms` }}>
              <span className="flex-1 text-[15px]">{t}</span>
              <span className="flex w-24 gap-[3px]" aria-label={legend[s].label}>
                {[0, 1, 2, 3, 4, 5].map((k) => (
                  <span key={k} className={`h-3 flex-1 ${k < (s === 'auto' ? 5 : s === 'aug' ? 3 : 1) ? legend[s].cls : 'bg-steel-100'}`} />
                ))}
              </span>
            </li>
          ))}
        </ul>
        <ul className="mt-5 grid gap-2 text-[12.5px] text-ink-2 sm:grid-cols-3">
          {(Object.keys(legend) as State[]).map((k) => (
            <li key={k} className="flex items-center gap-2"><span className={`h-2.5 w-2.5 shrink-0 ${legend[k].cls}`} />{legend[k].label}</li>
          ))}
        </ul>
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-[12.5px] leading-relaxed text-muted sm:px-7">
        Illustration de la méthode d’analyse par tâche. Exemples indicatifs, ce ne sont pas des mesures.
      </figcaption>
    </figure>
  );
}
