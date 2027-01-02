import Link from 'next/link';
import { tutoPath, type Tutoriel } from '@/lib/tutoriels';

/** Les tutoriels en lignes, comme le catalogue (styles fo-* de catalogue.css). */
export function TutoList({ items, headingLevel: H = 'h3' }: { items: Tutoriel[]; headingLevel?: 'h3' | 'h4' }) {
  return (
    <ul className="fo-list tu-list">
      {items.map((t) => (
        <li key={t.slug} className="fo-row">
          <p className="tu-outil">{t.outil}</p>
          <div className="fo-main">
            <H className="fo-title"><Link href={tutoPath(t.slug)}>{t.titre}</Link></H>
            <p className="fo-text">{t.resume}</p>
          </div>
          <p className="tu-infos"><span>{t.minutes} min</span><span>{t.acces}</span></p>
          <svg aria-hidden="true" viewBox="0 0 16 16" className="fo-chevron"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </li>
      ))}
    </ul>
  );
}
