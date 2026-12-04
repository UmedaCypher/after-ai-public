'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { Logo } from './Logo';
import { nav } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const isActive = (href: string) => pathname.startsWith(href);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="After ai, accueil"><Logo /></Link>

        <nav className="hidden lg:block" aria-label="Navigation principale">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href) ? 'bg-mist text-forest' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/tarifs/" className="px-3 py-2 text-sm font-medium text-ink-soft hover:text-ink">Tarifs</Link>
          <Link href="/mon-metier/#diagnostic" className="btn-accent !py-2.5">Faire le diagnostic</Link>
        </div>

        <details ref={menu} className="group relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Fermer</span>
          </summary>
          <div className="absolute right-0 mt-3 w-72 rounded-2xl border border-line bg-paper p-3 shadow-xl shadow-ink/10">
            <ul className="flex flex-col">
              {[...nav, { href: '/tarifs/', label: 'Tarifs' }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-xl px-4 py-3 text-base hover:bg-mist">{item.label}</Link>
                </li>
              ))}
            </ul>
            <Link href="/mon-metier/#diagnostic" className="btn-accent mt-2 w-full">Faire le diagnostic</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
