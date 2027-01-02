'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { nav, primaryAction } from '@/lib/site';
import { EVT } from './toile';

/** Navigation de la piste : le logo reste en haut, les rubriques vivent dans une languette posée en bas de l'écran. */
export function Barre() {
  const [ouvert, setOuvert] = useState(false), [nuit, setNuit] = useState(false), [pause, setPause] = useState(false);
  const ref = useRef<HTMLElement>(null), bouton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const suit = () => {
      const y = innerHeight - 46;
      setNuit([...document.querySelectorAll('[data-nuit], footer')].some((e) => { const r = e.getBoundingClientRect(); return r.top < y && r.bottom > y; }));
    };
    suit(); addEventListener('scroll', suit, { passive: true }); addEventListener('resize', suit);
    return () => { removeEventListener('scroll', suit); removeEventListener('resize', suit); };
  }, []);
  useEffect(() => {
    if (!ouvert) return;
    const touche = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOuvert(false); bouton.current?.focus(); } };
    const dehors = (e: Event) => { if (!ref.current?.contains(e.target as Node)) setOuvert(false); };
    addEventListener('keydown', touche); addEventListener('pointerdown', dehors); addEventListener('focusin', dehors);
    return () => { removeEventListener('keydown', touche); removeEventListener('pointerdown', dehors); removeEventListener('focusin', dehors); };
  }, [ouvert]);
  useEffect(() => {
    document.documentElement.dataset.aplatsPause = pause ? '1' : ''; dispatchEvent(new Event(EVT));
    return () => { delete document.documentElement.dataset.aplatsPause; };
  }, [pause]);
  return (
    <>
      <a href="#ap-titre" className="ap-evite">Aller au contenu</a>
      <div className="ap-tete"><Link href="/" aria-label="Institut 1801, accueil"><Logo /></Link><Link href="/compte/" className="lien">Mon compte</Link></div>
      <nav ref={ref} className={`barre ${nuit ? 'sur-nuit' : ''}`} aria-label="Navigation principale">
        <div id="ap-menu" className="menu" hidden={!ouvert}>
          {nav.filter((i) => i.links).map((i) => (
            <div key={i.href}>
              <Link href={i.href} className="menu-titre">{i.label}</Link>
              <ul>{i.links!.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul>
            </div>
          ))}
          <Link href="/actualites/" className="menu-titre menu-actus">Actualités</Link>
        </div>
        <div className="languette">
          <button ref={bouton} type="button" className="barre-menu" aria-expanded={ouvert} aria-controls="ap-menu" onClick={() => setOuvert((v) => !v)}>
            <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d={ouvert ? 'M3 0l12 12M15 0L3 12' : 'M0 1h18M0 6h12M0 11h18'} stroke="currentColor" strokeWidth="1.5" /></svg>Menu
          </button>
          <ul>{nav.map((i) => <li key={i.href}><Link href={i.href}>{i.label}</Link></li>)}</ul>
          <button type="button" className="barre-pause" aria-pressed={pause} onClick={() => setPause((v) => !v)} aria-label={pause ? 'Relancer les animations' : 'Mettre les animations en pause'}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d={pause ? 'M2 0v12l9-6z' : 'M1 0h3v12H1zM8 0h3v12H8z'} fill="currentColor" /></svg>
          </button>
          <Link href={primaryAction.href} className="barre-cta">{primaryAction.label}</Link>
        </div>
      </nav>
    </>
  );
}
