'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { compute, presets, profile, questions, tasks, type TaskId } from '@/lib/diagnostic';
import { Illus, WeekBoard, frame, swatch } from '@/components/diagnostic/Illus';

type Metier = { slug: string; title: string; preserved: string[] };
type Step = 'intro' | 'metier' | 'hours' | 'week' | `q:${string}` | 'analyse' | 'result';

const flow: Step[] = ['intro', 'metier', 'hours', 'week', ...questions.map((q) => `q:${q.id}` as Step), 'analyse', 'result'];
const counted: Step[] = flow.filter((s) => s !== 'intro' && s !== 'analyse' && s !== 'result');

const reduce = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Diagnostic({ metiers }: { metiers: Metier[] }) {
  const [step, setStep] = useState<Step>('intro');
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd');
  const [query, setQuery] = useState('');
  const [metier, setMetier] = useState<Metier | null>(null);
  const [hours, setHours] = useState(35);
  const [alloc, setAlloc] = useState<Partial<Record<TaskId, number>>>({});
  const [touched, setTouched] = useState(false);
  const [picks, setPicks] = useState<Record<string, number>>({});
  const box = useRef<HTMLDivElement>(null);

  const idx = flow.indexOf(step);
  const allocated = tasks.reduce((s, t) => s + (alloc[t.id] ?? 0), 0);
  const top = useMemo(() => tasks.filter((t) => (alloc[t.id] ?? 0) > 0 && t.rate[1] > 0.2).sort((a, b) => (alloc[b.id] ?? 0) - (alloc[a.id] ?? 0))[0], [alloc]);

  function go(next: Step, d: 'fwd' | 'back' = 'fwd') {
    setDir(d);
    if (next === 'week') {
      const p = !touched && metier ? presets[metier.slug] : undefined;
      setAlloc((a) => fit(p ? Object.fromEntries(Object.entries(p).map(([k, v]) => [k, Math.round((v ?? 0) * hours)])) : a, hours));
    }
    setStep(next);
    const r = box.current?.getBoundingClientRect();
    if (r && r.top < 0) box.current?.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
  }
  const next = () => go(flow[idx + 1]);
  const back = () => go(flow[Math.max(0, idx - 1)], 'back');

  function pick(qid: string, v: number) {
    setPicks((p) => ({ ...p, [qid]: v }));
    setTimeout(() => go(flow[flow.indexOf(`q:${qid}` as Step) + 1]), 260);
  }

  // Clavier : 1, 2, 3 pour répondre ; Entrée pour continuer.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
      if (step.startsWith('q:')) {
        const q = questions.find((x) => `q:${x.id}` === step)!;
        const n = Number(e.key) - 1;
        if (n >= 0 && n < q.choices.length) pick(q.id, n);
      }
      if (e.key === 'Enter' && (step === 'intro' || step === 'hours' || (step === 'week' && allocated > 0))) next();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (step !== 'analyse') return;
    const id = setTimeout(() => go('result'), reduce() ? 300 : 700 + tasks.filter((t) => alloc[t.id]).length * 320);
    return () => clearTimeout(id);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  function restart() {
    setPicks({}); setAlloc({}); setTouched(false); setMetier(null); setQuery(''); setHours(35);
    go('intro', 'back');
  }

  const result = step === 'result' ? compute({ hours, alloc, picks }) : null;
  const pos = counted.indexOf(step);

  return (
    <div ref={box} className="scroll-mt-24 rounded-3xl border border-line bg-steel-50/60 p-5 sm:p-10">
      {pos >= 0 && (
        <div className="mb-8 flex items-center gap-4">
          <button type="button" onClick={back} className="label-mono -ml-1 rounded-md px-1 hover:text-ink">← Retour</button>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-steel-100" role="progressbar" aria-valuemin={1} aria-valuemax={counted.length} aria-valuenow={pos + 1} aria-label="Progression">
            <div className="h-full rounded-full bg-ink transition-[width] duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ width: `${((pos + 1) / counted.length) * 100}%` }} />
          </div>
          <span className="label-mono tabular-nums">{String(pos + 1).padStart(2, '0')} / {String(counted.length).padStart(2, '0')}</span>
        </div>
      )}

      <div key={step} className={`dg-step ${dir === 'back' ? 'back' : ''}`} aria-live="polite">
        {step === 'intro' && (
          <Layout illus={<WeekBoard hours={35} alloc={{ redaction: 9, donnees: 6, questions: 5, reunions: 7, relation: 5, synthese: 3 }} ai={{ redaction: 0.4, donnees: 0.5, questions: 0.35, synthese: 0.4, reunions: 0.1 }} caption="Exemple : la semaine d’une assistante de direction. En bleu, ce que l’IA pourrait prendre." />}>
            <p className="label-mono">Diagnostic · environ 2 minutes</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">Votre semaine, vue par l’IA</h2>
            <p className="mt-4 max-w-md text-ink-2">Vous décrivez comment se répartit votre temps. Nous estimons, tâche par tâche, combien d’heures l’IA peut vous rendre et ce qui restera à vous.</p>
            <ul className="mt-6 space-y-2 text-[15px] text-ink-2">
              <li className="flex gap-3"><Dot />Neuf écrans courts, une question à la fois</li>
              <li className="flex gap-3"><Dot />Gratuit, anonyme, rien n’est enregistré</li>
            </ul>
            <button type="button" onClick={next} className="btn-primary mt-8">Commencer <span aria-hidden="true">→</span></button>
          </Layout>
        )}

        {step === 'metier' && (
          <Layout illus={<Illus id="search" />}>
            <Q title="Quel est votre métier ?" help="Si votre métier a une fiche, nous préremplissons votre semaine. Vous pourrez tout ajuster." />
            <div className="relative mt-6 max-w-md">
              <input autoFocus value={metier ? metier.title : query} onChange={(e) => { setMetier(null); setQuery(e.target.value); }}
                onKeyDown={(e) => { if (e.key === 'Enter') next(); }}
                placeholder="Ex. : comptable, juriste, assistante…" className="field" aria-label="Votre métier" />
              {!metier && query.length > 0 && (
                <ul className="mt-2 overflow-hidden rounded-xl border border-line bg-white">
                  {metiers.filter((m) => norm(m.title).includes(norm(query))).slice(0, 5).map((m) => (
                    <li key={m.slug}><button type="button" onClick={() => setMetier(m)} className="flex w-full items-center justify-between px-4 py-3 text-left text-[15px] hover:bg-steel-50">{m.title}<span className="label-mono">Fiche</span></button></li>
                  ))}
                  <li className="px-4 py-3 text-[14px] text-muted">Pas dans la liste ? Continuez, le diagnostic marche pour tous les métiers.</li>
                </ul>
              )}
            </div>
            {!query && !metier && (
              <div className="mt-5 flex max-w-md flex-wrap gap-2">
                {metiers.map((m) => <button key={m.slug} type="button" onClick={() => setMetier(m)} className="chip hover:border-ink hover:text-ink">{m.title}</button>)}
              </div>
            )}
            <div className="mt-8 flex gap-3">
              <button type="button" onClick={next} className="btn-primary">{metier || query ? 'Continuer' : 'Passer'} <span aria-hidden="true">→</span></button>
            </div>
          </Layout>
        )}

        {step === 'hours' && (
          <Layout illus={<WeekBoard hours={hours} alloc={{}} caption={`Environ ${fmtH(hours / 5)} par jour sur cinq jours.`} />}>
            <Q title="Combien d’heures travaillez-vous par semaine ?" help="Une moyenne suffit." />
            <div className="mt-8 flex items-center gap-5">
              <Stepper onClick={() => setHours((h) => Math.max(5, h - 1))} label="Une heure de moins">−</Stepper>
              <p className="w-28 text-center text-5xl font-semibold tabular-nums tracking-tight">{hours}<span className="text-2xl text-muted"> h</span></p>
              <Stepper onClick={() => setHours((h) => Math.min(70, h + 1))} label="Une heure de plus">+</Stepper>
            </div>
            <input type="range" min={5} max={70} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-8 w-full max-w-md accent-[#0b0e14]" aria-label="Heures par semaine" />
            <div className="mt-8"><button type="button" onClick={next} className="btn-primary">Continuer <span aria-hidden="true">→</span></button></div>
          </Layout>
        )}

        {step === 'week' && (
          <Layout illus={<WeekBoard hours={hours} alloc={alloc} caption="Le reste de la semaine compte comme « autres tâches »." />} mobileIllus={<MiniBar hours={hours} alloc={alloc} />}>
            <Q title="Comment se répartit votre semaine ?" help={metier && presets[metier.slug] ? `Préremplie pour « ${metier.title} ». Ajustez avec + et −.` : 'Ajoutez des heures à chaque type de tâche, à peu près.'} />
            <p className="mt-5 font-mono text-[13px] tabular-nums text-muted">
              {allocated} h réparties sur {hours} h{hours - allocated > 0 ? ` · reste ${hours - allocated} h` : ''}
            </p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {tasks.map((t) => {
                const v = alloc[t.id] ?? 0;
                const set = (d: number) => { setTouched(true); setAlloc((a) => ({ ...a, [t.id]: Math.max(0, Math.min(v + d, v + hours - allocated)) })); };
                return (
                  <li key={t.id} className="flex items-center gap-3 py-2.5">
                    <span className={`h-3.5 w-3.5 shrink-0 rounded ${swatch[t.id]}`} />
                    <span className="flex-1 text-[15px] leading-tight">{t.label}</span>
                    <Stepper small onClick={() => set(-1)} label={`Une heure de moins : ${t.label}`} disabled={v === 0}>−</Stepper>
                    <span className="w-12 text-center font-mono text-[14px] tabular-nums">{v} h</span>
                    <Stepper small onClick={() => set(1)} label={`Une heure de plus : ${t.label}`} disabled={allocated >= hours}>+</Stepper>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8"><button type="button" onClick={next} disabled={allocated === 0} className="btn-primary disabled:cursor-not-allowed disabled:opacity-40">Continuer <span aria-hidden="true">→</span></button></div>
          </Layout>
        )}

        {questions.map((q) => step === `q:${q.id}` && (
          <Layout key={q.id} illus={<Illus id={q.illus} top={top} />}>
            <Q title={q.q(top)} help={q.help} />
            <div className="mt-8 grid max-w-md gap-2.5">
              {q.choices.map((c, n) => (
                <button key={c.label} type="button" onClick={() => pick(q.id, n)}
                  className={`group flex items-center gap-4 rounded-xl border px-4 py-3.5 text-left text-[15px] transition-colors ${picks[q.id] === n ? 'border-ink bg-ink text-white' : 'border-line-strong bg-white hover:border-ink'}`}>
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border font-mono text-[12px] ${picks[q.id] === n ? 'border-white/30' : 'border-line text-muted group-hover:border-ink group-hover:text-ink'}`}>{n + 1}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </Layout>
        ))}

        {step === 'analyse' && <Analyse alloc={alloc} />}

        {step === 'result' && result && <ResultView r={result} hours={hours} alloc={alloc} picks={picks} metier={metier} onRestart={restart} />}
      </div>
    </div>
  );
}

function Layout({ children, illus, mobileIllus }: { children: React.ReactNode; illus: React.ReactNode; mobileIllus?: React.ReactNode }) {
  return (
    <div className="grid items-center gap-8 lg:min-h-[440px] lg:grid-cols-[1fr_420px] lg:gap-16">
      {mobileIllus && <div className="lg:hidden">{mobileIllus}</div>}
      <div>{children}</div>
      {!mobileIllus && <div className="lg:hidden">{illus}</div>}
      <div className="hidden lg:block">{illus}</div>
    </div>
  );
}

function Q({ title, help }: { title: string; help: string }) {
  return (
    <>
      <h2 className="max-w-xl text-2xl leading-tight sm:text-[2rem]">{title}</h2>
      <p className="mt-3 max-w-md text-ink-2">{help}</p>
    </>
  );
}

function Stepper({ children, onClick, label, small, disabled }: { children: React.ReactNode; onClick: () => void; label: string; small?: boolean; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} disabled={disabled}
      className={`grid shrink-0 place-items-center rounded-full border border-line-strong bg-white text-ink transition-[transform,border-color] hover:border-ink active:scale-95 disabled:opacity-30 disabled:hover:border-line-strong ${small ? 'h-9 w-9 text-lg' : 'h-12 w-12 text-2xl'}`}>
      {children}
    </button>
  );
}

function MiniBar({ hours, alloc }: { hours: number; alloc: Partial<Record<TaskId, number>> }) {
  return (
    <div className="flex h-3 overflow-hidden rounded-full bg-steel-100">
      {tasks.map((t) => (alloc[t.id] ? <div key={t.id} className={`dg-seg ${swatch[t.id]}`} style={{ width: `${((alloc[t.id] ?? 0) / hours) * 100}%` }} /> : null))}
    </div>
  );
}

function Analyse({ alloc }: { alloc: Partial<Record<TaskId, number>> }) {
  const list = tasks.filter((t) => alloc[t.id]);
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((x) => x + 1), 320);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="mx-auto max-w-lg py-6">
      <div className={frame}>
        <p className="label-mono flex items-center gap-2"><span className="live-dot" />Analyse de votre semaine</p>
        <ul className="relative mt-5">
          <span className="scanline" aria-hidden="true" />
          {list.map((t, i) => (
            <li key={t.id} className="live-row flex items-center gap-4 border-b border-line py-3 last:border-0" style={{ animationDelay: `${i * 80}ms` }}>
              <span className={`h-3 w-3 rounded ${swatch[t.id]}`} />
              <span className="flex-1 text-[15px]">{t.label}</span>
              {i < n
                ? <span className="font-mono text-[12.5px] text-blue-deep">analysé</span>
                : <span className="flex items-center gap-1.5 text-[12.5px] text-muted"><span className="typing" />en cours</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function useCount(target: number, delay = 0) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reduce()) { setV(target); return; }
    let raf = 0; const t0 = performance.now() + delay;
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 1400));
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, delay]);
  return v;
}

function ResultView({ r, hours, alloc, picks, metier, onRestart }: {
  r: ReturnType<typeof compute>; hours: number; alloc: Partial<Record<TaskId, number>>; picks: Record<string, number>; metier: Metier | null; onRestart: () => void;
}) {
  const [ai, setAi] = useState<Partial<Record<TaskId, number>>>({});
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setAi(Object.fromEntries(r.perTask.map((p) => [p.task.id, p.hours ? p.saved / p.hours : 0]))), 250);
    return () => clearTimeout(id);
  }, [r]);
  const low = useCount(r.low, 500), high = useCount(r.high, 500);
  const days = useCount(r.daysPerYear, 900);
  const prof = profile(r.share);
  const first = r.perTask.filter((p) => p.saved >= 0.25).slice(0, 3);
  const human = [
    ...(metier?.preserved.slice(0, 2) ?? []),
    ...r.perTask.filter((p) => p.task.human).map((p) => p.task.human!),
    picks.enjeu === 2 ? 'Vérifier, signer et assumer les décisions' : 'Juger, choisir et vérifier ce que produit l’IA',
  ].slice(0, 3);
  const objectif = picks.objectif ?? 0, usage = picks.usage ?? 0;

  async function share() {
    const text = `Selon le diagnostic After ai, l’IA pourrait me rendre ${r.low} à ${r.high} h par semaine. Et vous ?`;
    const url = `${location.origin}/carriere/diagnostic/`;
    try {
      if (navigator.share) { await navigator.share({ title: 'Mon diagnostic After ai', text, url }); return; }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true); setTimeout(() => setCopied(false), 2500);
    } catch { /* partage annulé */ }
  }

  return (
    <div>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="label-mono">Votre résultat{metier ? ` · ${metier.title}` : ''}</p>
            <span className="rounded-full bg-ink px-3 py-1 text-[13px] font-medium text-white">{prof.name}</span>
          </div>
          <p className="mt-6 text-[15px] text-ink-2">L’IA pourrait vous rendre environ</p>
          <p className="mt-1 text-6xl font-semibold tabular-nums tracking-[-0.04em] sm:text-7xl">
            {low} à {high}<span className="text-3xl tracking-tight sm:text-4xl"> h</span>
          </p>
          <p className="mt-1 text-lg">par semaine, sur {hours} h travaillées.</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-soft px-3.5 py-1.5 text-[14px] text-blue-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />Soit l’équivalent de {days} jours de travail par an
          </p>
          <p className="mt-6 max-w-lg leading-relaxed text-ink-2">{prof.text}</p>
          <p className="mt-4 text-[13px] text-muted">Estimation indicative, calculée à partir de vos réponses. <a href="#methode" className="underline underline-offset-2 hover:text-ink">Comment c’est calculé</a></p>
        </div>
        <WeekBoard hours={hours} alloc={alloc} ai={ai} caption="En bleu : la part de chaque tâche que l’IA pourrait prendre." />
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        <div className="card">
          <p className="label-mono">À confier à l’IA en premier</p>
          <ol className="mt-5 space-y-5">
            {(first.length ? first : r.perTask.slice(0, 1)).map((p, n) => (
              <li key={p.task.id} className="flex gap-4">
                <span className="font-mono text-[13px] text-muted">{String(n + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-medium">{p.task.label}</p>
                  <p className="font-mono text-[13px] text-blue-deep">≈ {fmtH(p.saved)} par semaine</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{p.task.tip}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="card">
          <p className="label-mono">Ce qui reste à vous</p>
          <ul className="mt-5 space-y-3">
            {human.map((h) => <li key={h} className="flex gap-3 text-[15px]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />{h}</li>)}
          </ul>
          {metier && <Link href={`/carriere/metiers/${metier.slug}/`} className="link mt-6 inline-block text-[14px]">Lire la fiche métier →</Link>}
        </div>
        <div className="card !bg-ink text-white">
          <p className="font-mono text-[12.5px] text-steel-300">Votre première étape</p>
          {objectif === 1 ? (
            <>
              <p className="mt-5 text-xl font-semibold tracking-tight">Voir vers quels métiers aller</p>
              <p className="mt-2 text-[14px] leading-relaxed text-steel-300">Les passerelles vers des métiers moins exposés, avec les compétences que vous avez déjà.</p>
              <Link href="/carriere/reconversion/" className="btn-inverse mt-6 w-full">Explorer les passerelles</Link>
            </>
          ) : usage === 0 ? (
            <>
              <p className="mt-5 text-xl font-semibold tracking-tight">Prendre l’IA en main, sans jargon</p>
              <p className="mt-2 text-[14px] leading-relaxed text-steel-300">Le parcours gratuit pour vos premières tâches avec l’IA, en quelques minutes par jour.</p>
              <Link href="/academie/l-ia-par-ou-commencer/" className="btn-inverse mt-6 w-full">Commencer gratuitement</Link>
            </>
          ) : (
            <>
              <p className="mt-5 text-xl font-semibold tracking-tight">Passer de l’essai à la méthode</p>
              <p className="mt-2 text-[14px] leading-relaxed text-steel-300">Vous utilisez déjà l’IA. Les modules de l’Académie vous aident à en tirer ces heures, tâche par tâche.</p>
              <Link href="/academie/" className="btn-inverse mt-6 w-full">Voir l’Académie</Link>
            </>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button type="button" onClick={share} className="btn-secondary">{copied ? 'Lien copié' : 'Partager mon résultat'}</button>
        <button type="button" onClick={onRestart} className="btn-secondary">Recommencer</button>
      </div>

      <details id="methode" className="group mt-10 scroll-mt-28 border-t border-line pt-6">
        <summary className="flex cursor-pointer list-none items-center justify-between text-[15px] font-medium">Comment c’est calculé<span className="text-muted transition-transform group-open:rotate-45">+</span></summary>
        <div className="mt-5 max-w-3xl space-y-4 text-[14px] leading-relaxed text-ink-2">
          <p>Pour chaque type de tâche, nous appliquons une fourchette de temps que l’IA générative peut prendre ou accélérer, puis nous l’ajustons selon vos réponses : tâches répétitives, travail sur écran, modèles, enjeu d’erreur. Les heures que vous n’avez pas réparties comptent avec un taux faible.</p>
          <p>Ces fourchettes sont des hypothèses de travail d’After ai, pas des mesures. Nous les ferons évoluer à partir des études publiques sur l’exposition des métiers à l’IA. Le résultat dit un ordre de grandeur, pas ce que votre employeur fera de ce temps.</p>
          <table className="w-full max-w-xl text-left">
            <thead><tr className="border-b border-line font-mono text-[12.5px] text-muted"><th className="py-2 font-medium">Type de tâche</th><th className="py-2 text-right font-medium">Hypothèse</th></tr></thead>
            <tbody>{tasks.map((t) => <tr key={t.id} className="border-b border-line"><td className="py-2">{t.label}</td><td className="py-2 text-right font-mono tabular-nums">{Math.round(t.rate[0] * 100)} à {Math.round(t.rate[1] * 100)} %</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

/** Ramène la répartition sous le total d'heures, en retirant d'abord aux tâches les plus lourdes. */
function fit(a: Partial<Record<TaskId, number>>, hours: number) {
  const out = { ...a };
  let sum = Object.values(out).reduce((s, v) => s + (v ?? 0), 0);
  while (sum > hours) {
    const k = (Object.keys(out) as TaskId[]).sort((x, y) => (out[y] ?? 0) - (out[x] ?? 0))[0];
    out[k] = (out[k] ?? 0) - 1; sum--;
  }
  return out;
}

function Dot() { return <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />; }
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function fmtH(h: number) {
  const m = Math.round(h * 2) / 2;
  if (m < 1) return `${Math.max(15, Math.round((h * 60) / 15) * 15)} min`;
  return `${String(m).replace('.', ',')} h`;
}
