'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface PasserelleMetier {
  slug: string;
  title: string;
  preserved: string[];
  bridges: string[];
}

/**
 * Fausse interface vivante : depuis un métier, ce que la personne emporte (tâches qui restent humaines)
 * et les métiers proches vers lesquels cela mène. Défile seule tant que le visiteur n'a pas choisi
 * son métier ; s'arrête dès qu'il le fait, se met en pause au survol et hors écran.
 */
export function Passerelles({ metiers, start = 0 }: { metiers: PasserelleMetier[]; start?: number }) {
  const [i, setI] = useState(start);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || paused || !visible) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % metiers.length), 5600);
    return () => clearInterval(id);
  }, [auto, paused, visible, metiers.length]);

  const m = metiers[i];
  const items = m.preserved.slice(0, 4);
  const bridges = m.bridges.slice(0, 3);
  // Délais qui raccourcissent : la liste arrive comme une vague, pas comme une file.
  const delays = [0, 70, 125, 170];

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative rounded-2xl border border-line bg-white/90 p-6 shadow-[0_30px_80px_-30px_rgb(29_79_214_/_0.35)] backdrop-blur sm:p-7"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="label-mono">Passerelles · depuis</p>
        <span className="flex items-center gap-2 font-mono text-[12px] text-muted">
          {auto ? <><span className="live-dot" aria-hidden="true" />exemples</> : 'votre métier'}
        </span>
      </div>

      <label htmlFor="pas-metier" className="sr-only">Choisir un métier</label>
      <div className="relative mt-3">
        <select
          id="pas-metier"
          value={m.slug}
          onChange={(e) => { setAuto(false); setI(metiers.findIndex((x) => x.slug === e.target.value)); }}
          className="w-full cursor-pointer appearance-none truncate rounded-xl border border-line bg-steel-50 py-3 pl-4 pr-11 text-xl font-semibold tracking-tight transition-colors hover:border-line-strong focus:border-blue focus:outline-none focus:ring-4 focus:ring-blue-soft sm:text-2xl"
        >
          {metiers.map((x) => <option key={x.slug} value={x.slug}>{x.title}</option>)}
        </select>
        <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>

      <div aria-live="polite" className="mt-6">
        <p className="text-[13px] font-medium text-muted">Ce que vous emportez</p>
        <ul key={m.slug + '-k'} className="mt-3 grid gap-2">
          {items.map((t, n) => (
            <li key={t} className="pas-row flex items-start gap-3 text-[15px] leading-snug" style={{ animationDelay: `${delays[n]}ms` }}>
              <span className="mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-blue-soft text-blue-deep">
                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true"><path className="pas-check" style={{ animationDelay: `${delays[n] + 180}ms` }} d="M2.5 6.2l2.2 2.2 4.8-4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              {t}
            </li>
          ))}
        </ul>

        {/* Le pont : trois traits qui partent du métier et se dessinent vers les métiers proches. */}
        <svg key={m.slug + '-p'} viewBox="0 0 300 56" preserveAspectRatio="none" className="mt-4 h-12 w-full overflow-visible text-blue" aria-hidden="true">
          {[50, 150, 250].map((x, n) => (
            <path key={x} className="pas-path" style={{ animationDelay: `${300 + n * 60}ms` }} d={`M150 2 C150 30, ${x} 24, ${x} 54`} fill="none" stroke="currentColor" strokeWidth="1.3" pathLength={1} />
          ))}
          
        </svg>

        <p className="sr-only">Métiers proches :</p>
        <ul key={m.slug + '-b'} className="grid grid-cols-3 gap-2">
          {bridges.map((b, n) => (
            <li key={b} className="pas-bridge rounded-xl border border-line bg-white px-2.5 py-3 text-center text-[13px] font-medium leading-tight sm:text-[14px]" style={{ animationDelay: `${520 + n * 60}ms` }}>
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
        <Link href={`/carriere/metiers/${m.slug}/`} className="group inline-flex items-center gap-2 text-[14px] font-medium">
          Fiche complète du métier<span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
        </Link>
        {auto && (
          <span className="flex w-20 gap-1" aria-hidden="true">
            {[0, 1, 2, 3].map((n) => <span key={n} className={`h-1 flex-1 rounded-full transition-colors ${n === i % 4 ? 'bg-ink' : 'bg-steel-100'}`} />)}
          </span>
        )}
      </div>
    </div>
  );
}
