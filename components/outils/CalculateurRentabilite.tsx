'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  bornes, calculer, defauts, depuisUrl, normaliser, versUrl, JOURS_PAR_MOIS, type Hypotheses,
} from '@/lib/outils/rentabilite';

const eur = (n: number, dec = 0) => n.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + ' €';
const num = (n: number, dec = 0) => n.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const pct = (n: number) => (n > 0 ? '+' : '') + num(Math.round(n)) + ' %';

/** Compteur qui glisse vers sa valeur (instantané si mouvement réduit). */
function useTween(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (!Number.isFinite(target)) { setV(target); return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(target); from.current = target; return; }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / 380);
      const cur = a + (target - a) * (1 - Math.pow(1 - k, 3));
      setV(cur); from.current = cur;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

interface FieldProps { id: keyof Hypotheses; label: string; hint: string; unit: string; dec?: number; h: Hypotheses; set: (k: keyof Hypotheses, v: number) => void }

function Field({ id, label, hint, unit, dec = 0, h, set }: FieldProps) {
  const b = bornes[id];
  return (
    <div className="border-b border-line py-5 first:pt-0 last:border-0">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={`calc-${id}`} className="text-[15px] font-medium">{label}</label>
        <span className="flex items-baseline gap-1.5">
          <input type="number" inputMode="decimal" aria-label={`${label} (${unit})`} min={b.min} max={b.max} step={b.pas}
            value={dec ? Number(h[id].toFixed(dec)) : h[id]}
            onChange={(e) => e.target.value !== '' && set(id, Number(e.target.value))}
            className="w-20 rounded-md border border-line bg-white px-2 py-1 text-right font-mono text-[14px] tabular-nums focus:border-blue focus:outline-none" />
          <span className="font-mono text-[12.5px] text-muted">{unit}</span>
        </span>
      </div>
      <input id={`calc-${id}`} type="range" min={b.min} max={b.max} step={b.pas} value={h[id]}
        onChange={(e) => set(id, Number(e.target.value))}
        className="mt-3 w-full accent-[var(--color-blue)]"
        aria-valuetext={`${num(h[id], dec)} ${unit}`} />
      <p className="mt-1.5 text-[13px] leading-snug text-muted">{hint}</p>
    </div>
  );
}

/** Cumul net mois par mois : barres sous la ligne tant que l'investissement n'est pas remboursé. */
function Courbe({ serie }: { serie: { mois: number; cumulNet: number }[] }) {
  const max = Math.max(1, ...serie.map((s) => Math.abs(s.cumulNet)));
  const pos = Math.max(0, ...serie.map((s) => s.cumulNet));
  const neg = Math.max(0, ...serie.map((s) => -s.cumulNet));
  const H = 96;
  const zero = (pos / (pos + neg || 1)) * H;
  return (
    <figure className="mt-6">
      <svg viewBox={`0 0 240 ${H}`} className="h-24 w-full" role="img" aria-label="Cumul du gain net sur 12 mois">
        <line x1="0" x2="240" y1={zero} y2={zero} stroke="currentColor" className="text-line-strong" strokeWidth="1" />
        {serie.map((s, i) => {
          const hgt = (Math.abs(s.cumulNet) / max) * Math.max(zero, H - zero || 1);
          const y = s.cumulNet >= 0 ? zero - hgt : zero;
          return (
            <rect key={s.mois} x={i * 20 + 4} width="12" y={y} height={Math.max(1, hgt)} rx="2"
              className={`transition-[y,height] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${s.cumulNet >= 0 ? 'fill-blue' : 'fill-steel-300'}`} />
          );
        })}
      </svg>
      <figcaption className="mt-2 flex justify-between font-mono text-[11.5px] text-muted"><span>Mois 1</span><span>Cumul net</span><span>Mois 12</span></figcaption>
    </figure>
  );
}

export function CalculateurRentabilite() {
  const [h, setH] = useState<Hypotheses>(defauts);
  const [copie, setCopie] = useState(false);
  const pret = useRef(false);

  // Un lien partagé (?u=…&p=…) recharge le calcul tel quel.
  useEffect(() => {
    setH(normaliser(depuisUrl(window.location.search)));
    pret.current = true;
  }, []);
  useEffect(() => {
    if (!pret.current) return;
    const q = versUrl(h);
    window.history.replaceState(null, '', `${window.location.pathname}?${q}`);
  }, [h]);

  const set = (k: keyof Hypotheses, v: number) => setH((cur) => normaliser({ ...cur, [k]: v }));
  const r = useMemo(() => calculer(h), [h]);
  const gain = useTween(r.gainNetMois);

  async function copier() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopie(true);
      setTimeout(() => setCopie(false), 2200);
    } catch { /* presse-papiers refusé : le lien reste dans la barre d'adresse */ }
  }

  const seuil = r.seuilMinutesBrutes;
  const rentable = r.gainNetMois > 0;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-14">
      <div>
        <fieldset>
          <legend className="label-mono">01 · Votre équipe</legend>
          <div className="mt-5">
            <Field id="utilisateurs" label="Licences achetées" unit="pers." hint="Nombre de salariés équipés d’un assistant IA payant." h={h} set={set} />
            <Field id="prixLicence" label="Prix d’une licence" unit="€ HT/mois" dec={2} hint="Par utilisateur. Prix public de Microsoft 365 Copilot Business : 18,20 € HT. Remplacez-le par celui de votre outil." h={h} set={set} />
            <Field id="adoption" label="Licences réellement utilisées" unit="%" hint="Une licence achetée n’est pas une licence utilisée. Environ 80 % dans les grands essais publiés." h={h} set={set} />
          </div>
        </fieldset>
        <fieldset className="mt-10">
          <legend className="label-mono">02 · Le temps gagné</legend>
          <div className="mt-5">
            <Field id="minutesBrutes" label="Temps gagné par jour" unit="min" hint="Par utilisateur actif, avant relecture. Repères publiés : 19 minutes mesurées, 26 minutes déclarées." h={h} set={set} />
            <Field id="relecture" label="Temps reperdu à relire et corriger" unit="%" hint="Une réponse d’IA se vérifie. Plus le travail est sensible (juridique, chiffres, clients), plus cette part monte." h={h} set={set} />
          </div>
        </fieldset>
        <fieldset className="mt-10">
          <legend className="label-mono">03 · Les coûts</legend>
          <div className="mt-5">
            <Field id="coutHoraire" label="Coût horaire chargé" unit="€/h" hint="Salaire brut et cotisations patronales. Moyenne du tertiaire marchand en 2025 : 44,2 € (Insee)." h={h} set={set} />
            <Field id="demarrage" label="Démarrage, par personne" unit="€ HT" hint="Formation, paramétrage, charte d’usage. Payé une fois." h={h} set={set} />
          </div>
        </fieldset>
        <button type="button" onClick={() => setH(defauts)} className="mt-6 text-[14px] font-medium text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink">Revenir aux valeurs par défaut</button>
      </div>

      <aside aria-labelledby="calc-res" className="self-start rounded-2xl border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgb(29_79_214_/_0.3)] sm:p-7 lg:sticky lg:top-28">
        <p className="label-mono">Résultat</p>
        <h2 id="calc-res" className="mt-2 text-xl font-semibold tracking-tight">Gain net par mois, en régime de croisière</h2>
        <p className={`mt-4 text-5xl font-semibold tracking-tight tabular-nums ${rentable ? 'text-ink' : 'text-steel-500'}`} aria-live="polite">{eur(Math.round(gain))}</p>
        <p className="mt-2 text-[14px] text-ink-2">
          {num(Math.round(r.heuresMois))} h libérées par mois ({num(r.minutesNettes, 0)} min nettes par jour et par personne active), pour {eur(r.coutLicencesMois)} de licences.
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line text-[14px]">
          {[
            ['Rendement à 3 mois', pct(r.roi3)],
            ['Rendement à 12 mois', pct(r.roi12)],
            ['Seuil de rentabilité', Number.isFinite(seuil) ? `${num(seuil, seuil < 10 ? 1 : 0)} min/jour` : 'jamais'],
            ['Investissement remboursé', r.retourMois ? `mois ${r.retourMois}` : 'pas en 2 ans'],
          ].map(([k, v]) => (
            <div key={k} className="bg-white px-4 py-3">
              <dt className="font-mono text-[11.5px] text-muted">{k}</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>

        <Courbe serie={r.serie} />

        <p className="mt-5 border-t border-line pt-5 text-[14px] leading-relaxed text-ink-2">
          {!(Number.isFinite(seuil) && seuil <= h.minutesBrutes)
            ? <>Avec ces hypothèses, le temps libéré ne couvre pas les licences. Mieux vaut cibler d’abord quelques tâches et quelques personnes.</>
            : !r.retourMois
              ? <>Les licences sont couvertes dès <strong className="text-ink">{num(seuil, seuil < 10 ? 1 : 0)} minutes</strong> par jour, mais le gain est trop faible pour rembourser le démarrage en deux ans. Le levier : plus d’usage, ou des tâches où la relecture pèse moins.</>
              : <>Les licences sont couvertes dès <strong className="text-ink">{num(seuil, seuil < 10 ? 1 : 0)} minutes</strong> gagnées par jour. Le prix de l’outil compte peu : tout se joue sur le temps réellement libéré et sur ce que l’équipe en fait.</>}
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link href="/contact/?sujet=diagnostic" className="btn-primary justify-center">Mesurer ces gains dans mon entreprise</Link>
          <button type="button" onClick={copier} className="btn-secondary justify-center" aria-live="polite">{copie ? 'Lien copié' : 'Copier le lien de ce calcul'}</button>
        </div>
        <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
          Valeur du temps libéré, pas une économie de trésorerie. Calcul sur {JOURS_PAR_MOIS} jours travaillés par mois, avec une prise en main à 50 % le premier mois et 75 % le deuxième. Aucune donnée saisie n’est enregistrée.
        </p>
      </aside>
    </div>
  );
}
