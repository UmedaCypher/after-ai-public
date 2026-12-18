import Link from 'next/link';
import { Glow } from '@/components/Glow';
import { presets, taskById, level, type TaskId } from '@/lib/diagnostic';

/**
 * Héros centré « Le fil » (piste de charte) : titre au centre, deux repères flottants,
 * puis un fil tendu sur toute la largeur où sont suspendues des fiches métier.
 * Le fil est l'élément de marque : il renvoie au métier Jacquard de 1801, discrètement.
 * Les couleurs d'accent viennent de --accent / --accent-mark (posées par la page).
 */

type Fiche = { slug: string; metier: string; tache: string; niveau: 'élevé' | 'moyen' | 'faible'; reste: string };

// Familles de tâches et niveaux repris de lib/diagnostic.ts (jamais de pourcentage affiché).
const fiches: Fiche[] = [
  { slug: 'juriste', metier: 'Juriste', tache: 'Chercher de l’information', niveau: 'élevé', reste: 'Le conseil et l’arbitrage' },
  { slug: 'comptable', metier: 'Comptable', tache: 'Saisir et trier des données', niveau: 'élevé', reste: 'Le conseil au client' },
  { slug: 'conseiller-relation-client', metier: 'Conseiller client', tache: 'Répondre aux mêmes questions', niveau: 'élevé', reste: 'La relation et l’écoute' },
  { slug: 'monteur-video', metier: 'Monteur vidéo', tache: 'Créer des visuels et montages', niveau: 'moyen', reste: 'Le regard et le rythme' },
  { slug: 'developpeur', metier: 'Développeur', tache: 'Écrire ou corriger du code', niveau: 'élevé', reste: 'Relire, tester, sécuriser' },
  { slug: 'agent-immobilier', metier: 'Agent immobilier', tache: 'Conseiller, négocier', niveau: 'faible', reste: 'La confiance et la visite' },
];

// Le fil : une courbe douce, plus basse au centre. y en px pour une hauteur de 140.
const H = 140;
const fy = (x: number) => 34 + 62 * Math.sin(Math.PI * x); // x de 0 à 1
const path = (() => {
  const pts = Array.from({ length: 41 }, (_, i) => { const x = i / 40; return `${(x * 1000).toFixed(1)},${fy(x).toFixed(1)}`; });
  return `M${pts.join(' L')}`;
})();
const xs = [0.09, 0.255, 0.42, 0.585, 0.75, 0.915];
const tilt = [-3, 2, -1.5, 2.5, -2, 3];

const niveauBar = { 'élevé': 'w-[78%]', moyen: 'w-1/2', faible: 'w-1/5' } as const;

export function HeroFil() {
  return (
    <section className="hero-fil relative overflow-hidden border-b border-line">
      {/* Lavis de couleur, puis le quadrillage par-dessus (avec des repères en croix) */}
      <div aria-hidden="true" className="fil-halo pointer-events-none absolute inset-0" />
      <Glow />
      <svg aria-hidden="true" className="fil-cross pointer-events-none absolute inset-0 hidden h-full w-full md:block">
        <defs><pattern id="fil-cross" width="192" height="192" patternUnits="userSpaceOnUse"><path d="M56 64h16M64 56v16" stroke="rgb(11 14 20 / 0.28)" strokeWidth="1" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#fil-cross)" />
      </svg>
      <div className="wrap relative pt-12 text-center lg:pt-16">
        {/* Repères flottants, reliés au titre par un trait pointillé */}
        <div aria-hidden="true" className="fil-float pointer-events-none absolute left-[1%] top-[50%] hidden w-[252px] xl:block">
          <CarteSemaine />
          <svg className="absolute left-full top-[55%] h-[80px] w-[180px]" viewBox="0 0 180 80" fill="none"><path d="M2 2 C 90 2, 100 70, 172 70" stroke="var(--color-steel-300)" strokeWidth="1.5" strokeDasharray="4 5" /><circle cx="174" cy="70" r="3.5" fill="var(--accent)" stroke="var(--color-ink)" strokeWidth="1" /></svg>
        </div>
        <div aria-hidden="true" className="fil-float fil-float-2 pointer-events-none absolute right-[1%] top-[62%] hidden w-[252px] xl:block">
          <CarteObservatoire />
          <svg className="absolute right-full top-[50%] h-[40px] w-[182px]" viewBox="0 0 182 40" fill="none"><path d="M180 2 C 110 2, 80 31, 8 31" stroke="var(--color-steel-300)" strokeWidth="1.5" strokeDasharray="4 5" /><circle cx="6" cy="31" r="3.5" fill="var(--accent)" stroke="var(--color-ink)" strokeWidth="1" /></svg>
        </div>

        <div className="enter mx-auto max-w-[54rem]">
          <p className="glass-chip inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[12.5px] text-ink-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] ring-1 ring-ink/25" /><span className="hidden sm:inline">Institut indépendant · </span>IA et avenir du travail · France
          </p>
          <h1 className="t-h1-long mt-8 text-balance">
            60&nbsp;% des emplois sont exposés à l&apos;IA. <span className="fil-mark">Où en est le vôtre&nbsp;?</span>
          </h1>
          <p className="mt-4 font-mono text-[12.5px] text-muted">Source : FMI, 2024, économies avancées.</p>
          <p className="t-lead mx-auto mt-7 max-w-2xl text-ink-2">
            Salariés, testez votre métier en 3 minutes. Dirigeants, découvrez ce que l&apos;IA peut automatiser dans votre entreprise.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/carriere/diagnostic/#diagnostic" className="btn-primary fil-cta">Tester mon métier <span aria-hidden="true">→</span></Link>
            <Link href="/business/" className="btn-secondary glass-btn">Auditer mon entreprise</Link>
          </div>
        </div>
      </div>

      {/* Le fil et les fiches suspendues */}
      <div className="fil-scroll relative mt-10 overflow-x-auto pb-14 lg:mt-12 lg:overflow-visible lg:pb-20">
        <div className="relative h-[370px] w-[1180px] lg:left-1/2 lg:w-[max(1180px,min(1640px,118vw))] lg:-translate-x-1/2">
          <svg className="fil-line absolute inset-x-0 top-0 w-full" height={H} viewBox={`0 0 1000 ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <path d={path} fill="none" stroke="var(--accent-line)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          </svg>
          <ul className="absolute inset-0">
            {fiches.map((f, i) => (
              <li key={f.slug} className="fil-card absolute w-[210px] " style={{ left: `${xs[i] * 100}%`, top: fy(xs[i]) - 6, ['--tilt' as string]: `${tilt[i]}deg` }}>
                <span aria-hidden="true" className="fil-clip absolute left-1/2 top-0 z-10 h-5 w-3.5 -translate-x-1/2 rounded-[4px]" />
                <Link href={`/carriere/metiers/${f.slug}/`} className="glass-card mt-3 block rounded-2xl p-4 text-left transition-[border-color] hover:border-ink">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11.5px] text-muted">Fiche métier</span>
                    <span className="font-mono text-[11px] text-steel-500">0{i + 1}</span>
                  </div>
                  <p className="mt-6 text-lg font-semibold leading-tight tracking-tight">{f.metier}</p>
                  <p className="mt-3 text-[13px] text-ink-2">{f.tache}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-steel-100"><div className={`h-full rounded-full bg-ink ${niveauBar[f.niveau]}`} /></div>
                  <p className="mt-1.5 font-mono text-[11px] text-muted">Exposition {f.niveau}</p>
                  <p className="mt-4 border-t border-line pt-3 text-[13px] text-ink-2"><span className="text-muted">Reste humain : </span>{f.reste}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cartes flottantes : un bloc de couleur et un graphique tiré du diagnostic ---------- */

const cardShell = 'overflow-hidden rounded-[18px] bg-white text-left';

/** Semaine type d'un comptable, découpée par familles de tâches et colorée par niveau d'exposition. */
function CarteSemaine() {
  const alloc = presets.comptable as Record<TaskId, number>;
  const parts = (Object.entries(alloc) as [TaskId, number][])
    .map(([id, share]) => ({ id, share, lvl: level(taskById[id]) }))
    .sort((x, y) => ['élevé', 'moyen', 'faible'].indexOf(x.lvl) - ['élevé', 'moyen', 'faible'].indexOf(y.lvl) || y.share - x.share);
  const parLvl = (l: string) => Math.round(parts.filter((p) => p.lvl === l).reduce((t, p) => t + p.share, 0) * 100);
  const tone = { 'élevé': 'bg-white', moyen: 'bg-white/55', faible: 'bg-white/20' } as const;
  return (
    <div className="glass-frame"><div className={cardShell}>
      <div className="bg-blue p-4">
        <div className="flex items-center justify-between font-mono text-[11px] text-white"><span className="whitespace-nowrap">Diagnostic</span><span className="whitespace-nowrap">ex. comptable</span></div>
        <p className="mt-2 text-[15px] font-semibold leading-tight text-white">Votre semaine, vue par l’IA</p>
        <div className="mt-3 flex h-7 gap-[3px]">
          {parts.map((p) => <span key={p.id} className={`fil-seg rounded-[4px] ${tone[p.lvl]}`} style={{ flexGrow: p.share }} />)}
        </div>
        <div className="mt-1 flex justify-between font-mono text-[10px] text-white"><span>0 h</span><span>sa semaine</span><span>35 h</span></div>
      </div>
      <ul className="space-y-1.5 px-4 py-3 text-[12.5px] text-ink-2">
        {(['élevé', 'moyen', 'faible'] as const).map((l) => (
          <li key={l} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-[3px] bg-blue p-[2px]"><span className={`block h-full w-full rounded-[2px] ${tone[l]}`} /></span>
            <span className="flex-1">Exposition {({ 'élevé': 'élevée', moyen: 'moyenne', faible: 'faible' } as const)[l]}</span>
            <span className="font-mono text-[11.5px] text-ink">{parLvl(l)} %</span>
          </li>
        ))}
      </ul>
    </div></div>
  );
}

const nom = (slug: string) => slug.replace(/-/g, ' ').replace('agent immobilier', 'agent immo.').replace('video', 'vidéo');

/** Les 22 fiches de l'Observatoire, classées par part de la semaine passée sur des tâches très exposées. */
function CarteObservatoire() {
  const rows = Object.entries(presets).map(([slug, alloc]) => ({
    slug,
    v: (Object.entries(alloc) as [TaskId, number][]).reduce((t, [id, sh]) => t + (level(taskById[id]) === 'élevé' ? sh : 0), 0),
  })).sort((x, y) => y.v - x.v);
  return (
    <div className="glass-frame"><div className={cardShell}>
      <div className="bg-blue p-4 text-white">
        <div className="flex items-center justify-between font-mono text-[11px] text-white"><span>Observatoire</span><span>{rows.length} métiers</span></div>
        <div className="mt-3 flex h-20 items-end gap-[3px]">
          {rows.map((r, i) => (
            <span key={r.slug} className="fil-bar flex-1 rounded-t-[3px]" style={{ height: `${Math.max(6, r.v * 100)}%`, background: i < 3 ? '#fff' : 'rgb(255 255 255 / 0.55)', animationDelay: `${600 + i * 35}ms` }} />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[10px] text-white"><span>{nom(rows[0].slug)}</span><span>{nom(rows[rows.length - 1].slug)}</span></div>
      </div>
      <div className="px-4 py-3">
        <p className="text-[15px] font-semibold leading-tight">{rows.length} fiches métier</p>
        <p className="mt-1 text-[12.5px] leading-snug text-ink-2">Part de la semaine sur des tâches très exposées, par métier. Indicatif.</p>
      </div>
    </div></div>
  );
}
