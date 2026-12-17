import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { getLigne } from '@/lib/offres';
import { CtaBand } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { AgentFlow } from '@/components/live/AgentFlow';
import { GridBg } from '@/components/GridBg';
import { MiniIllus } from '@/components/MiniIllus';
import { PillarLabel } from '@/components/PillarMark';

const l = getLigne('business');

export const metadata: Metadata = pageMeta({
  title: 'Business : l’IA dans votre entreprise',
  description: 'Diagnostic des transformations dès 490 € HT pour TPE et PME : coûts que l’IA peut réduire, temps gagné, plan de transformation et formation des équipes.',
  path: '/business/',
});

/** Deux leviers, sans promesse chiffrée : les gains se mesurent chez chaque client. */
const leviers = [
  { k: 'Économies', illus: 'economies' as const, t: 'Le même travail, pour moins cher.', x: 'Saisie, relances, devis : le coût de chaque dossier baisse.', m: 'Mesuré en euros par mois' },
  { k: 'Productivité', illus: 'productivite' as const, t: 'Plus de travail utile, avec la même équipe.', x: 'Le temps libéré va aux clients, à la qualité, au développement.', m: 'Mesuré en heures par semaine' },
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
            <PillarLabel slug="business" n="03" label={`${l.brand} · TPE et PME`} inverse />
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

      {/* Deux leviers */}
      <section className="wrap section-y pt-0 lg:pt-0">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="label-mono">Ce que vous y gagnez</p>
            <h2 className="t-h2 mt-5">Deux leviers, <span className="text-steel-500">mesurés chez vous.</span></h2>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {leviers.map((v, i) => (
            <div key={v.k} className="card group flex items-start gap-6 sm:gap-8">
              <MiniIllus name={v.illus} className="w-28 shrink-0 sm:w-36" />
              <div>
                <span className="font-mono text-[12.5px] text-blue">0{i + 1} · {v.k}</span>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight">{v.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{v.x}</p>
                <p className="label-mono mt-4">{v.m}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[13px] leading-relaxed text-muted">
          Les gains varient selon les tâches. Repères publiés : +14 % de demandes traitées par heure en support client (Brynjolfsson, Li et Raymond, 2025) ; −40 % de temps sur des tâches de rédaction (Noy et Zhang, 2023).
        </p>
        <Link href="/outils/calculateur-rentabilite-ia/" className="group mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-line-strong sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <span>
            <span className="label-mono">Outil gratuit</span>
            <span className="mt-2 block text-xl font-semibold tracking-tight">Vos licences d’IA sont-elles rentables&nbsp;?</span>
            <span className="mt-1 block text-[15px] text-ink-2">Coût des licences, temps gagné après relecture, seuil de rentabilité : le calcul en deux minutes.</span>
          </span>
          <span className="btn-secondary shrink-0">Faire le calcul <span aria-hidden="true" className="ml-1 transition-transform duration-200 group-hover:translate-x-1">→</span></span>
        </Link>
      </section>

      <section id="offres" className="scroll-mt-24 border-y border-line bg-ground-alt">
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
        href={l.cta.href} label="Demander un appel" tone="blue" />
    </>
  );
}
