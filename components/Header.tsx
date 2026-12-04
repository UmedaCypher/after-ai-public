'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { nav } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname.startsWith(href);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-line bg-white lg:h-[72px]">
      <div className="wrap flex h-full items-center justify-between gap-8">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Aller au contenu
        </a>
        <Link href="/" aria-label="After ai, accueil" className="shrink-0"><Logo /></Link>

        <nav className="hidden lg:block" aria-label="Navigation principale">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`relative py-2 text-[15px] font-medium transition-colors ${isActive(item.href) ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {item.label}
                  {isActive(item.href) && <span className="absolute inset-x-0 -bottom-[23px] h-px bg-ink" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <Link href="/tarifs/" className="text-[15px] font-medium text-muted transition-colors hover:text-ink">Tarifs</Link>
          <Link href="/mon-metier/#diagnostic" className="btn-primary">Faire le diagnostic</Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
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
        <div id="menu-mobile" className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-white px-6 pb-8 pt-6 lg:hidden">
          <ul className="flex flex-col">
            {[...nav, { href: '/tarifs/', label: 'Tarifs' }].map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} className="flex h-14 items-center justify-between text-2xl font-medium tracking-tight">
                  {item.label}<span className="text-steel-300" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/mon-metier/#diagnostic" className="btn-primary mt-auto w-full">Faire le diagnostic</Link>
        </div>
      )}
    </header>
  );
}
