import type { PillarSlug } from '@/lib/site';

/** Emblèmes des pôles, en lignes superposées, identiques à ceux de l'accueil (components/home/Figures.tsx).
 *  Version calculée, légère, pour le menu et les pages intérieures. La couleur suit `currentColor`. */
const N = 18;
const contour = 'M-58 -9 Q-63 -43 -32 -44 C-3 -45 8 -70 36 -41 S84 9 44 31 S-3 62 -30 38 S-55 27 -58 -9Z';
const r = (n: number) => Math.round(n * 100) / 100;

function trace(slug: PillarSlug, t: number) {
  switch (slug) {
    case 'observatoire': return <ellipse rx={r(61 - 24 * t)} ry={r(12 + 31 * t)} transform={`rotate(${r(-34 + 68 * t)})`} />;
    case 'academie': return <path d={`M-58 ${r(-22 + 43 * t)} l58 -29 58 29 -58 29 Z`} />;
    case 'business': return <rect x="-32" y="-32" width="64" height="64" rx="8" transform={`translate(${r(-27.5 + 55 * t)} ${r(23 - 46 * t)}) rotate(${r(90 * t)})`} />;
    case 'territoires': return <path d={contour} vectorEffect="non-scaling-stroke" transform={`scale(${r(1 - 0.82 * t)}) translate(${r(15 * t)} ${r(-22 * t)})`} />;
  }
}

export function Embleme({ slug }: { slug: PillarSlug }) {
  return (
    <svg aria-hidden="true" focusable="false" className="embleme" viewBox="-98 -76 196 152" fill="none" stroke="currentColor" strokeWidth="1.15">
      {Array.from({ length: N }, (_, i) => <g key={i} opacity={r(0.35 + (0.6 * i) / (N - 1))}>{trace(slug, i / (N - 1))}</g>)}
    </svg>
  );
}

/** Dans l'ordre des lignes d'offre (lib/offres.ts). */
export const emblemes = (['observatoire', 'academie', 'business', 'territoires'] as const).map((slug) => function EmblemePole() { return <Embleme slug={slug} />; });
