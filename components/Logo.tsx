export function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill={light ? '#f7f4ee' : '#1f4d3f'} />
        <path d="M7 20.5a9 9 0 0 1 18 0" fill="none" stroke="#e2702f" strokeWidth="3" strokeLinecap="round" />
        <path d="M5.5 24h21" stroke={light ? '#1f4d3f' : '#f7f4ee'} strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className={`font-display text-xl font-semibold tracking-tight ${light ? 'text-paper' : 'text-ink'}`}>
        After <span className="text-sun">ai</span>
      </span>
    </span>
  );
}
