import Link from 'next/link';
import type { Formation } from '@/lib/catalogue';

export const formationHref = (f: Formation) => f.href ?? `/academie/formations/${f.slug}/`;

/** Badge réservé aux exceptions (règle de Quentin) : seule une formation gratuite en porte un. Disponible est l'état normal. */
export function FormationStatus({ f }: { f: Formation }) {
  if (f.status === 'disponible' && f.price === 'Gratuit') return <span className="rounded-full bg-blue px-2.5 py-1 text-xs font-semibold text-white">Gratuit</span>;
  return null;
}

export function FormationCard({ f }: { f: Formation }) {
  const open = f.status === 'disponible';
  return (
    <Link href={formationHref(f)} className={`card group flex flex-col transition-colors hover:border-ink/40 ${open ? '' : 'bg-steel-50'}`}>
      {open && f.price === 'Gratuit' && <div className="mb-5 flex flex-wrap items-center gap-2"><FormationStatus f={f} /></div>}
      <h4 className="text-xl font-semibold tracking-tight">{f.title}</h4>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{f.summary}</p>
      <p className="mt-5 font-mono text-[12.5px] text-muted">{f.duration} · {f.level}</p>
      <div className="mt-3 flex items-baseline justify-between border-t border-line pt-4">
        <span className="text-[15px] font-semibold">{f.price}</span>
        <span className="text-sm font-semibold text-ink-2 transition-colors group-hover:text-ink">{f.href ? 'Commencer' : open ? 'Voir la formation' : 'Voir le programme'} <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}
