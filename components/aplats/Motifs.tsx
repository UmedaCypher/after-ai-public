import type { LigneSlug } from '@/lib/offres';

/** Motifs à plat, faits seulement de disques : un par pôle. Couleurs héritées (currentColor et --motif-2). */
export function Motif({ slug }: { slug: LigneSlug }) {
  const b = 'var(--motif-2)';
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true" className={`motif motif-${slug}`}>
      {slug === 'observatoire' && <>
        <circle cx="150" cy="150" r="150" fill="currentColor" />
        <circle cx="150" cy="150" r="92" fill={b} />
        <circle className="mobile" cx="150" cy="150" r="40" fill="currentColor" />
      </>}
      {slug === 'academie' && [16, 26, 38, 52].map((r, i) => <circle key={r} className="mobile" style={{ '--i': i } as React.CSSProperties} cx={[16, 66, 140, 240][i]} cy={[284, 234, 160, 60][i] - (i === 3 ? 0 : 0)} r={r} fill={i === 3 ? b : 'currentColor'} />)}
      {slug === 'business' && Array.from({ length: 16 }, (_, i) => {
        const c = i % 4, l = Math.floor(i / 4), fait = l < 3;
        return <circle key={i} className="mobile" style={{ '--i': c + l } as React.CSSProperties} cx={37.5 + c * 75} cy={37.5 + l * 75} r={fait ? 32 : 10} fill={fait ? 'currentColor' : b} />;
      })}
      {slug === 'territoires' && [[90, 90, 90], [232, 52, 42], [236, 190, 62], [60, 244, 46], [150, 262, 30], [172, 172, 14], [206, 110, 12]].map(([x, y, r], i) => <circle key={i} className="mobile" style={{ '--i': i } as React.CSSProperties} cx={x} cy={y} r={r} fill={i === 2 || i === 4 ? b : 'currentColor'} />)}
    </svg>
  );
}

/** Deux chemins : le disque jaune reste à sa place et s'entoure, ou change de rang. */
export function Chemin({ type }: { type: 'adapter' | 'reconvertir' }) {
  return (
    <svg viewBox="0 0 500 100" aria-hidden="true" className={`trajet trajet-${type}`}>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} className={`rang r${i}`} cx={50 + i * 100} cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2.5" />)}
      {type === 'adapter' && [0, 1, 3, 4].map((i) => <circle key={i} className={`plein p${i}`} cx={50 + i * 100} cy="50" r="41" fill="currentColor" />)}
      <circle className="moi" cx={type === 'adapter' ? 250 : 450} cy="50" r="41" fill="#ffeb57" />
    </svg>
  );
}

/** Exposition d'un métier : disque plein, moitié, anneau. */
export function Exposition({ niveau }: { niveau: 'forte' | 'moyenne' | 'modérée' }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="expo">
      <circle cx="10" cy="10" r="8.6" fill={niveau === 'forte' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" />
      {niveau === 'moyenne' && <path d="M10 1.4a8.6 8.6 0 0 1 0 17.2z" fill="currentColor" />}
    </svg>
  );
}
