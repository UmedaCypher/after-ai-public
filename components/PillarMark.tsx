import type { PillarSlug } from '@/lib/site';

/**
 * Pictogramme de chaque pôle, dessiné au trait comme les illustrations du site.
 * Observatoire : une lentille. Académie : des marches. Business : une flèche qui monte. Territoires : un quadrillage.
 */
export function PillarGlyph({ slug, size = 14, className = '' }: { slug: PillarSlug; size?: number; className?: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className={`shrink-0 ${className}`}>
      {slug === 'observatoire' && (<><circle cx="8" cy="8" r="6" {...common} /><circle cx="8" cy="8" r="1.75" fill="currentColor" /></>)}
      {slug === 'academie' && <path d="M2 14h4v-4h4V6h4V2" {...common} />}
      {slug === 'business' && (<><path d="M3 13L13 3" {...common} /><path d="M6 3h7v7" {...common} /></>)}
      {slug === 'territoires' && (<><rect x="2" y="2" width="12" height="12" rx="1.5" {...common} /><path d="M8 2v12M2 8h12" {...common} /><rect x="8" y="8" width="6" height="6" fill="currentColor" opacity=".35" /></>)}
    </svg>
  );
}

/** Étiquette de pôle pour le haut des pages : pictogramme bleu, numéro, nom. */
export function PillarLabel({ slug, n, label, inverse = false }: { slug: PillarSlug; n: string; label: string; inverse?: boolean }) {
  return (
    <p className="flex items-center gap-3">
      <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${inverse ? 'bg-blue text-white' : 'bg-blue-soft text-blue'}`}>
        <PillarGlyph slug={slug} size={14} />
      </span>
      <span className={`label-mono ${inverse ? 'text-steel-300' : ''}`}><span className={inverse ? 'text-white' : 'text-blue'}>{n}</span><span className={inverse ? 'text-steel-500' : 'text-steel-300'}> / 04 · </span>{label}</span>
    </p>
  );
}
