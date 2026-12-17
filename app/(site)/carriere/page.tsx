import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { getMetiers } from '@/lib/content';
import { CtaBand, ExposureBadge, PageHero, SectionHead } from '@/components/ui';
import { MetierMorph } from '@/components/live/MetierMorph';

export const metadata: Metadata = pageMeta({
  title: 'Carrière : s’adapter à l’IA',
  description: 'Diagnostic métier gratuit, plan d’adaptation et passerelles de reconversion : s’adapter à l’IA ou changer de métier, en connaissance de cause.',
  path: '/carriere/',
});

const etapes = [
  { n: '01', t: 'Le diagnostic', x: 'Votre semaine décrite en deux minutes : les heures que l’IA peut vous rendre, sans inscription.', href: '/carriere/diagnostic/#diagnostic', cta: 'Commencer' },
  { n: '02', t: 'Votre plan d’adaptation', x: 'Les tâches qui changent, les compétences à acquérir et les modules pour les acquérir.', href: '/academie/', cta: 'Voir l’Académie' },
  { n: '03', t: 'Vos passerelles', x: 'Les métiers proches et moins exposés, et comment financer le changement.', href: '/carriere/reconversion/', cta: 'Se reconvertir' },
];

export default function Carriere() {
  const metiers = getMetiers().slice(0, 6);
  return (
    <>
      <PageHero
        label="Carrière"
        title="S'adapter ou se reconvertir. Décidez en connaissance de cause."
        lead="Pour chaque métier, ce que l'IA change, ce qui reste, et les passerelles vers les métiers moins exposés."
        aside={<div className="lg:-rotate-[1.5deg]"><MetierMorph /></div>}
      >
        <Link href="/carriere/diagnostic/#diagnostic" className="btn-primary">Faire mon diagnostic</Link>
        <Link href="/carriere/reconversion/" className="btn-secondary">Se reconvertir</Link>
      </PageHero>

      <section className="wrap section-y">
        <SectionHead label="En trois temps" title="Du diagnostic au plan d'action" />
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

      <CtaBand title="Où en est votre métier ?" text="Trois minutes pour savoir ce qui va changer, ce qui restera, et vers quoi vous tourner si besoin."
        href="/carriere/diagnostic/#diagnostic" label="Tester mon métier" secondaryHref="/carriere/reconversion/" secondaryLabel="Voir les passerelles" />
    </>
  );
}
