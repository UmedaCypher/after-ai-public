import * as React from 'react';
import Link from 'next/link';
import { PillarGlyph } from '@/components/PillarMark';
import { lignes, statusLabel, type Ligne } from '@/lib/offres';

/** Les produits d'une ligne, avec prix (si affichés) et état. */
export function ProduitList({ ligne, dark = false }: { ligne: Ligne; dark?: boolean }) {
  return (
    <ul className={`border-t ${dark ? 'border-white/15' : 'border-line'}`}>
      {ligne.produits.map((p) => (
        <li key={p.t} className={`grid gap-2 border-b py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8 ${dark ? 'border-white/15' : 'border-line'}`}>
          <span>
            <span className="flex flex-wrap items-center gap-3">
              <span className="text-lg font-semibold tracking-tight">{p.t}</span>
              {p.status && (
                <span className={`rounded-full px-2.5 py-0.5 font-mono text-[11.5px] ${p.status === 'disponible' ? 'bg-blue text-white' : dark ? 'bg-white/10 text-steel-300' : 'bg-steel-100 text-ink-2'}`}>{statusLabel[p.status]}</span>
              )}
            </span>
            {p.x && <span className={`mt-1 block text-[15px] ${dark ? 'text-steel-300' : 'text-ink-2'}`}>{p.x}</span>}
          </span>
          {p.price && <span className="font-semibold sm:text-right">{p.price}</span>}
        </li>
      ))}
    </ul>
  );
}

/** Les quatre lignes, côte à côte (accueil, à propos). */
/** Les quatre lignes d'offre. `colored` (test couleurs v3, accueil) : pastille et lueur à la couleur du pôle. */
export function LignesGrid({ colored = false, emblems }: { colored?: boolean; emblems?: Array<() => React.ReactNode> }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
      {lignes.map((l, i) => (
        <Link key={l.slug} href={l.href} className={`group relative flex flex-col bg-white p-8 transition-colors sm:p-10 ${colored ? `pole-card pole-${l.slug}` : 'hover:bg-steel-50'}`}>
          <div className="flex items-center justify-between">
            {colored ? (
              <span className="pole-pill"><span className="pole-ico"><PillarGlyph slug={l.slug} size={11} /></span>0{i + 1} · {l.pillar}</span>
            ) : (
              <span className="font-mono text-[12.5px] text-blue">0{i + 1} · {l.pillar}</span>
            )}
          </div>
          {emblems?.[i] && React.createElement(emblems[i])}
          <h3 className="mt-10 text-3xl font-semibold tracking-tight">{l.brand}</h3>
          <p className="mt-2 text-[15px] font-medium text-ink-2">{l.public}</p>
          <p className="mt-4 flex-1 text-base leading-relaxed text-ink-2">{l.claim}</p>
          <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium">
            Voir l&apos;offre {l.name}<span className={`transition-transform group-hover:translate-x-1 ${colored ? 'pole-text' : ''}`} aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
