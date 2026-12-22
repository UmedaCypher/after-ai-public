import type { PillarSlug } from '@/lib/site';

/**
 * Pictogramme de chaque pôle : la version réduite de son emblème (components/Embleme.tsx).
 * Observatoire : des orbites. Académie : des plans empilés. Business : un carré qui pivote et monte. Territoires : des courbes de niveau.
 */
export function PillarGlyph({ slug, size = 14, className = '' }: { slug: PillarSlug; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {slug === 'observatoire' && (<><ellipse cx="8" cy="8" rx="7" ry="3" transform="rotate(-38 8 8)" opacity=".65" /><circle cx="8" cy="8" r="4.6" /><circle cx="8" cy="8" r="1.3" fill="currentColor" stroke="none" /></>)}
      {slug === 'academie' && (<><path d="M1.5 5.2L8 2l6.5 3.2L8 8.4z" fill="currentColor" fillOpacity=".22" /><path d="M1.5 8.2L8 11.4l6.5-3.2" opacity=".8" /><path d="M1.5 11.2L8 14.4l6.5-3.2" opacity=".55" /></>)}
      {slug === 'business' && (<><rect x="1.4" y="7" width="7.6" height="7.6" rx="1.6" opacity=".55" /><path d="M10 1.4l4.6 4.6-4.6 4.6L5.4 6z" fill="currentColor" fillOpacity=".22" /></>)}
      {slug === 'territoires' && (<><path d="M1.5 7.2C1.3 3.8 3.6 3 5.4 2.9 7.7 2.7 8.8 1.2 11.2 2.3c2.7 1.2 4.4 4.7 2.7 7.3-1.5 2.2-3.7 1.9-5.4 3.5-2.2 1.9-6.7.2-7-5.9z" opacity=".7" /><path d="M4.7 7.4C4.7 5.8 6 5.7 7.2 5.5c1.3-.2 2-1 3.2-.3 1.3.8 1.7 2.6.5 3.6-.9.7-1.9.6-2.8 1.2-1.4 1-3.4.2-3.4-2.6z" fill="currentColor" fillOpacity=".22" /></>)}
    </svg>
  );
}

/** Étiquette de pôle pour le haut des pages : pictogramme sur dégradé, numéro, nom. */
export function PillarLabel({ slug, n, label, inverse = false }: { slug: PillarSlug; n: string; label: string; inverse?: boolean }) {
  return (
    <p className="flex items-center gap-3">
      <span className={`flex h-7 w-7 items-center justify-center rounded-[10px] bg-spectre text-white`}>
        <PillarGlyph slug={slug} size={16} />
      </span>
      <span className={`label-mono ${inverse ? 'text-steel-300' : ''}`}><span className={inverse ? 'text-white' : 'text-blue'}>{n}</span><span className={inverse ? 'text-steel-300' : 'text-steel-500'}> / 04 · </span>{label}</span>
    </p>
  );
}
