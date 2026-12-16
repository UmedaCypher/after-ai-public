'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, primaryAction, site } from '@/lib/site';

/** Logo de la piste : le disque d'origine, arc braise (un horizon, ou le bord d'une éclipse). */
export function LogoCrepuscule({ light = true }: { light?: boolean }) {
  const ink = light ? '#ffffff' : '#1a1222';
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill={ink} />
        <path d="M6.5 15.5a6 6 0 0 1 11 0" fill="none" stroke="#ff4f1a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className={`text-[19px] font-semibold tracking-[-0.03em] ${light ? 'text-white' : 'text-encre'}`}>
        Institut<span className={`ml-[0.3em] font-medium tabular-nums ${light ? 'text-brume-2' : 'text-encre-2'}`}>1801</span>
      </span>
    </span>
  );
}

/**
 * En-tête des pistes : transparent sur le ciel du héros, puis aplat une fois la page défilée.
 * `after` : couleur de l'aplat après défilement (nuit pour Éclipse, sable pour Horizon).
 */
export function HeaderCrepuscule({ after = 'dark' }: { after?: 'dark' | 'light' }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : ''; }, [open]);

  const light = !scrolled || after === 'dark' || open;
  const bg = open ? 'bg-nuit' : scrolled ? (after === 'dark' ? 'bg-nuit/92 backdrop-blur-md border-white/10' : 'bg-sable/92 backdrop-blur-md border-encre/10') : 'border-white/10';
  const items = nav.filter((i) => i.pillar || i.href === '/actualites/');

  return (
    <header className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-colors duration-300 lg:h-[72px] ${bg}`}>
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:rounded-full focus:bg-braise focus:px-4 focus:py-2 focus:text-nuit">Aller au contenu</a>
        <Link href="/" aria-label={`${site.name}, accueil`}><LogoCrepuscule light={light} /></Link>
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className={`flex h-10 items-center rounded-full px-3.5 text-[15px] font-medium transition-colors ${light ? 'text-brume hover:text-white' : 'text-encre-2 hover:text-encre'}`}>{i.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <Link href={primaryAction.href} className="btn-braise">{primaryAction.label}</Link>
        </div>
        <button
          type="button"
          className={`flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${light ? 'border-white/25 text-white' : 'border-encre/20 text-encre'}`}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open ? <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /> : <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
          </svg>
        </button>
      </div>
      {open && (
        <div id="menu-mobile" className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-nuit px-6 pb-8 pt-4 lg:hidden">
          <ul>
            {items.map((i) => (
              <li key={i.href} className="border-b border-white/10">
                <Link href={i.href} onClick={() => setOpen(false)} className="flex h-16 items-center justify-between text-2xl font-medium tracking-tight text-white">
                  {i.label}<span className="text-brume-2" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={primaryAction.href} className="btn-braise mt-8 w-full">{primaryAction.label}</Link>
        </div>
      )}
    </header>
  );
}

const versions = [
  { href: '/', label: 'Actuelle' },
  { href: '/accueil/eclipse/', label: 'Éclipse' },
  { href: '/accueil/horizon/', label: 'Horizon' },
];

/** Bascule entre les versions, le temps de choisir une direction. */
export function VersionSwitch() {
  const pathname = usePathname();
  return (
    <nav aria-label="Comparer les versions de l'accueil" className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <ul className="flex items-center gap-1 rounded-full border border-white/15 bg-nuit/90 p-1 text-[13px] font-medium shadow-[0_12px_32px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md">
        <li className="hidden px-3 text-brume-2 sm:block">Version</li>
        {versions.map((v) => {
          const on = pathname === v.href || pathname === v.href.replace(/\/$/, '');
          return (
            <li key={v.href}>
              <Link href={v.href} aria-current={on ? 'page' : undefined} className={`flex h-9 items-center rounded-full px-4 transition-colors ${on ? 'bg-braise text-nuit' : 'text-brume hover:text-white'}`}>{v.label}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
