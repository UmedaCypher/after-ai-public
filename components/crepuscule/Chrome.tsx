'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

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
      <ul className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0f0b1a]/90 p-1 text-[13px] font-medium shadow-[0_12px_32px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md">
        <li className="hidden px-3 text-[#9d8fa8] sm:block">Version</li>
        {versions.map((v) => {
          const on = pathname === v.href || pathname === v.href.replace(/\/$/, '');
          return (
            <li key={v.href}>
              <Link href={v.href} aria-current={on ? 'page' : undefined} className={`flex h-9 items-center rounded-full px-4 transition-colors ${on ? 'bg-white text-[#0f0b1a]' : 'text-[#cbbfd3] hover:text-white'}`}>{v.label}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
