import Link from 'next/link';
import type { Formation } from '@/lib/catalogue';

export const formationHref = (f: Formation) => f.href ?? `/academie/formations/${f.slug}/`;

/** Badge d'état : disponible, ouverture prioritaire (vague 1) ou bientôt. */
export function FormationStatus({ f }: { f: Formation }) {
  if (f.status === 'disponible') return <span className="rounded-full bg-blue px-2.5 py-1 text-xs font-semibold text-white">Disponible</span>;
  if (f.vague === 1) return <span className="rounded-full border border-blue/40 bg-blue/5 px-2.5 py-1 text-xs font-medium text-blue-deep">Ouverture prioritaire</span>;
  return <span className="chip">Bientôt</span>;
}

export function FormationCard({ f }: { f: Formation }) {
  const open = f.status === 'disponible';
  return (
    <Link href={formationHref(f)} className={`card group flex flex-col transition-colors hover:border-ink/40 ${open ? '' : 'bg-steel-50'}`}>
      <div className="flex flex-wrap items-center gap-2"><FormationStatus f={f} /></div>
      <h4 className="mt-5 text-xl font-semibold tracking-tight">{f.title}</h4>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{f.summary}</p>
      <p className="mt-5 font-mono text-[12.5px] text-muted">{f.duration} · {f.level}</p>
      <div className="mt-3 flex items-baseline justify-between border-t border-line pt-4">
        <span className="text-[15px] font-semibold">{f.price}</span>
        <span className="text-sm font-semibold text-ink-2 transition-colors group-hover:text-ink">{open ? 'Commencer' : 'Voir la fiche'} <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}
