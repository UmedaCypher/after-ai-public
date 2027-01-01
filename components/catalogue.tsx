import Link from 'next/link';
import type { Formation } from '@/lib/catalogue';
import { getCourse } from '@/lib/courses';

export const formationHref = (f: Formation) => f.href ?? `/academie/formations/${f.slug}/`;

/** Badge réservé aux exceptions (règle de Quentin) : seule une formation gratuite en porte un. Disponible est l'état normal. */
export function FormationStatus({ f }: { f: Formation }) {
  if (f.status === 'disponible' && f.price === 'Gratuit') return <span className="rounded-full bg-blue px-2.5 py-1 text-xs font-semibold text-white">Gratuit</span>;
  return null;
}

/** Espace insécable avant la ponctuation double : jamais de « : » en début de ligne. */
const insecable = (t: string) => t.replace(/ ([:;?!»])/g, '\u00a0$1');

/** Durée qui remplit toute la largeur de la bande. Au-delà, la bande est simplement pleine. */
const ECHELLE = 180;

/** Une formation vue par ses modules : un segment par module, large comme sa durée. L'échelle est commune à tout le catalogue. */
function Bande({ minutes }: { minutes: number[] }) {
  const total = minutes.reduce((a, b) => a + b, 0);
  return (
    <span aria-hidden="true" className="fo-bande" style={{ width: `${Math.min(100, (total / ECHELLE) * 100)}%` }}>
      {minutes.map((m, i) => <i key={i} style={{ flexGrow: m }} />)}
    </span>
  );
}

/** Le catalogue en lignes : titre et résumé à gauche, durée, niveau et prix alignés pour comparer. Toute la ligne est cliquable. */
export function FormationList({ items, headingLevel: H = 'h4' }: { items: Formation[]; headingLevel?: 'h3' | 'h4' }) {
  return (
    <ul className="fo-list">
      {items.map((f) => {
        const minutes = getCourse(f.course ?? f.slug)?.modules.map((m) => m.minutes) ?? [];
        return (
          <li key={f.slug} className="fo-row">
            <div className="fo-main">
              <H className="fo-title"><Link href={formationHref(f)}>{insecable(f.title)}</Link></H>
              <p className="fo-text">{insecable(f.summary)}</p>
            </div>
            <div className="fo-duree">
              <p><span>{f.duration}</span>{minutes.length > 0 && <span className="text-muted">{minutes.length} modules</span>}</p>
              {minutes.length > 0 && <Bande minutes={minutes} />}
            </div>
            <p className="fo-niveau">{f.level}</p>
            <div className="fo-prix">{f.price === 'Gratuit' ? <FormationStatus f={f} /> : f.price}</div>
            <svg aria-hidden="true" viewBox="0 0 16 16" className="fo-chevron"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </li>
        );
      })}
    </ul>
  );
}

/** La formation gratuite, porte d'entrée du catalogue, avec son programme. */
export function FormationVedette({ f }: { f: Formation }) {
  return (
    <div className="fo-vedette">
      <div>
        <FormationStatus f={f} />
        <h3 className="mt-5">{insecable(f.title)}</h3>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-2">{insecable(f.summary)}</p>
        <p className="mt-4 flex gap-6 text-[15px] text-ink-2"><span>{f.duration}</span><span>{f.level}</span></p>
        <Link href={formationHref(f)} className="btn-primary mt-8">Commencer</Link>
      </div>
      <ol>{f.programme.map((m, i) => <li key={m.t}><span>{i + 1}</span>{m.t}</li>)}</ol>
    </div>
  );
}
