import Link from 'next/link';
import type { Article } from '@/lib/content';
import { formatDate } from '@/lib/content';
import { getRubrique, rubriques } from '@/lib/rubriques';
import { Cover } from './Cover';

export const rubriqueLabel = (a: Article) => getRubrique(a.rubrique)?.label ?? '';
const href = (a: Article) => `/publications/${a.slug}/`;

export function Meta({ a, author = false, className = '' }: { a: Article; author?: boolean; className?: string }) {
  return (
    <p className={`text-[13px] text-muted ${className}`}>
      {author && <>{a.author} · </>}
      <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingTime} min
    </p>
  );
}

export function Kicker({ a, className = '' }: { a: Article; className?: string }) {
  return <span className={`label-mono text-blue ${className}`}>{rubriqueLabel(a)}<span className="text-muted"> · {a.type}</span></span>;
}

/** Barre de rubriques, collée sous l'en-tête. */
export function RubriqueBar({ active }: { active?: string }) {
  const items = [{ slug: '', label: 'Toutes' }, ...rubriques];
  return (
    <nav aria-label="Catégories de publications" className="sticky top-16 z-30 border-y border-line bg-white/95 backdrop-blur lg:top-[72px]">
      <ul className="wrap no-scrollbar flex gap-1 overflow-x-auto">
        {items.map((r) => {
          const on = (active ?? '') === r.slug;
          return (
            <li key={r.slug} className="shrink-0">
              <Link href={r.slug ? `/publications/categorie/${r.slug}/` : '/publications/'} aria-current={on ? 'page' : undefined}
                className={`relative flex h-12 items-center px-3 text-[14px] font-medium transition-colors ${on ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                {r.label}
                {on && <span className="absolute inset-x-3 bottom-0 h-0.5 bg-blue" aria-hidden="true" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Article principal de la une. */
export function LeadStory({ a }: { a: Article }) {
  return (
    <Link href={href(a)} className="story group block">
      <Cover slug={a.slug} rubrique={a.rubrique} tone="dark" className="aspect-[16/9] rounded-md" />
      <Kicker a={a} className="mt-6 block" />
      <h2 className="mt-3 text-[clamp(1.9rem,1.2rem+2.2vw,3.1rem)] font-semibold leading-[1.06] tracking-tight text-balance group-hover:text-ink-2">{a.title}</h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-2">{a.description}</p>
      <Meta a={a} author className="mt-5" />
    </Link>
  );
}

/** Article secondaire avec vignette à droite. */
export function SideStory({ a }: { a: Article }) {
  return (
    <Link href={href(a)} className="story group grid grid-cols-[1fr_auto] gap-5 border-b border-line py-5 first:pt-0 last:border-0">
      <span>
        <Kicker a={a} />
        <span className="mt-2 block text-[17px] font-semibold leading-snug tracking-tight text-pretty group-hover:text-ink-2">{a.title}</span>
        <Meta a={a} className="mt-2" />
      </span>
      <Cover slug={a.slug} rubrique={a.rubrique} className="aspect-square w-24 rounded-md sm:w-28" />
    </Link>
  );
}

/** Carte avec visuel au-dessus. */
export function StoryCard({ a, tone }: { a: Article; tone?: 'dark' | 'light' }) {
  return (
    <Link href={href(a)} className="story group flex flex-col">
      <Cover slug={a.slug} rubrique={a.rubrique} tone={tone} className="aspect-[4/3] rounded-md" />
      <Kicker a={a} className="mt-5" />
      <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-balance group-hover:text-ink-2">{a.title}</h3>
      <Meta a={a} className="mt-3" />
    </Link>
  );
}

/** Ligne de texte seul, pour les rubriques. */
export function TextStory({ a }: { a: Article }) {
  return (
    <Link href={href(a)} className="group flex flex-col border-t border-line pt-5">
      <h3 className="text-lg font-semibold leading-snug tracking-tight text-balance group-hover:text-blue">{a.title}</h3>
      <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink-2">{a.description}</p>
      <Meta a={a} className="mt-auto pt-4" />
    </Link>
  );
}
