import Link from 'next/link';
import { getRubrique } from '@/lib/rubriques';
import type { ReactNode } from 'react';
import type { Article, Exposure } from '@/lib/content';
import { formatDate } from '@/lib/content';
import { Glow } from './Glow';

export function PageHero({ label, title, lead, children, aside }: { label: string; title: ReactNode; lead: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Glow />
      <div className={`wrap relative pb-20 pt-20 sm:pb-28 sm:pt-28 ${aside ? 'grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24' : ''}`}>
        <div className="enter">
          <p className="label-mono">{label}</p>
          <h1 className="t-h1 mt-6 max-w-4xl">{title}</h1>
          <p className="t-lead measure mt-7 text-ink-2">{lead}</p>
          {children && <div className="mt-10 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
        {aside && <div className="enter relative [animation-delay:200ms]">{aside}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ label, title, aside }: { label?: string; title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <div className="max-w-4xl">
        {label && <p className="label-mono">{label}</p>}
        <h2 className={`t-h2 ${label ? 'mt-5' : ''}`}>{title}</h2>
      </div>
      {aside}
    </div>
  );
}

export function CtaBand(props: { title: ReactNode; text: string; href: string; label: string; secondaryHref?: string; secondaryLabel?: string }) {
  return (
    <section className="wrap section-y">
      <div className="relative overflow-hidden rounded-3xl bg-ground-dark px-8 py-16 sm:px-16 sm:py-24">
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-blue/25 blur-[120px]" />
        <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_left,#000,transparent_70%)]" />
        <div className="relative max-w-2xl">
          <h2 className="t-h2 text-white">{props.title}</h2>
          <p className="t-lead mt-6 text-steel-300">{props.text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={props.href} className="btn-inverse">{props.label}</Link>
            {props.secondaryHref && (
              <Link href={props.secondaryHref} className="btn border border-white/20 text-white hover:border-white">{props.secondaryLabel}</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/actualites/${article.slug}/`} className="card-link group flex h-full flex-col">
      <div className="flex items-center justify-between">
        <span className="chip">{getRubrique(article.rubrique)?.short}</span>
        <span className="label-mono">{article.readingTime} min</span>
      </div>
      <h3 className="t-h3 mt-8 font-semibold leading-snug">{article.title}</h3>
      <p className="mt-3 flex-1 text-base leading-relaxed text-ink-2">{article.description}</p>
      <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
        <time dateTime={article.date} className="label">{formatDate(article.date)}</time>
        <span className="text-ink transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

const exposureStyles: Record<Exposure, { cls: string; bars: number }> = {
  forte: { cls: 'bg-ink text-white', bars: 3 },
  moyenne: { cls: 'bg-blue-soft text-blue-deep', bars: 2 },
  modérée: { cls: 'bg-steel-100 text-ink-2', bars: 1 },
};

export function ExposureBadge({ level }: { level: Exposure }) {
  const s = exposureStyles[level];
  return (
    <span className={`inline-flex h-7 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 text-[13px] font-medium ${s.cls}`}>
      <span className="flex items-end gap-[2px]" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <span key={i} className={`w-[3px] rounded-full ${i <= s.bars ? 'bg-current' : 'bg-current opacity-25'}`} style={{ height: 4 + i * 3 }} />
        ))}
      </span>
      Exposition {level}
    </span>
  );
}
