import type { ReactNode } from 'react';
import { etude, pct, pts, nb, rang, type Territoire } from '@/lib/etudes-idf';
import { site } from '@/lib/site';
import { Barres } from './Barres';
import { CarteSvg } from './CarteSvg';
import { notions } from './Blocs';

/** Une page A4 du rapport, avec son pied de page. */
export function Feuille({ children, n, titre = etude.titre, className = '' }: { children: ReactNode; n?: number; titre?: string; className?: string }) {
  return (
    <section className={`feuille ${className}`}>
      {children}
      {n !== undefined && (
        <div className="pied"><span>{site.name} · Observatoire · {titre}</span><span>{n}</span></div>
      )}
    </section>
  );
}

export function Entete({ kicker, titre, chapo }: { kicker: string; titre: ReactNode; chapo?: ReactNode }) {
  return (
    <div>
      <p className="kicker">{kicker}</p>
      <h2 className="mt-2">{titre}</h2>
      {chapo && <p className="mt-3 max-w-[150mm] text-[10.5pt] leading-relaxed text-ink-2">{chapo}</p>}
    </div>
  );
}

/** Le corps d'une fiche territoire tient sur une page A4. */
export function FicheCorps({ t }: { t: Territoire }) {
  const { idf, france } = etude;
  const deps = etude.departements.filter((d) => t.departements.includes(d.code) && t.slug !== 'paris');
  const estime = t.mesure === 'estimation';
  const r = rang(t.slug);
  const nbExp = Math.round((t.emploi * t.forte) / 100) * 100;
  const carte = etude.carte.territoires.find((c) => c.slug === t.slug)!;
  return (
    <>
      <Entete kicker={`Fiche territoire · ${t.type}`} titre={<>{t.nom}</>}
        chapo={<>{t.communes > 1 ? `${t.communes} communes, ` : ''}{nb(t.population)} habitants (population municipale 2022). {estime ? `Estimation, couverture ${pct(t.couverture, 0)} de la population.` : 'Mesure directe.'}</>} />
      <div className="mt-7 grid grid-cols-[1fr_62mm] gap-8">
        <div>
          <p className="text-[46pt] font-semibold leading-none tracking-tight text-blue-deep">{pct(t.forte)}</p>
          <p className="mt-3 text-[11pt] leading-relaxed text-ink-2">des actifs occupés qui y résident exercent un métier fortement exposé à l’IA générative, soit environ {nb(nbExp)} personnes.</p>
          <dl className="mt-5 grid grid-cols-4 gap-3 border-t border-line pt-4 text-[9pt]">
            <div><dt className="text-muted">Écart IDF</dt><dd className="mt-0.5 font-mono text-[11pt] font-medium">{pts(t.forte - idf.forte)}</dd></div>
            <div><dt className="text-muted">Écart France</dt><dd className="mt-0.5 font-mono text-[11pt] font-medium">{pts(t.forte - france.forte)}</dd></div>
            <div><dt className="text-muted">Rang sur 7</dt><dd className="mt-0.5 font-mono text-[11pt] font-medium">{r}<sup>{r === 1 ? 'er' : 'e'}</sup></dd></div>
            <div><dt className="text-muted">Au moins une expo.</dt><dd className="mt-0.5 font-mono text-[11pt] font-medium">{pct(t.exposes)}</dd></div>
          </dl>
        </div>
        <svg viewBox={`${etude.carte.cadre[0] - 20} ${etude.carte.cadre[1] - 10} ${etude.carte.cadre[2] + 40} ${etude.carte.cadre[3] + 20}`} className="h-auto w-full" aria-hidden="true">
          {etude.carte.departements.map((g) => <path key={g.code} d={g.d} fill="#f4f6f9" stroke="#cfd5df" strokeWidth={1} />)}
          {etude.carte.territoires.map((g) => <path key={g.slug} d={g.d} fill={g.slug === t.slug ? '#1d47c4' : '#c2cbd9'} stroke="#fff" strokeWidth={1} />)}
          <circle cx={carte.cx} cy={carte.cy} r={5} fill="none" stroke="#0b0e14" strokeWidth={1.5} />
        </svg>
      </div>
      <div className="mt-8">
        <h3>Comparaison</h3>
        <div className="mt-3 text-[9.5pt]">
          <Barres reperes={false} label={`Comparaison ${t.nom}`} lignes={[
            { nom: t.nom, valeur: t.forte, accent: true },
            ...deps.map((d) => ({ nom: d.nom, valeur: d.forte })),
            { nom: 'Île-de-France', valeur: idf.forte },
            { nom: 'France', valeur: france.forte },
          ]} />
        </div>
      </div>
      <div className="mt-8">
        <h3>Les métiers exposés qui pèsent le plus{estime ? ' (estimation)' : ''}</h3>
        <table className="mt-3 w-full text-left text-[9.5pt]">
          <thead className="text-muted"><tr><th className="py-1 font-medium">Métier (nomenclature INSEE)</th><th className="py-1 text-right font-medium">Actifs fortement exposés</th></tr></thead>
          <tbody>
            {t.metiers.slice(0, 6).map((m) => (
              <tr key={m.code} className="border-t border-line align-top"><td className="py-1.5 pr-4">{m.libelle}</td><td className="whitespace-nowrap py-1.5 text-right font-mono">≈ {nb(Math.round((m.emploi * m.forte) / 100) * 100)}</td></tr>
            ))}
          </tbody>
        </table>
        {estime && <p className="mt-2 text-[8.5pt] text-muted">Effectifs estimés à partir du profil du département : un ordre de grandeur, pas un comptage.</p>}
      </div>
    </>
  );
}

export function NotionsCompactes() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {notions.map(([n, x], i) => (
        <div key={n} className={`border-l-2 pl-4 ${i === 0 ? 'border-blue' : 'border-line-strong'}`}>
          <h3 className="text-[11pt]">{n}</h3>
          <p className="mt-1.5 text-[9pt] leading-relaxed text-ink-2">{x}</p>
        </div>
      ))}
    </div>
  );
}

export { CarteSvg };
