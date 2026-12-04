import Link from 'next/link';
import { Logo } from './Logo';
import { footerNav, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="bg-ground-dark text-steel-300">
      <div className="wrap grid gap-14 pb-12 pt-24 md:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo inverse />
          <p className="mt-5 text-[15px] leading-relaxed text-steel-300">{site.description}</p>
          <form className="mt-8" action="/contact/" method="get">
            <label htmlFor="nl-email" className="text-[15px] font-medium text-white">La lettre hebdo, gratuite</label>
            <div className="mt-3 flex gap-2">
              <input id="nl-email" name="email" type="email" required placeholder="vous@domaine.fr"
                className="h-11 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-[15px] text-white placeholder:text-steel-500 focus:border-blue focus:outline-none" />
              <button className="btn-inverse !px-5" type="submit">S&apos;inscrire</button>
            </div>
          </form>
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
      <div className="wrap overflow-hidden">
        <p aria-hidden="true" className="select-none bg-gradient-to-b from-white/[0.14] to-white/0 bg-clip-text pb-2 text-[clamp(5rem,19vw,17rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent">
          After ai
        </p>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-[13px] text-steel-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} After ai · Entreprise à mission en projet</p>
          <p>S&apos;adapter à l&apos;IA, sans la subir.</p>
        </div>
      </div>
    </footer>
  );
}
