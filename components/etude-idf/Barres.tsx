import { etude, pct } from '@/lib/etudes-idf';

export interface Ligne { nom: string; valeur: number; note?: string; accent?: boolean }

const REPERES = [['France', etude.france.forte, 'France'], ['Île-de-France', etude.idf.forte, 'IDF']] as const;

/**
 * Barres horizontales classées, une seule série, avec deux repères (France, Île-de-France)
 * tracés dans la piste de chaque ligne, pour rester alignés quelle que soit la largeur.
 */
export function Barres({ lignes, max = 0.25, reperes = true, label }: { lignes: Ligne[]; max?: number; reperes?: boolean; label: string }) {
  const x = (v: number) => `${(v / max) * 100}%`;
  const grid = 'grid grid-cols-[minmax(0,38%)_1fr_56px] items-center gap-3 sm:grid-cols-[minmax(0,30%)_1fr_56px]';
  return (
    <figure aria-label={label}>
      {reperes && (
        <div aria-hidden="true" className={`${grid} h-6`}>
          <span />
          <span className="relative h-full">
            {REPERES.map(([n, v, court], i) => (
              <span key={n} className={`absolute top-0 whitespace-nowrap font-mono text-[11.5px] text-muted ${i === 0 ? '-translate-x-full pr-1.5' : 'pl-1.5'}`} style={{ left: x(v) }}><span className="sm:hidden">{court}</span><span className="hidden sm:inline">{n}</span> {pct(v)}</span>
            ))}
          </span>
          <span />
        </div>
      )}
      <ul>
        {lignes.map((l) => (
          <li key={l.nom} className={`group ${grid} py-[5px]`}>
            <span className={`text-[14px] leading-tight ${l.accent ? 'font-semibold text-ink' : 'text-ink-2'}`} title={l.nom}>{l.nom}</span>
            <span className="relative h-5">
              <span className={`absolute inset-y-0 left-0 rounded-r-[4px] transition-colors duration-150 ${l.accent ? 'bg-blue-deep' : 'bg-blue/80 group-hover:bg-blue'}`} style={{ width: x(l.valeur) }} />
              {reperes && REPERES.map(([n, v]) => (
                <span key={n} aria-hidden="true" className="absolute -inset-y-[5px] border-l border-dashed border-ink/45" style={{ left: x(v) }} />
              ))}
            </span>
            <span className="text-right font-mono text-[13px] font-medium">{pct(l.valeur)}</span>
            {l.note && <span className="sr-only">{l.note}</span>}
          </li>
        ))}
      </ul>
    </figure>
  );
}
