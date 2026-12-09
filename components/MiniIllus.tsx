/** Petites illustrations au trait, pour ne pas laisser que du texte.
 *  Trait encre, un seul accent bleu, fond de grille discret. Décoratives (aria-hidden). */
type Name = 'economies' | 'productivite' | 'connaissance' | 'preparation' | 'action' | 'adapter' | 'reconvertir';

const ink = 'var(--color-ink)';
const blue = 'var(--color-blue)';
const soft = 'var(--color-steel-200)';
const s = { fill: 'none', stroke: ink, strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const art: Record<Name, React.ReactNode> = {
  // Coût par dossier qui baisse : barres décroissantes, la dernière en bleu.
  economies: (
    <>
      <path d="M20 92h120" {...s} />
      <rect x="30" y="28" width="18" height="64" rx="3" fill={soft} />
      <rect x="58" y="42" width="18" height="50" rx="3" fill={soft} />
      <rect x="86" y="56" width="18" height="36" rx="3" fill={soft} />
      <rect className="mi-bar" x="114" y="68" width="18" height="24" rx="3" fill={blue} />
      <path d="M36 18c30 4 58 18 86 40" {...s} strokeDasharray="3 5" />
      <path d="m114 52 8 6-10 2" {...s} />
    </>
  ),
  // Temps rendu : un cadran dont un quart repasse en bleu.
  productivite: (
    <>
      <circle cx="80" cy="56" r="36" {...s} />
      <path d="M80 20a36 36 0 0 1 36 36" fill="none" stroke={blue} strokeWidth="6" strokeLinecap="round" />
      <path d="M80 56V34M80 56l14 10" {...s} />
      <circle cx="80" cy="56" r="2.5" fill={ink} />
      <path d="M128 30h14M135 23v14" fill="none" stroke={blue} strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  connaissance: (
    <>
      <rect x="44" y="18" width="56" height="72" rx="6" {...s} />
      <path d="M56 36h32M56 48h32M56 60h20" {...s} stroke={soft} strokeWidth="4" />
      <circle cx="100" cy="72" r="14" {...s} fill="var(--color-white)" />
      <path d="m110 82 12 12" {...s} />
      <circle cx="100" cy="72" r="5" fill={blue} />
    </>
  ),
  preparation: (
    <>
      <path d="M30 92h28V72h28V52h28V32h16" {...s} />
      <circle className="mi-step" cx="44" cy="84" r="5" fill={blue} />
      <path d="M30 92h100" {...s} stroke={soft} />
    </>
  ),
  action: (
    <>
      <rect x="28" y="40" width="34" height="34" rx="6" {...s} />
      <path d="M38 57h14" {...s} />
      <path d="M66 57h26m-7-7 7 7-7 7" {...s} />
      <rect x="98" y="40" width="34" height="34" rx="6" fill={blue} />
      <path d="m107 57 6 6 11-12" fill="none" stroke="var(--color-white)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Même chemin, qui monte.
  adapter: (
    <>
      <path d="M20 80h50c20 0 30-36 70-44" {...s} />
      <path d="M20 80h120" {...s} stroke={soft} strokeDasharray="3 5" />
      <circle cx="140" cy="36" r="6" fill={blue} />
    </>
  ),
  // Une bifurcation vers un autre métier.
  reconvertir: (
    <>
      <path d="M20 60h50" {...s} />
      <path d="M70 60c20 0 30-28 70-28" {...s} stroke={soft} />
      <path d="M70 60c20 0 30 28 70 28" {...s} />
      <circle cx="70" cy="60" r="4" {...s} fill="var(--color-white)" />
      <circle cx="140" cy="88" r="6" fill={blue} />
    </>
  ),
};

export function MiniIllus({ name, className = '' }: { name: Name; className?: string }) {
  return (
    <svg viewBox="0 0 160 110" className={`h-auto w-full max-w-[160px] ${className}`} aria-hidden="true" focusable="false">
      {art[name]}
    </svg>
  );
}
