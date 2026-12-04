import Link from 'next/link';
import { Logo } from './Logo';
import { footerNav, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="mt-24 bg-forest-deep text-paper/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed">{site.description}</p>
          <form className="mt-6" action="/contact/" method="get">
            <label htmlFor="nl-email" className="text-sm font-semibold text-paper">La lettre hebdo, gratuite</label>
            <div className="mt-2 flex gap-2">
              <input id="nl-email" name="email" type="email" required placeholder="vous@exemple.fr"
                className="min-w-0 flex-1 rounded-full border border-paper/20 bg-paper/10 px-4 py-2.5 text-sm text-paper placeholder:text-paper/40" />
              <button className="btn-accent !px-4 !py-2.5" type="submit">S&apos;inscrire</button>
            </div>
          </form>
        </div>
        {footerNav.map((col) => (
          <div key={col.title}>
            <h2 className="font-sans text-sm font-semibold text-paper">{col.title}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.href + l.label}><Link href={l.href} className="hover:text-paper">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-paper/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-paper/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} After ai. Entreprise à mission en projet.</p>
          <p>Fait en France, pour s&apos;adapter sans subir.</p>
        </div>
      </div>
    </footer>
  );
}
