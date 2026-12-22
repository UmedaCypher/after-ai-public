'use client';
import { useEffect, useRef, useState } from 'react';

type Dispositif = { t: string; x: string; fait?: string };
type Situation = { id: string; label: string; intro: string; dispositifs: Dispositif[]; cpf: 'euros' | 'heures' };

/**
 * Règles vérifiées le 13 décembre 2026 (sources affichées sous le bloc, voir page Reconversion).
 * À revérifier à chaque loi de finances.
 */
const situations: Situation[] = [
  {
    id: 'salarie', label: 'Salarié du privé', cpf: 'euros',
    intro: 'Plusieurs dispositifs permettent de se former sans quitter son emploi, ou en gardant son salaire.',
    dispositifs: [
      { t: 'Compte personnel de formation (CPF)', x: 'Pour une formation certifiante, un bilan de compétences ou une VAE.', fait: 'Participation de 150 € par dossier, sauf si l’employeur abonde.' },
      { t: 'Projet de transition professionnelle', x: 'Une formation longue pour changer de métier, financée par Transitions Pro.', fait: 'Salaire maintenu à 100 % jusqu’à 2 Smic, après 2 ans d’activité dont 1 an dans l’entreprise.' },
      { t: 'Période de reconversion', x: 'Remplace la Pro-A depuis 2026 : une qualification en alternance, avec l’accord de l’employeur.', fait: '12 mois au plus, formation de 150 à 450 heures, salaire maintenu en interne.' },
      { t: 'Bilan de compétences', x: 'Faire le point avec un professionnel avant de choisir une voie.', fait: 'Pris en charge par le CPF jusqu’à 1 600 €.' },
    ],
  },
  {
    id: 'demandeur', label: 'Demandeur d’emploi', cpf: 'euros',
    intro: 'Le projet se construit avec un conseiller France Travail, qui peut compléter le financement.',
    dispositifs: [
      { t: 'Compte personnel de formation (CPF)', x: 'Les droits acquis pendant vos années de travail restent sur votre compte.', fait: 'Pas de participation forfaitaire pour les demandeurs d’emploi.' },
      { t: 'Aide individuelle à la formation', x: 'Complète le financement d’une formation validée par votre conseiller France Travail.' },
      { t: 'Allocation pendant la formation', x: 'Si vous êtes indemnisé, votre allocation peut être maintenue pendant une formation validée.' },
    ],
  },
  {
    id: 'independant', label: 'Indépendant', cpf: 'euros',
    intro: 'Vous cotisez à la formation professionnelle : ces contributions ouvrent des droits.',
    dispositifs: [
      { t: 'Compte personnel de formation (CPF)', x: 'Alimenté chaque année comme pour un salarié, si vous êtes à jour de votre contribution.' },
      { t: 'Fonds d’assurance formation', x: 'FIFPL, AGEFICE ou FAFCEA selon votre activité : prise en charge de formations, selon leurs critères annuels.' },
    ],
  },
  {
    id: 'public', label: 'Agent public', cpf: 'heures',
    intro: 'Les droits des agents publics suivent des règles propres à la fonction publique.',
    dispositifs: [
      { t: 'Compte personnel de formation (CPF)', x: 'Alimenté en heures, et non en euros. Votre service des ressources humaines vous indique votre solde.' },
      { t: 'Congé de formation professionnelle', x: 'Pour suivre une formation longue avec une indemnité, selon votre ancienneté.' },
    ],
  },
];

/** Compteur qui glisse vers sa valeur (instantané si mouvement réduit). */
function useTween(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(target); from.current = target; return; }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / 420);
      const e = 1 - Math.pow(1 - k, 3);
      const cur = Math.round(a + (target - a) * e);
      setV(cur); from.current = cur;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

const euro = (n: number) => n.toLocaleString('fr-FR') + ' €';

export function Financements() {
  const [sid, setSid] = useState('salarie');
  const [ans, setAns] = useState(4);
  const [peuDiplome, setPeuDiplome] = useState(false);
  const s = situations.find((x) => x.id === sid)!;
  const par = peuDiplome ? 800 : 500;
  const plafond = peuDiplome ? 8000 : 5000;
  const droits = Math.min(ans * par, plafond);
  const shown = useTween(droits);

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div>
        <p className="text-[15px] font-medium text-ink-2" id="fin-q">Votre situation aujourd’hui</p>
        <div role="tablist" aria-labelledby="fin-q" className="mt-3 flex flex-wrap gap-2">
          {situations.map((x) => (
            <button key={x.id} role="tab" type="button" aria-selected={x.id === sid} aria-controls="fin-panel" onClick={() => setSid(x.id)}
              className={`rounded-full border px-4 py-2 text-[15px] font-medium transition-[background-color,border-color,color] duration-200 ${x.id === sid ? 'border-ink bg-ink text-white' : 'border-line-strong bg-white text-ink hover:border-ink'}`}>
              {x.label}
            </button>
          ))}
        </div>
        <div id="fin-panel" role="tabpanel" key={sid} className="mt-8">
          <p className="swap-in measure text-lg text-ink-2">{s.intro}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {s.dispositifs.map((d, n) => (
              <li key={d.t} className="swap-in card flex flex-col !p-6" style={{ animationDelay: `${[40, 90, 130, 160][n] ?? 160}ms` }}>
                <h3 className="text-lg font-semibold tracking-tight">{d.t}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-2">{d.x}</p>
                {d.fait && <p className="mt-4 border-t border-line pt-4 text-[14px] leading-snug text-ink"><span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-blue" aria-hidden="true" />{d.fait}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="self-start rounded-2xl border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgb(29_79_214_/_0.3)] lg:sticky lg:top-28" aria-labelledby="cpf-t">
        <p className="label-mono">Estimation</p>
        <h3 id="cpf-t" className="mt-2 text-xl font-semibold tracking-tight">Vos droits CPF, à peu près</h3>
        {s.cpf === 'heures' ? (
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">Le CPF des agents publics est compté en heures : l’estimation en euros ne s’applique pas. Votre solde figure sur votre espace Mon Compte Formation.</p>
        ) : (
          <>
            <label htmlFor="cpf-ans" className="mt-6 flex items-baseline justify-between text-[15px]">
              <span>Années travaillées</span>
              <span className="font-mono text-[14px] tabular-nums">{ans >= 10 ? '10 et +' : ans}</span>
            </label>
            <input id="cpf-ans" type="range" min={1} max={10} value={ans} onChange={(e) => setAns(+e.target.value)}
              className="mt-3 w-full accent-[var(--color-blue)]" aria-valuetext={`${ans} ans`} />
            <label className="mt-5 flex cursor-pointer items-start gap-3 text-[14px] leading-snug text-ink-2">
              <input type="checkbox" checked={peuDiplome} onChange={(e) => setPeuDiplome(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--color-blue)]" />
              Pas de diplôme de niveau CAP ou BEP, ou reconnaissance de handicap
            </label>
            <div className="mt-6 rounded-xl bg-steel-50 px-5 py-4">
              <p className="font-mono text-[12px] text-muted">Droits estimés</p>
              <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums" aria-live="polite">{euro(shown)}</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-steel-200" aria-hidden="true">
                <div className="h-full rounded-full bg-spectre transition-[width] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ width: `${(droits / plafond) * 100}%` }} />
              </div>
              <p className="mt-2 text-[13px] text-muted">{euro(par)} par an, plafond {euro(plafond)}</p>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">Calcul pour un temps plein (ou un mi-temps au moins), sans tenir compte des droits déjà utilisés. Votre solde exact est sur Mon Compte Formation.</p>
          </>
        )}
        <a href="https://www.moncompteformation.gouv.fr/" target="_blank" rel="noopener noreferrer" className="btn-secondary mt-5 w-full justify-center">Voir mon solde réel</a>
      </aside>
    </div>
  );
}
