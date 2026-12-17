import { etude, pct, classe, RAMP } from '@/lib/etudes-idf';

export type Vue = 'departements' | 'territoires';

/** Étiquettes des territoires (coordonnées de la carte) : décalées avec un trait quand le territoire est petit. */
const ETIQ: Record<string, { x: number; y: number; a: 'start' | 'middle' | 'end'; trait?: boolean }> = {
  'cergy-pontoise': { x: 296, y: 100, a: 'middle' },
  'plaine-commune': { x: 500, y: 192, a: 'start', trait: true },
  'est-ensemble': { x: 532, y: 252, a: 'start', trait: true },
  paris: { x: 338, y: 262, a: 'end', trait: true },
  'grand-orly-seine-bievre': { x: 532, y: 372, a: 'start', trait: true },
  'saint-quentin-en-yvelines': { x: 262, y: 392, a: 'middle' },
  'grand-paris-sud': { x: 572, y: 478, a: 'start', trait: true },
};

/** Dessin de la carte (sans état) : utilisé par la carte interactive et par le rapport imprimable. */
export function CarteSvg({ vue, actif, onSurvol, onChoix, className }: {
  vue: Vue; actif?: string | null; onSurvol?: (k: string | null) => void; onChoix?: (k: string) => void; className?: string;
}) {
  const { carte } = etude;
  return (
    <svg viewBox={vue === 'territoires' ? `${carte.cadre[0] - 110} ${carte.cadre[1] - 10} ${carte.cadre[2] + 230} ${carte.cadre[3] + 20}` : `0 0 ${carte.largeur} ${carte.hauteur}`} className={className} role="img"
      aria-label={`Carte de l'Île-de-France, ${vue === 'departements' ? 'par département' : 'territoires étudiés'}. Les mêmes données figurent dans la liste qui suit la carte.`}>
      <g>
        {carte.departements.map((g) => {
          const d = etude.departements.find((x) => x.code === g.code)!;
          const on = vue === 'departements';
          return (
            <path key={g.code} d={g.d}
              fill={on ? RAMP[classe(d.forte)] : '#ffffff'}
              stroke={on ? '#ffffff' : '#cfd5df'} strokeWidth={on ? 2 : 1} strokeLinejoin="round"
              className={on ? 'cursor-pointer transition-opacity duration-150' : ''}
              opacity={on && actif !== g.code ? 0.88 : 1}
              onMouseEnter={on && onSurvol ? () => onSurvol(g.code) : undefined}
              onMouseLeave={on && onSurvol ? () => onSurvol(null) : undefined}
              onClick={on && onChoix ? () => onChoix(g.code) : undefined} />
          );
        })}
      </g>
      {vue === 'departements' && carte.departements.map((g) => (
        <path key={`o${g.code}`} d={g.d} fill="none" stroke={actif === g.code ? '#0b0e14' : 'transparent'} strokeWidth={2.5} pointerEvents="none" />
      ))}
      {vue === 'departements' && carte.departements.map((g) => (
        <text key={`l${g.code}`} x={g.cx} y={g.cy} textAnchor="middle" className="pointer-events-none select-none fill-steel-500 font-mono text-[15px]"
          opacity={vue === 'departements' ? 0.9 : 0.55}>{g.code}</text>
      ))}
      <g>
        {carte.territoires.map((g) => {
          const t = etude.territoires.find((x) => x.slug === g.slug)!;
          const on = vue === 'territoires';
          return (
            <path key={g.slug} d={g.d}
              fill={on ? RAMP[classe(t.forte)] : 'none'}
              stroke={on ? (actif === g.slug ? '#0b0e14' : '#ffffff') : '#39424f'}
              strokeWidth={on ? (actif === g.slug ? 2.5 : 1.5) : 1.2}
              strokeDasharray={on ? undefined : '4 3'}
              className={on ? 'cursor-pointer' : 'pointer-events-none'}
              onMouseEnter={on && onSurvol ? () => onSurvol(g.slug) : undefined}
              onMouseLeave={on && onSurvol ? () => onSurvol(null) : undefined}
              onClick={on && onChoix ? () => onChoix(g.slug) : undefined} />
          );
        })}
      </g>
      {vue === 'territoires' && carte.territoires.map((g) => {
        const t = etude.territoires.find((x) => x.slug === g.slug)!;
        const e = ETIQ[g.slug] ?? { x: g.cx, y: g.cy, a: 'middle' as const };
        const fort = actif === g.slug;
        return (
          <g key={`n${g.slug}`} className="pointer-events-none select-none">
            {e.trait && <line x1={g.cx} y1={g.cy} x2={e.a === 'end' ? e.x + 4 : e.x - 4} y2={e.y - 5} stroke="#39424f" strokeWidth={0.8} />}
            {e.trait && <circle cx={g.cx} cy={g.cy} r={2.2} fill="#0b0e14" />}
            <text x={e.x} y={e.y} textAnchor={e.a} paintOrder="stroke" stroke="#f4f6f9" strokeWidth={4}
              className={`text-[13px] ${fort ? 'fill-ink font-semibold' : 'fill-ink-2 font-medium'}`}>{t.nom}</text>
            <text x={e.x} y={e.y + 15} textAnchor={e.a} paintOrder="stroke" stroke="#f4f6f9" strokeWidth={4}
              className="fill-ink font-mono text-[12px]">{pct(t.forte)}</text>
          </g>
        );
      })}
    </svg>
  );
}
