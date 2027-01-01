'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';
import { Embleme } from './Embleme';
import { PillarGlyph } from './PillarMark';
import { activeNavItem, nav, primaryAction, site, type NavItem } from "@/lib/site";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
      <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MegaPanel({ item, id, onLeave }: { item: NavItem; id: string; onLeave: () => void }) {
  return (
    <div id={id} className="mega-panel absolute left-1/2 top-[calc(100%+6px)] w-[min(1180px,calc(100vw-2rem))] -translate-x-1/2 rounded-3xl border border-white/90" onMouseLeave={onLeave}>
      <div className="grid grid-cols-12 gap-8 px-10 py-10">
        <div className="col-span-3">
          <p className="label-mono flex items-center gap-2">
            {item.pillar && <><PillarGlyph slug={item.pillar.slug} size={13} className="text-blue" /><span className="text-blue">{item.pillar.n}</span></>}
            {item.label}
          </p>
          <Link href={item.href} className="mt-3 inline-flex items-center gap-2 text-[15px] font-medium text-ink hover:text-blue">
            Voir la rubrique <span aria-hidden="true">→</span>
          </Link>
          {item.pillar && <div className={`pole-${item.pillar.slug} mt-6 max-w-[190px]`}><Embleme slug={item.pillar.slug} /></div>}
        </div>
        <ul className="col-span-5 flex flex-col [&>li:first-child>a]:pt-0">
          {item.links?.map((l) => (
            <li key={l.href + l.label}>
              <Link href={l.href} className="group flex items-start justify-between gap-6 border-b border-line py-5">
                <span>
                  <span className="block text-[17px] font-medium tracking-tight text-ink group-hover:text-blue">{l.label}</span>
                  <span className="mt-1 block text-sm text-muted">{l.text}</span>
                </span>
                <span className="mt-1 text-steel-300 transition-transform group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        {item.feature && (
          <Link href={item.feature.href} className="group relative col-span-4 flex flex-col justify-between overflow-hidden rounded-2xl bg-night p-6 text-white">
            <span className="label-mono relative text-steel-300">{item.feature.label}</span>
            <span className="relative mt-10">
              <span className="block text-xl font-medium tracking-tight">{item.feature.title}</span>
              <span className="mt-2 block text-sm text-steel-300">{item.feature.text}</span>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                Commencer <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeItem = activeNavItem(pathname);
  const isActive = (href: string) => activeItem?.href === href;

  useEffect(() => { setOpen(false); setMega(null); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(null); setOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openSoon = (href: string) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(href), 90);
  };
  const closeSoon = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(null), 160);
  };
  const keep = () => { if (timer.current) clearTimeout(timer.current); };

  const current = nav.find((i) => i.href === mega && i.links);
  // Sur l'accueil, la barre se fond dans le héros tant qu'on n'a pas défilé ; ailleurs elle reste en verre.
  const glass = scrolled || pathname !== '/';

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 h-16 lg:h-[72px] ${glass ? 'is-glass' : ''}`}>
      <div className="wrap flex h-full items-center justify-between gap-4 xl:gap-8">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Aller au contenu
        </a>
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" aria-label={`${site.name}, accueil`} className="shrink-0"><Logo /></Link>
          {/* Sur mobile, la navigation est repliée : on rappelle la rubrique à côté du logo. */}
          {activeItem && (
            <Link href={activeItem.href} className="flex min-w-0 items-center gap-2 border-l border-line pl-3 text-[15px] font-medium text-ink lg:hidden">
              {activeItem.pillar && <PillarGlyph slug={activeItem.pillar.slug} size={14} className="text-blue" />}
              <span className="truncate">{activeItem.label}</span>
            </Link>
          )}
        </div>

        <nav className="hidden lg:block" aria-label="Navigation principale" onMouseLeave={closeSoon}>
          <ul className="nav-pill flex items-center gap-0.5 rounded-full p-1">
            {nav.map((item) => {
              const active = isActive(item.href);
              const expanded = mega === item.href;
              const base = `group relative flex h-9 items-center gap-1 rounded-full px-2.5 text-[14px] xl:gap-1.5 xl:text-[15px] xl:px-3.5 font-medium transition-[color,background-color,box-shadow] ${active ? 'nav-on text-ink' : expanded ? 'bg-white/70 text-ink' : 'text-ink-2 hover:bg-white/60 hover:text-ink'}`;
              const glyph = item.pillar && (
                <PillarGlyph slug={item.pillar.slug} size={13} className={`hidden xl:block transition-colors ${active ? 'text-blue' : 'text-steel-500 group-hover:text-blue'}`} />
              );
              return (
                <li key={item.href} className="flex items-center">
                  {item.links ? (
                    <button
                      type="button"
                      className={base}
                      aria-expanded={expanded}
                      aria-controls={`mega-${item.label}`}
                      onMouseEnter={() => openSoon(item.href)}
                      onClick={() => setMega(expanded ? null : item.href)}
                    >
                      {glyph}{item.label}<Chevron open={expanded} />
                      {active && <span className="sr-only"> (rubrique actuelle)</span>}
                                          </button>
                  ) : (
                    <Link href={item.href} aria-current={active ? 'page' : undefined} className={base} onMouseEnter={closeSoon}>
                      {glyph}{item.label}
                                          </Link>
                  )}
                </li>
              );
            })}
          </ul>
          {current && (
            <div onMouseEnter={keep}>
              <MegaPanel item={current} id={`mega-${current.label}`} onLeave={closeSoon} />
            </div>
          )}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {site.comptes && <Link href="/compte/" className="whitespace-nowrap text-[14px] text-ink-2 hover:text-ink">Mon compte</Link>}
          <Link href={primaryAction.href} className="btn-primary">{primaryAction.label}</Link>
        </div>

        <button
          type="button"
          className="nav-pill flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open
              ? <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              : <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {current && <div className="mega-scrim fixed inset-x-0 bottom-0 top-0 -z-10 hidden bg-ink/10 lg:block" aria-hidden="true" onMouseEnter={closeSoon} onClick={() => setMega(null)} />}

      {open && (
        <div id="menu-mobile" className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-white px-6 pb-8 pt-4 lg:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
              <li key={item.href} className="relative border-b border-line py-3">
                {active && <span className="absolute -left-6 top-4 h-9 w-[3px] rounded-r-full bg-blue" aria-hidden="true" />}
                <Link href={item.href} aria-current={active ? 'page' : undefined} className={`flex h-11 items-center gap-3 text-2xl font-medium tracking-tight ${active ? 'text-ink' : ''}`}>
                  {item.pillar
                    ? <PillarGlyph slug={item.pillar.slug} size={18} className={active ? 'text-blue' : 'text-steel-500'} />
                    : <span className="w-[18px]" aria-hidden="true" />}
                  <span className="flex-1">{item.label}</span>
                  {active
                    ? <span className="label-mono text-blue">Vous êtes ici</span>
                    : <span className="text-steel-300" aria-hidden="true">→</span>}
                </Link>
                {item.links && (
                  <ul className="mb-1 ml-[9px] mt-1 flex flex-col gap-0.5 border-l border-line pl-[21px]">
                    {item.links.map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={l.href} className="flex h-9 items-center text-[15px] text-muted">{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              );
            })}
          </ul>
          <Link href={primaryAction.href} className="btn-primary mt-8 w-full">{primaryAction.label}</Link>
          {site.comptes && <Link href="/compte/" className="btn-secondary mt-3 w-full">Mon compte</Link>}
        </div>
      )}
    </header>
  );
}
