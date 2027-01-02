'use client';

import { useEtapes } from './useEtapes';

const Coche = () => <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/** Sommaire des étapes, avec celles déjà faites. */
export function Sommaire({ slug, titres }: { slug: string; titres: string[] }) {
  const { done } = useEtapes(slug);
  const n = titres.filter((_, i) => done.includes(i + 1)).length;
  return (
    <nav aria-label="Étapes du tutoriel">
      <p className="text-[15px] font-semibold text-ink">Les étapes</p>
      <ol className="mt-3">
        {titres.map((t, i) => {
          const ok = done.includes(i + 1);
          return (
            <li key={t}>
              <a href={`#etape-${i + 1}`} className="flex gap-3 py-2 text-[15px] leading-snug text-ink-2 transition-colors hover:text-blue-deep">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[12px] ${ok ? 'bg-blue text-white' : 'bg-white text-ink'}`}>{ok ? <Coche /> : i + 1}</span>
                <span className="pt-0.5">{t}{ok && <span className="sr-only"> (faite)</span>}</span>
              </a>
            </li>
          );
        })}
      </ol>
      <p className="label mt-3" aria-live="polite">{n === titres.length ? 'Tutoriel terminé' : `${n} sur ${titres.length} faites`}</p>
    </nav>
  );
}

export function EtapeFaite({ slug, n, titre }: { slug: string; n: number; titre: string }) {
  const { done, toggle } = useEtapes(slug);
  const ok = done.includes(n);
  return (
    <button type="button" aria-pressed={ok} aria-label={`Étape ${n} faite : ${titre}`} onClick={() => toggle(n)} className={ok ? 'btn-primary' : 'btn-secondary'}>
      {ok && <Coche />}{ok ? 'Étape faite' : 'Marquer comme faite'}
    </button>
  );
}
