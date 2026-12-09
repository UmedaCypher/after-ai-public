import type { Metadata } from 'next';
import Link from 'next/link';
import { getLigne } from '@/lib/offres';
import { CtaBand } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { AgentFlow } from '@/components/live/AgentFlow';
import { GridBg } from '@/components/GridBg';

const l = getLigne('business');

export const metadata: Metadata = {
  title: 'Business : l’IA dans votre entreprise',
  description: 'After AI Business : diagnostic des transformations professionnelles à partir de 490 € HT. Les coûts que l’IA peut réduire, le temps qu’elle peut rendre à vos équipes, un plan de transformation et la formation des salariés, pour les TPE et PME.',
};

/** Deux leviers, présentés sans promesse chiffrée : les gains se mesurent chez chaque client. */
const leviers = [
  { k: 'Levier 1 · Économies', t: 'Produire le même travail pour moins cher.',
    x: 'Saisie, relances, devis, comptes rendus, réponses types : une partie de ces tâches peut être confiée à l’IA. Le coût d’un dossier, d’une réponse ou d’un devis baisse.',
    m: 'Mesuré en euros par mois, tâche par tâche.' },
  { k: 'Levier 2 · Productivité', t: 'Faire plus avec la même équipe.',
    x: 'Le temps libéré va à ce que l’IA fait mal : le conseil, la qualité, la relation client, le développement. L’équipe traite plus de demandes, plus vite, sans travailler plus.',
    m: 'Mesuré en heures rendues par semaine, avant et après.' },
];

const etudes = [
  { n: '+14 %', t: 'de demandes résolues par heure chez des conseillers de support client équipés d’un assistant IA, et davantage chez les moins expérimentés.', s: 'Brynjolfsson, Li et Raymond, Quarterly Journal of Economics, 2025' },
  { n: '−40 %', t: 'de temps passé sur des tâches de rédaction professionnelle, à qualité égale ou meilleure, dans une expérience contrôlée.', s: 'Noy et Zhang, Science, 2023' },
];

const etapes = [
  ['Appel de 20 minutes', 'Gratuit. Vos process, vos priorités, et si un diagnostic vaut le coup.'],
  ['Diagnostic', 'Les tâches automatisables, les économies possibles en euros, le temps rendu en heures, un plan chiffré.'],
  ['Mise en place', 'Les outils retenus, les équipes formées avec l’Académie, un suivi dans la durée.'],
];

export default function Business() {
  return (
    <>
      <section className="relative overflow-hidden bg-ground-dark text-white">
        <div aria-hidden="true" className="absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-blue/25 blur-[140px]" />
        <div className="wrap enter relative grid gap-14 py-24 sm:py-32 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="font-mono text-[12.5px] text-steel-500">{l.brand} · TPE et PME</p>
            <h1 className="mt-5 t-h1-long text-balance text-white">L&apos;IA va faire baisser les prix de votre marché. <span className="text-steel-500">Baissez vos coûts avant.</span></h1>
            <p className="t-lead mt-7 max-w-xl text-steel-300">Un diagnostic montre ce que l&apos;IA peut prendre en charge dans votre entreprise, ce que vous y gagnez en coûts et en temps, et comment préparer vos équipes.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={l.cta.href} className="btn-inverse">{l.cta.label}</Link>
              <a href="#offres" className="btn border border-white/20 text-white hover:border-white">Voir les offres</a>
            </div>
          </div>
          <AgentFlow />
        </div>
      </section>

      <section className="relative">
        <GridBg fade="right" anchor="right" cells={[[0, 1], [2, 3], [3, 0]]} />
        <div className="wrap section-y relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="label-mono">Pourquoi maintenant</p>
            <h2 className="t-h2 mt-5">L&apos;IA fait baisser le coût de production des services.</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink-2 lg:pt-12">
            <p>Rédiger, classer, répondre, relancer, saisir : une grande partie du travail de bureau peut désormais être faite en partie par l&apos;IA.</p>
            <p>Les entreprises qui s&apos;y préparent gagnent du temps et des marges. Celles qui attendent devront suivre, et leurs équipes avec elles.</p>
          </div>
        </div>
        </div>
      </section>

      {/* Deux leviers, sur fond bleu */}
      <section className="section-blue relative overflow-hidden">
        <GridBg tone="blue" fade="corner" anchor="right" cells={[[0, 0], [2, 1], [1, 3]]} />
        <div className="wrap section-y relative">
          <p className="label-mono">Ce que vous y gagnez</p>
          <h2 className="t-h2 mt-5 max-w-4xl">Baisser vos coûts, <span className="text-steel-500">et rendre du temps à vos équipes.</span></h2>
          <div className="mt-16 grid gap-px overflow-hidden bg-on-blue-line sm:rounded-3xl md:grid-cols-2">
            {leviers.map((v) => (
              <div key={v.k} className="flex flex-col bg-blue py-8 sm:p-10">
                <span className="font-mono text-[12.5px]">{v.k}</span>
                <h3 className="mt-8 text-[1.75rem] font-semibold leading-tight tracking-tight">{v.t}</h3>
                <p className="mt-4 flex-1 text-base leading-relaxed text-on-blue">{v.x}</p>
                <p className="mt-8 border-t border-on-blue-line pt-5 font-mono text-[13px]">{v.m}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="label-mono">Ce que disent les études</p>
              <p className="mt-5 max-w-md text-lg leading-relaxed">Les gains existent, mais ils varient fortement d’une tâche à l’autre et sont parfois nuls. C’est pourquoi nous les mesurons chez vous plutôt que de les promettre.</p>
            </div>
            <dl className="grid gap-8 sm:grid-cols-2">
              {etudes.map((e) => (
                <div key={e.n} className="border-t border-on-blue-line pt-6">
                  <dt className="text-[clamp(2.5rem,2rem+2vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">{e.n}</dt>
                  <dd className="mt-4 text-[15px] leading-relaxed">{e.t}</dd>
                  <dd className="mt-3 font-mono text-[12px]">Source : {e.s}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="offres" className="scroll-mt-24 border-b border-line bg-ground-alt">
        <div className="wrap section-y grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="label-mono">Les offres</p>
            <h2 className="t-h2 mt-5">Mesurer, former, <span className="text-steel-500">transformer.</span></h2>
            <ol className="mt-10 border-t border-line">
              {etapes.map(([t, x], i) => (
                <li key={t} className="flex gap-5 border-b border-line py-5">
                  <span className="font-mono text-[13px] leading-7 text-blue">0{i + 1}</span>
                  <span><span className="block font-semibold">{t}</span><span className="text-[15px] text-ink-2">{x}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <ProduitList ligne={l} />
            <p className="mt-6 text-sm text-ink-2">Prestations proposées d’abord en pilote : le périmètre est défini avec chaque entreprise lors du premier appel.</p>
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card flex flex-col">
            <span className="label-mono">Pour vos équipes</span>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Les salariés concernés ne sont pas laissés seuls.</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-2">Chaque salarié peut tester son métier gratuitement, suivre les formations de l’Académie et, si besoin, explorer une reconversion.</p>
            <div className="mt-auto pt-8"><Link href="/academie/" className="btn-secondary">Voir l’Académie</Link></div>
          </div>
          <div className="card flex flex-col border-blue">
            <span className="label-mono text-blue">Premières entreprises</span>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Devenez entreprise pilote.</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-2">Les premiers diagnostics sont menés en pilote, en échange d’un retour d’expérience que nous pourrons publier avec votre accord.</p>
            <div className="mt-auto pt-8"><Link href="/contact/?sujet=pilote" className="btn-primary">Proposer mon entreprise</Link></div>
          </div>
        </div>
      </section>

      <CtaBand title={<>Combien vos process pourraient-ils vous coûter en moins&nbsp;? <span className="text-steel-500">Et combien d’heures vous rendre&nbsp;?</span></>} text="Un premier échange de 20 minutes, gratuit, pour le savoir."
        href={l.cta.href} label="Demander un appel" />
    </>
  );
}
