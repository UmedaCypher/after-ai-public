'use client';

import Link from 'next/link';
import { useRef, useState, type KeyboardEvent } from 'react';
import type { Article } from '@/lib/content';
import type { Rubrique } from '@/lib/rubriques';
import { Cover } from './Cover';

export type ExplorerArticle = Pick<Article, 'slug' | 'title' | 'description' | 'date' | 'readingTime' | 'rubrique' | 'exemple'>;
export interface ExplorerSection { rubrique: Rubrique; count: number; items: ExplorerArticle[] }

const fmt = (iso: string) => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
const href = (a: ExplorerArticle) => `/actualites/${a.slug}/`;

function Meta({ a }: { a: ExplorerArticle }) {
  return <p className="text-[13px] text-muted"><time dateTime={a.date}>{fmt(a.date)}</time> · {a.readingTime} min</p>;
}

/** Rubriques en onglets : la liste à gauche, la sélection en images à droite. */
export function RubriqueExplorer({ sections }: { sections: ExplorerSection[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = sections[active];
  const [lead, ...rest] = s.items;

  const onKey = (e: KeyboardEvent) => {
    const n = sections.length;
    const next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    let i = active;
    if (next) i = (active + next + n) % n;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = n - 1;
    else return;
    e.preventDefault();
    setActive(i);
    tabs.current[i]?.focus();
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-4">
        <p className="label-mono">Explorer par rubrique</p>
        <h2 className="mt-3 t-h2">Choisissez un angle.</h2>
        <div role="tablist" aria-label="Rubriques" aria-orientation="vertical" onKeyDown={onKey}
          className="no-scrollbar -mx-6 mt-8 flex gap-2 overflow-x-auto px-6 sm:-mx-12 sm:px-12 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
          {sections.map((x, i) => {
            const on = i === active;
            return (
              <button key={x.rubrique.slug} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab"
                id={`rub-tab-${x.rubrique.slug}`} aria-controls="rub-panel" aria-selected={on} tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`group relative flex shrink-0 items-baseline gap-4 rounded-full border px-4 py-2 text-left transition-colors lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-5 ${on ? 'border-ink bg-ink text-white lg:bg-transparent lg:text-ink' : 'border-line text-muted hover:text-ink'}`}>
                <span className={`hidden font-mono text-[12px] lg:inline ${on ? 'text-blue' : 'text-steel-400'}`}>{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[15px] font-medium lg:text-2xl lg:font-semibold lg:tracking-tight">{x.rubrique.label}</span>
                <span className="ml-auto hidden font-mono text-[12px] lg:inline">{x.count}</span>
                <span aria-hidden="true" className={`absolute bottom-[-1px] left-0 hidden h-0.5 bg-blue transition-[width] duration-500 ease-out lg:block ${on ? 'w-full' : 'w-0'}`} />
              </button>
            );
          })}
        </div>
      </div>

      <div id="rub-panel" role="tabpanel" aria-labelledby={`rub-tab-${s.rubrique.slug}`} className="min-w-0 lg:col-span-8">
        <div key={s.rubrique.slug} className="explorer-in">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
            <p className="max-w-lg text-[15px] leading-relaxed text-ink-2">{s.rubrique.text}</p>
            <Link href={`/actualites/rubrique/${s.rubrique.slug}/`} className="text-[15px] font-medium text-blue hover:text-ink">
              Toute la rubrique ({s.count}) →
            </Link>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-12">
            <Link href={href(lead)} className={`story group flex flex-col ${rest.length ? 'md:col-span-7' : 'md:col-span-12'}`}>
              <Cover slug={lead.slug} rubrique={lead.rubrique} tone="dark" className="aspect-[4/3] rounded-xl" />
              <h3 className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-balance group-hover:text-ink-2">{lead.title}</h3>
              <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-ink-2">{lead.description}</p>
              <div className="mt-4"><Meta a={lead} /></div>
            </Link>
            {rest.length > 0 && (
              <ul className="md:col-span-5">
                {rest.map((a) => (
                  <li key={a.slug} className="border-b border-line py-5 first:pt-0 last:border-0">
                    <Link href={href(a)} className="story group grid grid-cols-[1fr_auto] gap-4">
                      <span>
                        <span className="block text-[16px] font-semibold leading-snug tracking-tight text-pretty group-hover:text-ink-2">{a.title}</span>
                        <span className="mt-2 block"><Meta a={a} /></span>
                      </span>
                      <Cover slug={a.slug} rubrique={a.rubrique} className="aspect-square w-20 rounded-lg sm:w-24" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
