/** Petites illustrations isométriques de la charte Spectre : verre clair, un seul élément en dégradé.
 *  Décoratives (aria-hidden), sans aucun chiffre. */
type Name = 'economies' | 'productivite';

const trait = '#6984ca';

/** Prisme isométrique posé au sol. (x, y) = coin avant, w = demi-largeur, h = hauteur. */
function Prisme({ x, y, w, h, plein, id, className }: { x: number; y: number; w: number; h: number; plein?: boolean; id: string; className?: string }) {
  const d = w / 2;
  return (
    <g className={className} strokeWidth="1.1" strokeLinejoin="round" stroke={plein ? '#2843de' : trait}>
      <path d={`M${x - w} ${y - d}V${y - d - h}L${x} ${y - h}V${y}Z`} fill={plein ? `url(#${id}-plein)` : `url(#${id}-verre)`} />
      <path d={`M${x + w} ${y - d}V${y - d - h}L${x} ${y - h}V${y}Z`} fill={plein ? '#3a2fc0' : '#dfe8ff'} fillOpacity={plein ? 1 : 0.85} />
      <path d={`M${x} ${y - h}l${-w} ${-d} ${w} ${-d} ${w} ${d}Z`} fill={plein ? '#8fb4ff' : '#fff'} />
    </g>
  );
}

export function MiniIllus({ name, className = '' }: { name: Name; className?: string }) {
  const id = `mi-${name}`;
  return (
    <svg viewBox="0 0 170 124" className={`h-auto w-full max-w-[180px] ${className}`} aria-hidden="true" focusable="false" fill="none">
      <defs>
        <linearGradient id={`${id}-plein`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1482d3" /><stop offset=".52" stopColor="#2843de" /><stop offset="1" stopColor="#6528cd" /></linearGradient>
        <linearGradient id={`${id}-verre`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#cfdcff" /></linearGradient>
        <pattern id={`${id}-trame`} width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r=".9" fill="#5870b7" opacity=".3" /></pattern>
      </defs>
      <rect width="170" height="124" fill={`url(#${id}-trame)`} />
      {name === 'economies' ? (
        // Le coût d'un dossier qui baisse : quatre colonnes, la dernière en dégradé.
        <>
          <Prisme id={id} x={32} y={82} w={17} h={56} />
          <Prisme id={id} x={66} y={93} w={17} h={46} />
          <Prisme id={id} x={100} y={104} w={17} h={34} />
          <Prisme id={id} x={134} y={115} w={17} h={18} plein className="mi-bar" />
          <path d="M44 14C84 18 118 40 134 74" stroke="#2843de" strokeWidth="1.4" strokeDasharray="3 5" />
          <circle cx="134" cy="78" r="8" fill="#2843de" opacity=".16" /><circle cx="134" cy="78" r="3.5" fill="#2843de" stroke="#fff" strokeWidth="1.2" />
        </>
      ) : (
        // Le temps rendu : un cadran posé à plat, un quart en relief et en dégradé.
        <>
          <path d="M25 66v14c0 17 27 31 60 31s60-14 60-31V66" fill={`url(#${id}-verre)`} stroke={trait} strokeWidth="1.1" />
          <ellipse cx="85" cy="66" rx="60" ry="31" fill="#fff" stroke={trait} strokeWidth="1.1" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6, c = Math.cos(a), s = Math.sin(a), p = (n: number) => n.toFixed(1);
            return <path key={i} d={`M${p(85 + 53 * c)} ${p(66 + 27.4 * s)}L${p(85 + 47 * c)} ${p(66 + 24.3 * s)}`} stroke={trait} strokeWidth="1.2" />;
          })}
          <g className="mi-quart">
            <path d="M85 54v12h60V54Z" fill={`url(#${id}-plein)`} />
            <path d="M85 54V23c33 0 60 14 60 31Z" fill="#8fb4ff" stroke="#2843de" strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M85 54h60v12H85Z" fill={`url(#${id}-plein)`} stroke="#2843de" strokeWidth="1.1" strokeLinejoin="round" />
          </g>
          <path d="M85 66L58 80" stroke="#091734" strokeWidth="2" strokeLinecap="round" /><circle cx="85" cy="66" r="3.2" fill="#091734" />
        </>
      )}
    </svg>
  );
}
