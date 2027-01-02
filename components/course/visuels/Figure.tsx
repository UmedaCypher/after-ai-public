import type { ReactNode, Ref } from 'react';
import { nb } from '../typo';
import type { Steps } from './useSteps';

/** Cadre commun des visuels : titre, scène, commandes, phrase à retenir. */
export function Figure({ title, caption, dark, controls, children, innerRef }: {
  title: string; caption?: string; dark?: boolean; controls?: ReactNode; children: ReactNode; innerRef?: Ref<HTMLElement>;
}) {
  return (
    <figure ref={innerRef} className="vz" data-dark={dark || undefined}>
      <p className="vz-title">{nb(title)}</p>
      {children}
      {controls}
      {caption && <figcaption className="vz-caption">{nb(caption)}</figcaption>}
    </figure>
  );
}

const Icon = ({ d }: { d: string }) => <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d={d} fill="currentColor" /></svg>;

/** Lecture, pause, pas à pas. */
export function Controls({ s, unit = 'Étape' }: { s: Steps; unit?: string }) {
  const end = s.i >= s.last;
  return (
    <div className="vz-controls">
      {s.held ? <button type="button" disabled>En attente</button> : s.playing
        ? <button type="button" onClick={s.pause}><Icon d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />Pause</button>
        : <button type="button" onClick={() => s.play(end ? 0 : undefined)}><Icon d="M4 2.5v11l9-5.5z" />{end ? 'Revoir' : 'Lecture'}</button>}
      <span className="vz-count"><i>{unit} </i>{s.i + 1} sur {s.last + 1}</span>
      <button type="button" className="vz-step" aria-label="Précédent" disabled={s.i === 0} onClick={() => s.go(s.i - 1)}><Icon d="M10.8 2.6 5.4 8l5.4 5.4-1.3 1.2L2.9 8l6.6-6.6z" /></button>
      <button type="button" className="vz-step" aria-label="Suivant" disabled={end} onClick={() => s.go(s.i + 1)}><Icon d="M5.2 2.6 10.6 8l-5.4 5.4 1.3 1.2L13.1 8 6.5 1.4z" /></button>
    </div>
  );
}
