import Link from 'next/link';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';
import { footerNav, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="bg-ground-dark text-steel-300">
      <div className="wrap grid gap-14 pb-12 pt-24 md:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo inverse />
          <p className="mt-5 text-[15px] leading-relaxed text-steel-300">{site.description}</p>
          <div id="lettre" className="mt-8 scroll-mt-24">
            <p className="mb-3 text-[15px] font-medium text-white">Les synthèses de la semaine, gratuites</p>
            <NewsletterForm source="footer" dark />
          </div>
        </div>
        {footerNav.map((col) => (
          <div key={col.title}>
            <h2 className="text-[13px] font-medium tracking-normal text-steel-500">{col.title}</h2>
            <ul className="mt-5 space-y-3 text-[15px]">
              {col.links.map((l) => (
                <li key={l.href + l.label}><Link href={l.href} className="text-steel-200 transition-colors hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-[13px] text-steel-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name} · Projet en phase de lancement</p>
          <p>Connaissance · Préparation · Action · <Link href="/a-propos/#pourquoi-1801" className="transition-colors hover:text-white">Pourquoi 1801 ?</Link></p>
        </div>
      </div>
    </footer>
  );
}
