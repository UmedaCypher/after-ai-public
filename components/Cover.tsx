import type { RubriqueSlug } from '@/lib/rubriques';
import { getPhoto } from '@/lib/photos';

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

function Motif({ rubrique, r, dark, accent }: { rubrique: RubriqueSlug; r: () => number; dark: boolean; accent: string }) {
  const ink = dark ? '#d6e4ff' : '#16305f';
  const faint = dark ? 'rgba(173,201,255,.20)' : 'rgba(72,104,190,.20)';
  switch (rubrique) {
    case 'actu': {
      const cx = 220 + r() * 120, cy = 90 + r() * 80;
      return (
        <g fill="none">
          {[30, 60, 95, 135, 180, 230].map((rad, i) => <circle key={rad} cx={cx} cy={cy} r={rad} stroke={i === 2 ? accent : faint} strokeWidth={i === 2 ? 2 : 1} />)}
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
            return <rect key={i} x={70 + i * 32} y={220 - h} width="20" height={h} rx="2" fill={hi ? accent : faint} />;
          })}
          <line x1="50" y1="220" x2="380" y2="220" stroke={ink} strokeOpacity=".5" />
        </g>
      );
    }
    case 'automatisation': {
      const y0 = 125, x0 = 90;
      const lanes = [55, 125, 195];
      return (
        <g fill="none">
          {lanes.map((y, i) => (
            <g key={y}>
              <path d={`M${x0} ${y0} C ${x0 + 70} ${y0}, ${x0 + 60} ${y}, ${x0 + 130} ${y} L 360 ${y}`} stroke={faint} strokeWidth="1.5" />
              <circle cx={x0 + 150 + r() * 150} cy={y} r="4" fill={i === 1 ? accent : ink} />
              <rect x="350" y={y - 9} width="18" height="18" rx="4" stroke={ink} strokeOpacity=".6" />
            </g>
          ))}
          <circle cx={x0} cy={y0} r="16" fill={ink} />
          <circle cx={x0} cy={y0} r="5" fill={accent} />
        </g>
      );
    }
    case 'temoignages': {
      return (
        <g>
          <text x="48" y="190" fontSize="210" fontFamily="Geist, sans-serif" fontWeight="600" fill={accent}>«</text>
          {[0, 1, 2, 3].map((i) => <rect key={i} x="210" y={92 + i * 22} width={150 - r() * 70} height="6" rx="3" fill={i === 0 ? ink : faint} />)}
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
            const fill = v > 0.82 ? accent : v > 0.5 ? ink : faint;
            return <rect key={i} x={46 + c * 26} y={52 + row * 26} width="18" height="18" rx="5" fill={fill} fillOpacity={fill === ink ? 0.75 : 1} />;
          })}
        </g>
      );
    }
    case 'tech': {
      const phase = r() * 6, amp = 30 + r() * 25;
      return (
        <g>
          {Array.from({ length: 22 }, (_, c) => Array.from({ length: 10 }, (_, row) => {
            const x = 40 + c * 15.5, y = 50 + row * 16;
            const wave = 125 + Math.sin(c / 3 + phase) * amp;
            const d = Math.abs(y - wave);
            const rad = Math.max(0.8, 3.6 - d / 14);
            return <circle key={`${c}-${row}`} cx={x} cy={y} r={rad} fill={d < 10 ? accent : ink} fillOpacity={d < 10 ? 1 : Math.max(0.12, 0.6 - d / 140)} />;
          }))}
        </g>
      );
    }
  }
}

export function Cover({ slug, rubrique, label, className = '', tone, fit = 'slice', alt = '', eager = false }: { slug: string; rubrique: RubriqueSlug; label?: string; className?: string; tone?: 'dark' | 'light'; fit?: 'slice' | 'meet'; alt?: string; eager?: boolean }) {
  const photo = getPhoto(slug);
  if (photo) {
    return (
      <div className={`cover relative overflow-hidden bg-ground-dark ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={alt} width={1200} height={675} loading={eager ? 'eager' : 'lazy'} decoding="async"
          {...(eager ? { fetchPriority: 'high' as const } : {})}
          className="cover-art absolute inset-0 h-full w-full object-cover" />
        {label && <span className="label-mono absolute left-4 top-4 text-white">{label}</span>}
      </div>
    );
  }
  const r = seeded(slug);
  const dark = tone ? tone === 'dark' : r() > 0.5;
  return (
    <div className={`cover relative overflow-hidden ${dark ? 'bg-night' : 'bg-steel-50'} ${className}`}>
      <svg viewBox="0 0 400 250" preserveAspectRatio={`xMidYMid ${fit}`} overflow="visible" className="cover-art absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`g-${slug}`} cx="82%" cy="12%" r="70%">
            <stop offset="0" stopColor="#9984fc" stopOpacity={dark ? 0.3 : 0.32} />
            <stop offset="1" stopColor="#9984fc" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`c-${slug}`} cx="40%" cy="70%" r="60%">
            <stop offset="0" stopColor="#98ddff" stopOpacity={dark ? 0.12 : 0.42} />
            <stop offset="1" stopColor="#98ddff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`s-${slug}`} gradientUnits="userSpaceOnUse" x1="40" y1="30" x2="370" y2="220">
            <stop stopColor={dark ? '#5cc8ff' : '#1482d3'} /><stop offset=".52" stopColor={dark ? '#7f9bff' : '#2843de'} /><stop offset="1" stopColor={dark ? '#b79bff' : '#6528cd'} />
          </linearGradient>
          <pattern id={`q-${slug}`} width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke={dark ? '#ffffff' : '#1b3964'} strokeOpacity={dark ? 0.09 : 0.1} /></pattern>
        </defs>
        <rect x="-400" y="-200" width="1200" height="650" fill={`url(#g-${slug})`} />
        <rect x="-400" y="-200" width="1200" height="650" fill={`url(#c-${slug})`} />
        <rect x="-400" y="-200" width="1200" height="650" fill={`url(#q-${slug})`} />
        <Motif rubrique={rubrique} r={r} dark={dark} accent={`url(#s-${slug})`} />
      </svg>
      {label && <span className={`label-mono absolute left-4 top-4 ${dark ? 'text-steel-300' : 'text-muted'}`}>{label}</span>}
    </div>
  );
}
