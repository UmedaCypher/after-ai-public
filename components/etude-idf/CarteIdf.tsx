'use client';

import Link from 'next/link';
import { useState } from 'react';
import { etude, pct, nb, pts, RAMP, BORNES, lower, ETUDE_PATH } from '@/lib/etudes-idf';
import { CarteSvg } from './CarteSvg';

import type { Vue } from './CarteSvg';



/**
 * Carte de l'Île-de-France : part des actifs occupés dans des métiers fortement exposés à l'IA générative.
 * Deux vues : les 8 départements (mesure directe) ou les 7 territoires étudiés (Paris en mesure directe, les autres estimés).
 */
export function CarteIdf({ initial = 'territoires' }: { initial?: Vue }) {
  const [vue, setVue] = useState<Vue>(initial);
  const [sel, setSel] = useState<string>(initial === 'territoires' ? 'est-ensemble' : '93');
  const [survol, setSurvol] = useState<string | null>(null);
  const { carte, idf, france } = etude;

  const actif = survol ?? sel;
  const item = vue === 'departements'
    ? etude.departements.find((d) => d.code === actif)
    : etude.territoires.find((t) => t.slug === actif);

  const changeVue = (v: Vue) => { setVue(v); setSurvol(null); setSel(v === 'territoires' ? 'est-ensemble' : '93'); };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
      <div>
        <div role="tablist" aria-label="Échelle de la carte" className="inline-flex rounded-full border border-line p-1 text-[14px]">
          {([['territoires', 'Territoires étudiés'], ['departements', 'Départements']] as const).map(([v, l]) => (
            <button key={v} role="tab" aria-selected={vue === v} onClick={() => changeVue(v)}
              className={`rounded-full px-4 py-1.5 font-medium transition-colors ${vue === v ? 'bg-ink text-white' : 'text-ink-2 hover:text-ink'}`}>{l}</button>
          ))}
        </div>

        <CarteSvg vue={vue} actif={actif} onSurvol={setSurvol} onChoix={setSel} className="mt-6 h-auto w-full" />

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-muted">
          <span>Part des actifs occupés fortement exposés</span>
          <span className="flex items-center gap-1" aria-hidden="true">
            {RAMP.map((c, i) => (
              <span key={c} className="flex flex-col items-start">
                <span className="block h-3 w-10 rounded-[3px]" style={{ background: c }} />
              </span>
            ))}
          </span>
          <span className="font-mono">{pct(BORNES[0], 0)} → {pct(BORNES[BORNES.length - 1], 0)}</span>
        </div>
      </div>

      <aside aria-live="polite" className="lg:pt-14">
        {item && (
          <div className="rounded-2xl border border-line bg-white p-7">
            <p className="label-mono">{'type' in item ? item.type : 'Département'}{'mesure' in item && item.mesure === 'estimation' ? ' · estimation' : ''}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">{item.nom}</h3>
            <p className="mt-6 text-[clamp(2.75rem,2rem+2vw,3.75rem)] font-semibold leading-none tracking-tight text-blue-deep">{pct(item.forte)}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">des actifs occupés résidents travaillent dans un métier fortement exposé à l&apos;IA générative.</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-[14px]">
              <div><dt className="text-muted">Écart à l&apos;Île-de-France</dt><dd className="mt-1 font-mono font-medium">{pts(item.forte - idf.forte)}</dd></div>
              <div><dt className="text-muted">Écart à la France</dt><dd className="mt-1 font-mono font-medium">{pts(item.forte - france.forte)}</dd></div>
              <div><dt className="text-muted">Actifs occupés</dt><dd className="mt-1 font-mono font-medium">≈ {nb(item.emploi)}</dd></div>
              <div><dt className="text-muted">Au moins une exposition</dt><dd className="mt-1 font-mono font-medium">{pct(item.exposes)}</dd></div>
            </dl>
            <p className="mt-6 text-[13px] font-medium text-muted">Métiers qui pèsent le plus</p>
            <ul className="mt-2 space-y-1.5 text-[14px] leading-snug text-ink-2">
              {item.metiers.slice(0, 3).map((m) => <li key={m.code}>{lower(m.libelle)}</li>)}
            </ul>
            {'slug' in item && (
              <Link href={`${ETUDE_PATH}${item.slug}/`} className="btn-secondary mt-7 w-full justify-center">Fiche {item.nom}</Link>
            )}
          </div>
        )}
      </aside>

      <div className="lg:col-span-2">
        <details className="group border-t border-line pt-4">
          <summary className="cursor-pointer text-[14px] font-medium text-ink-2">Voir les données de la carte en tableau</summary>
          <table className="mt-4 w-full text-left text-[14px]">
            <thead className="text-muted"><tr><th className="py-2 font-medium">{vue === 'departements' ? 'Département' : 'Territoire'}</th><th className="py-2 text-right font-medium">Fortement exposés</th><th className="py-2 text-right font-medium">Actifs occupés</th><th className="hidden py-2 text-right font-medium sm:table-cell">Mesure</th></tr></thead>
            <tbody>
              {(vue === 'departements' ? etude.departements : etude.territoires).slice().sort((a, b) => b.forte - a.forte).map((x) => (
                <tr key={x.nom} className="border-t border-line">
                  <td className="py-2">{x.nom}</td>
                  <td className="py-2 text-right font-mono">{pct(x.forte)}</td>
                  <td className="py-2 text-right font-mono">≈ {nb(x.emploi)}</td>
                  <td className="hidden py-2 text-right text-muted sm:table-cell">{x.mesure === 'estimation' ? 'estimation' : 'directe'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </div>
    </div>
  );
}
