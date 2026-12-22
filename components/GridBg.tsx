import type { CSSProperties } from 'react';

/** La grille fine du héros, réutilisable dans d'autres sections (sans le halo qui suit le pointeur).
 *  `tone` s'accorde au fond, `fade` choisit d'où la grille s'efface, `cells` allume quelques cases
 *  (colonne, ligne, comptées depuis `anchor`) qui pulsent lentement. Le parent doit être en `relative`. */
type Tone = 'ink' | 'white' | 'blue';
type Fade = 'center' | 'right' | 'left' | 'top' | 'corner' | 'none';

const lines: Record<Tone, string> = {
  ink: 'rgb(27 57 100 / 0.09)',
  white: 'rgb(255 255 255 / 0.06)',
  blue: 'rgb(255 255 255 / 0.2)',
};
const fill: Record<Tone, string> = {
  ink: 'bg-blue/[0.07]',
  white: 'bg-blue/25',
  blue: 'bg-white/[0.12]',
};
const masks: Record<Fade, string | undefined> = {
  center: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 35%, transparent 100%)',
  right: 'linear-gradient(to left, #000 10%, transparent 75%)',
  left: 'linear-gradient(to right, #000 10%, transparent 75%)',
  top: 'linear-gradient(to bottom, #000 20%, transparent 90%)',
  corner: 'radial-gradient(circle at 100% 0%, #000 15%, transparent 70%)',
  none: undefined,
};

export function GridBg({ tone = 'ink', fade = 'center', cells = [], anchor = 'left', className = '' }: { tone?: Tone; fade?: Fade; cells?: [number, number][]; anchor?: 'left' | 'right'; className?: string }) {
  const mask = masks[fade];
  const style = { '--grid-color': lines[tone], maskImage: mask, WebkitMaskImage: mask } as CSSProperties;
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} style={style}>
      <div className="grid-lines absolute inset-0" style={{ backgroundPosition: anchor === 'right' ? 'right top' : 'left top' }} />
      {cells.map(([c, r], i) => (
        <span key={i} className={`grid-cell absolute h-[63px] w-[63px] ${fill[tone]}`} style={{ [anchor]: anchor === 'right' ? c * 64 : c * 64 + 1, top: r * 64 + 1, animationDelay: `${i * 1.7}s` }} />
      ))}
    </div>
  );
}
