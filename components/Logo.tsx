import { site } from '@/lib/site';

export function Logo({ inverse = false, className = '' }: { inverse?: boolean; className?: string }) {
  const ink = inverse ? '#ffffff' : '#091734';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill={ink} />
        <path d="M6.5 15.5a6 6 0 0 1 11 0" fill="none" stroke={inverse ? '#2154d5' : '#5b8cff'} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className={`text-[19px] font-semibold tracking-[-0.03em] ${inverse ? 'text-white' : 'text-ink'}`}>
        {site.name.replace(/\s*\d+$/, '')}
        {/\d+$/.test(site.name) && (
          <span className={`ml-[0.3em] font-medium tabular-nums ${inverse ? 'text-steel-300' : 'text-steel-500'}`}>{site.name.match(/\d+$/)?.[0]}</span>
        )}
      </span>
    </span>
  );
}
