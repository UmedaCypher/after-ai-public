import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/ui';
import { AgentFlow } from '@/components/live/AgentFlow';

export const metadata: Metadata = {
  title: 'Espace entreprises',
  description: "Audit de vos process, plan d'automatisation chiffré et mise en place de l'IA pour les TPE et PME : produire autant, à moindre coût.",
};

const offres = [
  { id: 'appel', n: '01', t: 'Appel découverte', x: 'Vos process, vos coûts, vos priorités. On regarde ensemble si un audit vaut le coup.', f: '20 minutes, à distance', p: 'Gratuit' },
  { id: 'audit', n: '02', t: 'Audit des process', x: 'Un rapport qui liste les tâches automatisables, les gains estimés en heures et en euros, et un plan d’automatisation chiffré.', f: 'Rapport écrit', p: 'dès 490 €' },
  { id: 'deploiement', n: '03', t: 'Mise en place', x: 'Installation des outils retenus et formation de l’équipe avec les modules en ligne de l’Académie.', f: 'Mission', p: 'sur devis' },
];

export default function Entreprises() {
  return (
    <>
      <section className="relative overflow-hidden bg-ground-dark text-white">
        <div aria-hidden="true" className="absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-blue/25 blur-[140px]" />
        <div className="wrap enter relative grid gap-14 py-24 sm:py-32 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="font-mono text-[12.5px] text-steel-500">Espace entreprises</p>
            <h1 className="mt-5 t-h1-long text-balance text-white">L&apos;IA va faire baisser les prix de votre marché. <span className="text-steel-500">Baissez vos coûts avant.</span></h1>
            <p className="t-lead mt-7 max-w-xl text-steel-300">Vos concurrents automatisent déjà. Un audit de vos process montre ce que l&apos;IA peut prendre en charge, ce que vous économisez, et comment le mettre en place.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact/?sujet=entreprise" className="btn-inverse">Réserver un appel de 20 min</Link>
              <a href="#offres" className="btn border border-white/20 text-white hover:border-white">Voir la démarche</a>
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
            <p>Les entreprises qui automatisent pourront proposer des prix plus bas. Celles qui attendent devront suivre, avec des marges plus faibles.</p>
          </div>
        </div>
      </section>

      <section id="offres" className="scroll-mt-24 border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <p className="label-mono">La démarche</p>
          <h2 className="mt-4 t-h2">Trois étapes. Chacune se commande seule.</h2>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {offres.map((o) => (
              <article key={o.id} id={o.id} className="card flex scroll-mt-24 flex-col bg-white">
                <span className="font-mono text-[12.5px] text-blue">{o.n}</span>
                <h3 className="mt-3 text-xl">{o.t}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{o.x}</p>
                <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-4 text-sm">
                  <span className="text-ink-2">{o.f}</span>
                  <span className="text-right font-semibold">{o.p}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink-2">Prix indicatifs, ajustés à la taille de l&apos;entreprise.</p>
        </div>
      </section>

      <section id="licences" className="wrap section-y scroll-mt-24">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card flex flex-col">
            <span className="label-mono">Pour vos équipes</span>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Les salariés concernés ne sont pas laissés seuls.</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-2">Chaque salarié a accès au parcours Carrière : diagnostic de son métier, plan d&apos;adaptation et passerelles vers les métiers moins exposés.</p>
          </div>
          <div className="card flex flex-col border-blue">
            <span className="label-mono text-blue">Offre de lancement</span>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight">Premières entreprises : audit à tarif réduit.</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-2">En échange, un retour d&apos;expérience que nous pourrons publier.</p>
            <div className="mt-auto pt-8"><Link href="/contact/?sujet=entreprise" className="btn-primary">En profiter</Link></div>
          </div>
        </div>
      </section>

      <CtaBand title="Combien vos process pourraient-ils vous coûter en moins ?" text="Un premier échange de 20 minutes, gratuit, pour le savoir."
        href="/contact/?sujet=entreprise" label="Réserver un appel" />
    </>
  );
}
