import Link from 'next/link';
import { Logo } from './Logo';
import { NewsletterForm } from './NewsletterForm';
import { footerNav, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="bg-ground-dark text-steel-300">
      <div className="wrap grid gap-14 pb-14 pt-20 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <Logo inverse />
          <p className="mt-6 text-lg font-medium leading-snug tracking-tight text-white">{site.signature}</p>
          <p className="mt-4 text-[15px] leading-relaxed">{site.description}</p>
          <div className="mt-8">
            <p className="mb-3 text-[15px] font-medium text-white">Être informé des publications</p>
            <NewsletterForm source="footer" dark />
          </div>
        </div>
        {footerNav.map((col) => (
          <div key={col.title}>
            <h2 className="font-mono text-[12.5px] font-medium tracking-tight text-steel-500">{col.title}</h2>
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
          <p>© {new Date().getFullYear()} {site.name} · Initiative indépendante en phase de lancement</p>
          <p>{site.signatures.humain}</p>
        </div>
      </div>
    </footer>
  );
}
