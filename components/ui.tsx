import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Article, Exposure } from '@/lib/content';
import { formatDate } from '@/lib/content';

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="border-b border-line/70">
      <div className="container-page py-16 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function CtaBand(props: { title: string; text: string; href: string; label: string; secondaryHref?: string; secondaryLabel?: string }) {
  return (
    <section className="container-page mt-24">
      <div className="relative overflow-hidden rounded-3xl bg-forest px-8 py-12 sm:px-12 sm:py-14">
        <svg className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 opacity-30" viewBox="0 0 200 200" aria-hidden="true">
          <path d="M20 150a80 80 0 0 1 160 0" fill="none" stroke="#e2702f" strokeWidth="14" strokeLinecap="round" />
          <path d="M50 150a50 50 0 0 1 100 0" fill="none" stroke="#f7f4ee" strokeWidth="6" strokeLinecap="round" />
        </svg>
        <div className="relative max-w-2xl">
          <h2 className="text-3xl text-paper sm:text-4xl">{props.title}</h2>
          <p className="mt-4 text-lg text-paper/80">{props.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={props.href} className="btn-accent">{props.label}</Link>
            {props.secondaryHref && (
              <Link href={props.secondaryHref} className="btn border border-paper/30 text-paper hover:border-paper">{props.secondaryLabel}</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/articles/${article.slug}/`} className="card group flex h-full flex-col transition-colors hover:border-ink/30">
      <div className="flex items-center gap-3 text-xs text-ink-soft">
        <span className="tag">{article.category}</span>
        <span>{article.readingTime} min de lecture</span>
      </div>
      <h3 className="mt-4 text-xl leading-snug group-hover:text-forest">{article.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{article.description}</p>
      <time dateTime={article.date} className="mt-5 text-xs text-ink-soft">{formatDate(article.date)}</time>
    </Link>
  );
}

const exposureStyles: Record<Exposure, string> = {
  forte: 'bg-sun-soft text-[#9a4316]',
  moyenne: 'bg-[#f6efcf] text-[#6b5a10]',
  modérée: 'bg-mist text-forest',
};

export function ExposureBadge({ level }: { level: Exposure }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${exposureStyles[level]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />Exposition {level}
    </span>
  );
}
