import type { RubriqueSlug } from '@/lib/rubriques';

// Visuels de couverture générés (en attendant de vraies photos dans le CMS).
// Chaque rubrique a son motif ; le slug fait varier la composition.

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const BLUE = '#2f6bff';

function Motif({ rubrique, r, dark }: { rubrique: RubriqueSlug; r: () => number; dark: boolean }) {
  const ink = dark ? '#e6ebf5' : '#0b0e14';
  const faint = dark ? 'rgba(230,235,245,.14)' : 'rgba(11,14,20,.10)';
  switch (rubrique) {
    case 'prospective': {
      const cx = 220 + r() * 120, cy = 90 + r() * 80;
      return (
        <g fill="none">
          {[30, 60, 95, 135, 180, 230].map((rad, i) => <circle key={rad} cx={cx} cy={cy} r={rad} stroke={i === 2 ? BLUE : faint} strokeWidth={i === 2 ? 2 : 1} />)}
          <circle cx={cx} cy={cy} r="7" fill={ink} />
        </g>
      );
    }
    case 'entreprises': {
      const n = 9;
      return (
        <g>
          {Array.from({ length: n }, (_, i) => {
            const h = 30 + (i / n) * 140 + r() * 30;
            const hi = i === n - 2;
            return <rect key={i} x={70 + i * 32} y={220 - h} width="20" height={h} rx="2" fill={hi ? BLUE : faint} />;
          })}
          <line x1="50" y1="220" x2="380" y2="220" stroke={ink} strokeOpacity=".5" />
        </g>
      );
    }
    case 'competences': {
      const y0 = 125, x0 = 90;
      const lanes = [55, 125, 195];
      return (
        <g fill="none">
          {lanes.map((y, i) => (
            <g key={y}>
              <path d={`M${x0} ${y0} C ${x0 + 70} ${y0}, ${x0 + 60} ${y}, ${x0 + 130} ${y} L 360 ${y}`} stroke={faint} strokeWidth="1.5" />
              <circle cx={x0 + 150 + r() * 150} cy={y} r="4" fill={i === 1 ? BLUE : ink} />
              <rect x="350" y={y - 9} width="18" height="18" rx="4" stroke={ink} strokeOpacity=".6" />
            </g>
          ))}
          <circle cx={x0} cy={y0} r="16" fill={ink} />
          <circle cx={x0} cy={y0} r="5" fill={BLUE} />
        </g>
      );
    }
    case 'territoires': {
      // Réseau de communes : des points reliés, un pôle en bleu.
      const pts = Array.from({ length: 9 }, () => [40 + r() * 320, 40 + r() * 170] as const);
      return (
        <g>
          {pts.map(([x, y], i) => i > 0 && <line key={`l${i}`} x1={pts[i - 1][0]} y1={pts[i - 1][1]} x2={x} y2={y} stroke={faint} strokeWidth="1" />)}
          {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 0 ? 9 : 4} fill={i === 0 ? BLUE : ink} />)}
        </g>
      );
    }
    case 'metiers': {
      const cols = 12, rows = 6;
      return (
        <g>
          {Array.from({ length: cols * rows }, (_, i) => {
            const c = i % cols, row = Math.floor(i / cols);
            const v = r();
            const fill = v > 0.82 ? BLUE : v > 0.5 ? ink : faint;
            return <rect key={i} x={46 + c * 26} y={52 + row * 26} width="18" height="18" rx="3" fill={fill} fillOpacity={fill === ink ? 0.75 : 1} />;
          })}
        </g>
      );
    }
    case 'emploi': {
      const phase = r() * 6, amp = 30 + r() * 25;
      return (
        <g>
          {Array.from({ length: 22 }, (_, c) => Array.from({ length: 10 }, (_, row) => {
            const x = 40 + c * 15.5, y = 50 + row * 16;
            const wave = 125 + Math.sin(c / 3 + phase) * amp;
            const d = Math.abs(y - wave);
            const rad = Math.max(0.8, 3.6 - d / 14);
            return <circle key={`${c}-${row}`} cx={x} cy={y} r={rad} fill={d < 10 ? BLUE : ink} fillOpacity={d < 10 ? 1 : Math.max(0.12, 0.6 - d / 140)} />;
          }))}
        </g>
      );
    }
  }
}

export function Cover({ slug, rubrique, label, className = '', tone, fit = 'slice' }: { slug: string; rubrique: RubriqueSlug; label?: string; className?: string; tone?: 'dark' | 'light'; fit?: 'slice' | 'meet' }) {
  const r = seeded(slug);
  const dark = tone ? tone === 'dark' : r() > 0.5;
  return (
    <div className={`cover relative overflow-hidden ${dark ? 'bg-ground-dark' : 'bg-steel-50'} ${className}`}>
      <svg viewBox="0 0 400 250" preserveAspectRatio={`xMidYMid ${fit}`} overflow="visible" className="cover-art absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`g-${slug}`} cx="82%" cy="12%" r="70%">
            <stop offset="0" stopColor={BLUE} stopOpacity={dark ? 0.32 : 0.14} />
            <stop offset="1" stopColor={BLUE} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="-400" y="-200" width="1200" height="650" fill={`url(#g-${slug})`} />
        <Motif rubrique={rubrique} r={r} dark={dark} />
      </svg>
      {label && <span className={`label-mono absolute left-4 top-4 ${dark ? 'text-steel-300' : 'text-muted'}`}>{label}</span>}
    </div>
  );
}
