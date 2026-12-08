import Link from 'next/link';
import { getRubrique } from '@/lib/rubriques';
import type { ReactNode } from 'react';
import type { Article, Exposure } from '@/lib/content';
import { formatDate } from '@/lib/content';
import { Glow } from './Glow';

/** En-tête de page éditorial : sur-titre, titre, chapeau, actions, éventuel visuel. */
export function PageHero({ label, title, lead, children, aside, status }: { label: string; title: ReactNode; lead: ReactNode; children?: ReactNode; aside?: ReactNode; status?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Glow />
      <div className={`wrap relative pb-20 pt-16 sm:pb-24 sm:pt-24 ${aside ? 'grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24' : ''}`}>
        <div className="enter">
          <div className="flex flex-wrap items-center gap-3">
            <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />{label}</p>
            {status && <StatusTag>{status}</StatusTag>}
          </div>
          <h1 className="t-h1 mt-6 max-w-4xl">{title}</h1>
          <div className="t-lead measure mt-7 text-ink-2">{lead}</div>
          {children && <div className="mt-10 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
        {aside && <div className="enter relative [animation-delay:200ms]">{aside}</div>}
      </div>
    </section>
  );
}

/** Étiquette d'état de maturité : « En développement », « Projet pilote »… */
export function StatusTag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex h-6 items-center gap-1.5 rounded border px-2 font-mono text-[11.5px] font-medium ${dark ? 'border-white/20 text-steel-300' : 'border-line-strong text-ink-2'}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-blue" aria-hidden="true" />{children}
    </span>
  );
}

/** En-tête de section, avec numéro facultatif (registre éditorial). */
export function SectionHead({ label, title, aside, num, lead, dark = false }: { label?: string; title: ReactNode; aside?: ReactNode; num?: string; lead?: ReactNode; dark?: boolean }) {
  return (
    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div className="max-w-4xl">
        {label && (
          <p className={`kicker ${dark ? '!text-steel-500' : ''}`}>
            {num && <span className="text-blue">{num}</span>}
            {num && <span className={`h-px w-6 ${dark ? 'bg-white/20' : 'bg-line-strong'}`} aria-hidden="true" />}
            {label}
          </p>
        )}
        <h2 className={`t-h2 ${label ? 'mt-5' : ''} ${dark ? 'text-white' : ''}`}>{title}</h2>
        {lead && <div className={`t-lead measure mt-6 ${dark ? 'text-steel-300' : 'text-ink-2'}`}>{lead}</div>}
      </div>
      {aside}
    </div>
  );
}

export function CtaBand(props: { label?: string; title: ReactNode; text: ReactNode; href: string; cta: string; secondaryHref?: string; secondaryLabel?: string; note?: string }) {
  return (
    <section className="bg-ground-dark text-white">
      <div className="wrap relative overflow-hidden py-24 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_left,#000,transparent_70%)]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            {props.label && <p className="kicker !text-steel-500"><span className="h-px w-6 bg-blue" aria-hidden="true" />{props.label}</p>}
            <h2 className={`t-h2 text-white ${props.label ? 'mt-5' : ''}`}>{props.title}</h2>
            <div className="t-lead mt-6 max-w-2xl text-steel-300">{props.text}</div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link href={props.href} className="btn-inverse">{props.cta}</Link>
            {props.secondaryHref && (
              <Link href={props.secondaryHref} className="btn border border-white/25 text-white hover:border-white">{props.secondaryLabel}</Link>
            )}
          </div>
        </div>
        {props.note && <p className="relative mt-8 text-[14px] text-steel-500">{props.note}</p>}
      </div>
    </section>
  );
}

/** Liste numérotée à filets, plutôt qu'une grille de cartes. */
export function RuledList({ items, cols = 2 }: { items: { t: string; x?: string }[]; cols?: 1 | 2 | 3 }) {
  const grid = cols === 3 ? 'md:grid-cols-3' : cols === 2 ? 'md:grid-cols-2' : '';
  return (
    <ol className={`grid border-t border-line ${grid} md:gap-x-10`}>
      {items.map((it, i) => (
        <li key={it.t} className="flex gap-5 border-b border-line py-5">
          <span className="font-mono text-[12.5px] leading-7 text-blue">{String(i + 1).padStart(2, '0')}</span>
          <span>
            <span className="block text-[17px] font-medium leading-snug tracking-tight text-ink">{it.t}</span>
            {it.x && <span className="mt-1.5 block text-[15px] leading-relaxed text-ink-2">{it.x}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Liste à puces sobre pour les publics, thématiques, formats. */
export function TagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => <li key={t} className="chip">{t}</li>)}
    </ul>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/publications/${article.slug}/`} className="group flex h-full flex-col border-t border-ink pt-5">
      <div className="flex items-center justify-between gap-3">
        <span className="label-mono text-blue">{getRubrique(article.rubrique)?.label}</span>
        <span className="label-mono">{article.type}</span>
      </div>
      <h3 className="t-h3 mt-5 font-semibold leading-snug group-hover:text-ink-2">{article.title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-2">{article.description}</p>
      <p className="mt-6 flex items-center justify-between text-[13px] text-muted">
        <span><time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readingTime} min</span>
        <span className="text-ink transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
      </p>
    </Link>
  );
}

const exposureStyles: Record<Exposure, { cls: string; bars: number }> = {
  forte: { cls: 'bg-ink text-white', bars: 3 },
  moyenne: { cls: 'bg-blue-soft text-blue-deep', bars: 2 },
  modérée: { cls: 'bg-steel-100 text-ink-2', bars: 1 },
};

/** Niveau d'exposition des tâches, estimation éditoriale (pas un risque de disparition). */
export function ExposureBadge({ level }: { level: Exposure }) {
  const s = exposureStyles[level];
  return (
    <span className={`inline-flex h-7 shrink-0 items-center gap-2 whitespace-nowrap rounded px-3 text-[13px] font-medium ${s.cls}`}>
      <span className="flex items-end gap-[2px]" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <span key={i} className={`w-[3px] rounded-full ${i <= s.bars ? 'bg-current' : 'bg-current opacity-25'}`} style={{ height: 4 + i * 3 }} />
        ))}
      </span>
      Exposition des tâches : {level}
    </span>
  );
}
