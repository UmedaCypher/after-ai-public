'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const versions = [
  { href: '/', label: 'Actuelle' },
  { href: '/accueil/eclipse/', label: 'Éclipse' },
  { href: '/accueil/horizon/', label: 'Horizon' },
  { href: '/accueil/faisceaux/', label: 'Faisceaux' },
  { href: '/accueil/caracteres/', label: 'Caractères' },
  { href: '/accueil/portraits/', label: 'Portraits' },
  { href: '/accueil/fil/', label: 'Le fil' },
  { href: '/accueil/aplats/', label: 'Aplats' },
];

/** Bascule entre les versions, le temps de choisir une direction. */
export function VersionSwitch() {
  const pathname = usePathname();
  // Sur la piste Aplats, seule la comparaison avec l'accueil en ligne est utile.
  const choix = pathname.startsWith('/accueil/aplats') ? versions.filter((v) => v.href === '/' || v.href === '/accueil/aplats/') : versions;
  return (
    <nav aria-label="Comparer les versions de l'accueil" className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <ul className="flex max-w-[calc(100vw-1rem)] items-center gap-1 overflow-x-auto rounded-full border border-white/15 bg-ink/90 p-1 text-[12px] sm:text-[13px] font-medium shadow-[0_12px_32px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md">
        <li className="hidden px-3 text-steel-500 sm:block">Version</li>
        {choix.map((v) => {
          const on = pathname === v.href || pathname === v.href.replace(/\/$/, '');
          return (
            <li key={v.href}>
              <Link href={v.href} aria-current={on ? 'page' : undefined} className={`flex h-9 items-center rounded-full px-2.5 sm:px-4 transition-colors ${on ? 'bg-white text-ink' : 'text-steel-300 hover:text-white'}`}>{v.label}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
