import type { Metadata } from 'next';
import Link from 'next/link';
import { getLigne } from '@/lib/offres';
import { CtaBand } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { AgentFlow } from '@/components/live/AgentFlow';

const l = getLigne('business');

export const metadata: Metadata = {
  title: 'Business : l’IA dans votre entreprise',
  description: 'After AI Business : diagnostic des transformations professionnelles à partir de 490 € HT, cartographie des tâches automatisables, plan de transformation et formation des équipes pour les TPE et PME.',
};

const etapes = [
  ['Appel de 20 minutes', 'Gratuit. Vos process, vos priorités, et si un diagnostic vaut le coup.'],
  ['Diagnostic', 'Les tâches automatisables, les gains estimés en heures et en euros, un plan chiffré.'],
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
            <p className="t-lead mt-7 max-w-xl text-steel-300">Un diagnostic montre ce que l&apos;IA peut prendre en charge dans votre entreprise, ce que vous y gagnez, et comment préparer vos équipes.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={l.cta.href} className="btn-inverse">{l.cta.label}</Link>
              <a href="#offres" className="btn border border-white/20 text-white hover:border-white">Voir les offres</a>
            </div>
          </div>
          <AgentFlow />
        </div>
      </section>

      <section className="wrap section-y">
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

      <CtaBand title="Combien vos process pourraient-ils vous coûter en moins ?" text="Un premier échange de 20 minutes, gratuit, pour le savoir."
        href={l.cta.href} label="Demander un appel" />
    </>
  );
}
