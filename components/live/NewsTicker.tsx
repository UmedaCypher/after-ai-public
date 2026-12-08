import Link from 'next/link';
import type { Article } from '@/lib/content';

/** Fil « en continu » des derniers articles, qui défile. */
export function NewsTicker({ items }: { items: Article[] }) {
  const fmt = (iso: string) => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(new Date(iso));
  const row = [...items, ...items];
  return (
    <div className="ticker relative flex items-center overflow-hidden border-b border-line bg-ground-dark text-white">
      <span className="relative z-10 flex h-11 shrink-0 items-center gap-2 bg-blue px-4 font-mono text-[12.5px] font-medium">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />En continu
      </span>
      <div className="marquee ticker-track">
        {row.map((a, i) => (
          <Link key={i} href={`/actualites/${a.slug}/`} className="flex h-11 items-center gap-3 whitespace-nowrap pl-8 text-[14px] text-steel-300 hover:text-white">
            <span className="font-mono text-[12px] text-steel-500">{fmt(a.date)}</span>{a.title}<span className="ml-5 h-1 w-1 rounded-full bg-steel-500" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}
