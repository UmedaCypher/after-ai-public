import type { Metadata } from 'next';
import Link from 'next/link';
import { getMetiers } from '@/lib/content';
import { CtaBand, ExposureBadge, PageHero, SectionHead } from '@/components/ui';
import { MetierMorph } from '@/components/live/MetierMorph';

export const metadata: Metadata = {
  title: 'Carrière',
  description: "Diagnostic métier gratuit, fiches métier et accompagnement à la reconversion : faites le point sur ce que l'IA change pour vous.",
};

const etapes = [
  { n: '01', t: 'Faire le diagnostic', x: 'Sept questions sur votre quotidien, un résultat immédiat, sans inscription.', href: '/carriere/diagnostic/#diagnostic', cta: 'Commencer' },
  { n: '02', t: 'Lire votre fiche métier', x: 'Les tâches exposées, celles qui restent humaines, les compétences à acquérir.', href: '/carriere/diagnostic/#fiches', cta: 'Voir les fiches' },
  { n: '03', t: 'Changer de voie si besoin', x: 'Pistes réalistes, financements et un conseiller pour construire le plan.', href: '/carriere/reconversion/', cta: 'Se reconvertir' },
];

export default function Carriere() {
  const metiers = getMetiers().slice(0, 6);
  return (
    <>
      <PageHero
        label="Carrière"
        title="Votre métier face à l'IA, en clair."
        lead="Savoir ce qui change, ce qui reste, et quoi faire ensuite. Pour les salariés, les indépendants et les personnes en recherche d'emploi."
        aside={<div className="lg:-rotate-[1.5deg]"><MetierMorph /></div>}
      >
        <Link href="/carriere/diagnostic/#diagnostic" className="btn-primary">Faire mon diagnostic</Link>
        <Link href="/carriere/reconversion/" className="btn-secondary">Se reconvertir</Link>
      </PageHero>

      <section className="wrap section-y">
        <SectionHead label="En trois temps" title="Du constat au plan d'action" />
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {etapes.map((e) => (
            <li key={e.n}>
              <Link href={e.href} className="card-link group flex h-full flex-col">
                <span className="label-mono">{e.n}</span>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{e.t}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-ink-2">{e.x}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium">
                  {e.cta}<span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap pb-24 lg:pb-32">
        <SectionHead label="Fiches métier" title="Les métiers les plus concernés"
          aside={<Link href="/carriere/diagnostic/#fiches" className="link text-[15px]">Toutes les fiches</Link>} />
        <ul className="mt-12 border-t border-line">
          {metiers.map((m) => (
            <li key={m.slug} className="border-b border-line">
              <Link href={`/carriere/metiers/${m.slug}/`} className="group flex flex-wrap items-center justify-between gap-4 py-5">
                <span>
                  <span className="block text-lg font-medium tracking-tight group-hover:text-blue">{m.title}</span>
                  <span className="text-sm text-muted">{m.family}</span>
                </span>
                <span className="flex items-center gap-6">
                  <ExposureBadge level={m.exposure} />
                  <span className="text-steel-300 transition-transform group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Besoin d'en parler à quelqu'un ?" text="Un conseiller After ai vous aide à construire votre plan : formation, financement, calendrier."
        href="/contact/?sujet=reconversion" label="Parler à un conseiller" secondaryHref="/academie/" secondaryLabel="Voir l'Académie" />
    </>
  );
}
