'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { nav, primaryAction, site } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname.startsWith(href);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : ''; }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-line bg-white lg:h-[72px]">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Aller au contenu
        </a>
        <Link href="/" aria-label={`${site.name}, accueil`} className="shrink-0"><Logo /></Link>

        <nav className="hidden h-full lg:block" aria-label="Navigation principale">
          <ul className="flex h-full items-center gap-0.5">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} className="flex h-full items-center">
                  <Link href={item.href} aria-current={active ? 'page' : undefined}
                    className={`relative flex h-full items-center px-3 text-[15px] font-medium transition-colors ${active ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                    {item.label}
                    {active && <span className="absolute inset-x-3 bottom-0 h-0.5 bg-blue" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center lg:flex">
          <Link href={primaryAction.href} className="btn-primary">{primaryAction.label}</Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md border border-line lg:hidden"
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

      {open && (
        <div id="menu-mobile" className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-white px-6 pb-8 pt-4 lg:hidden">
          <ul className="flex flex-col">
            {[{ href: '/', label: 'Accueil' }, ...nav].map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} aria-current={(item.href === '/' ? pathname === '/' : isActive(item.href)) ? 'page' : undefined}
                  className="flex h-14 items-center justify-between text-2xl font-medium tracking-tight">
                  {item.label}<span className="text-steel-300" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={primaryAction.href} className="btn-primary mt-8 w-full">{primaryAction.label}</Link>
        </div>
      )}
    </header>
  );
}
