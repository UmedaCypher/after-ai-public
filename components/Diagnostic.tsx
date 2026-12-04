'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';

const questions = [
  { q: 'Rédigez-vous des textes standard (e-mails, courriers, comptes rendus, fiches) ?', w: 3 },
  { q: 'Saisissez-vous, triez-vous ou recopiez-vous des données ?', w: 3 },
  { q: 'Répondez-vous aux mêmes questions de clients ou de collègues ?', w: 2 },
  { q: 'Produisez-vous des synthèses, rapports ou présentations à partir de documents ?', w: 2 },
  { q: 'Votre travail se fait-il principalement sur ordinateur ?', w: 2 },
  { q: 'Négociez-vous, conseillez-vous ou gérez-vous des situations humaines délicates ?', w: -2 },
  { q: 'Travaillez-vous sur le terrain ou avec vos mains ?', w: -3 },
];
const choices: [string, number][] = [['Souvent', 2], ['Parfois', 1], ['Rarement', 0]];

const maxScore = questions.reduce((s, q) => s + (q.w > 0 ? q.w * 2 : 0), 0);
const minScore = questions.reduce((s, q) => s + (q.w < 0 ? q.w * 2 : 0), 0);

function verdict(pct: number) {
  if (pct >= 65) return "Une grande partie de vos tâches peut être automatisée ou accélérée. C'est le moment de prendre les outils en main pour garder la maîtrise, et de renforcer ce qui reste humain : conseil, relation, jugement.";
  if (pct >= 35) return "Une partie de vos tâches va changer. En apprenant à déléguer les plus répétitives à l'IA, vous pouvez gagner du temps et vous concentrer sur votre expertise.";
  return "Votre métier repose surtout sur des tâches humaines ou de terrain. L'IA peut tout de même vous faire gagner du temps sur l'administratif.";
}

export function Diagnostic({ metiers }: { metiers: { slug: string; title: string }[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [metier, setMetier] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const score = questions.reduce((s, q, i) => s + (answers[i] ?? 0) * q.w, 0);
    const pct = Math.round(Math.min(100, Math.max(5, ((score - minScore) / (maxScore - minScore)) * 100)));
    setResult(pct);
    if (window.innerWidth < 1024) setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <form onSubmit={submit} className="card !p-6 sm:!p-8">
        <h2 className="text-2xl">Auto-diagnostic</h2>
        <p className="mt-2 text-sm text-ink-soft">Gratuit, anonyme, rien n&apos;est enregistré.</p>

        <label className="mt-8 block text-sm font-semibold" htmlFor="metier">Votre métier (facultatif)</label>
        <select id="metier" value={metier} onChange={(e) => setMetier(e.target.value)} className="field">
          <option value="">Je ne trouve pas mon métier</option>
          {metiers.map((m) => <option key={m.slug} value={m.slug}>{m.title}</option>)}
        </select>

        <ol className="mt-8 space-y-6">
          {questions.map((item, i) => (
            <li key={i}>
              <fieldset>
                <legend className="text-sm font-medium leading-snug">
                  <span className="mr-2 font-display text-sun">{i + 1}.</span>{item.q}
                </legend>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {choices.map(([label, v]) => (
                    <label key={label} className="cursor-pointer">
                      <input type="radio" name={`q${i}`} value={v} required className="peer sr-only"
                        checked={answers[i] === v} onChange={() => setAnswers((a) => ({ ...a, [i]: v }))} />
                      <span className="block rounded-xl border border-line bg-white px-3 py-2.5 text-center text-sm transition-colors peer-checked:border-forest peer-checked:bg-mist peer-checked:font-semibold peer-checked:text-forest peer-focus-visible:outline-2 peer-focus-visible:outline-sun">
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </li>
          ))}
        </ol>
        <button type="submit" className="btn-accent mt-8 w-full sm:w-auto">Voir mon résultat</button>
      </form>

      <aside aria-live="polite" ref={resultRef} className="scroll-mt-24">
        {result === null ? (
          <div className="card sticky top-24 !bg-mist/60 text-sm text-ink-soft">
            <p className="font-display text-xl text-ink">Votre résultat s&apos;affichera ici.</p>
            <p className="mt-3">Le diagnostic estime l&apos;exposition de vos tâches à l&apos;automatisation par l&apos;IA générative. C&apos;est un point de départ, pas un verdict.</p>
          </div>
        ) : (
          <div className="card sticky top-24">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">Votre résultat</p>
            <p className="mt-3 font-display text-5xl tabular-nums">{result}<span className="text-2xl"> %</span></p>
            <p className="text-sm text-ink-soft">de vos tâches sont exposées</p>
            <div className="mt-4 h-2 rounded-full bg-paper-deep">
              <div className="h-2 rounded-full bg-sun transition-[width] duration-500" style={{ width: `${result}%` }} />
            </div>
            <p className="mt-5 text-sm leading-relaxed">{verdict(result)}</p>
            {metier && <Link href={`/mon-metier/${metier}/`} className="btn-ghost mt-5 w-full">Voir la fiche métier</Link>}
            <Link href="/academie/" className="btn-primary mt-3 w-full">Commencer le parcours gratuit</Link>
            <p className="mt-4 text-xs text-ink-soft">
              Rapport détaillé avec plan d&apos;action personnalisé inclus dans <Link href="/tarifs/" className="font-semibold text-forest underline">After ai+</Link>.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
