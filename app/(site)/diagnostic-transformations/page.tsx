import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { declinaisons, etapes, livrables, offre } from '@/lib/offre';
import { CtaBand, PageHero, SectionHead, StatusTag } from '@/components/ui';

export const metadata: Metadata = {
  title: `${offre.name} — Projet pilote pour entreprises, branches et territoires`,
  description: `${offre.positionnement} Proposé sous forme de projet pilote par ${site.name}.`,
  alternates: { canonical: '/diagnostic-transformations/' },
};

export default function DiagnosticTransformations() {
  return (
    <>
      <PageHero label="Offre pilote" status="Projet pilote · périmètre sur mesure"
        title={offre.name}
        lead={<p>{offre.positionnement}</p>}>
        <Link href="/contact/?sujet=pilote" className="btn-primary">Échanger sur un projet pilote <span aria-hidden="true">→</span></Link>
        <a href="#methode" className="btn-secondary">Voir la méthode</a>
      </PageHero>

      <section id="methode" className="wrap section-y scroll-mt-24">
        <SectionHead num="01" label="Méthodologie proposée" title="Cinq étapes, de la compréhension à l’action." />
        <ol className="mt-14 grid border-t border-ink md:grid-cols-5">
          {etapes.map((e, i) => (
            <li key={e.t} className="border-b border-line py-8 md:border-b-0 md:border-l md:px-5 md:first:border-l-0 md:first:pl-0">
              <span className="font-mono text-[12.5px] text-blue">Étape {i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{e.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{e.x}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead num="02" label="Livrables envisagés" title="Ce que l’organisation obtient." />
            <p className="mt-6 text-[17px] leading-relaxed text-ink-2">La liste exacte des livrables est arrêtée avec vous lors du cadrage, en fonction du périmètre retenu.</p>
          </div>
          <ul className="border-t border-ink">
            {livrables.map((l) => (
              <li key={l} className="flex items-center gap-4 border-b border-line py-4 text-[17px]"><span className="h-1.5 w-1.5 shrink-0 bg-blue" />{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section-y">
        <SectionHead num="03" label="Déclinaisons" title="Une démarche, trois échelles." />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {declinaisons.map((d) => (
            <div key={d.id} id={d.id} className="rule-top scroll-mt-28">
              <p className="label-mono">{d.for}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{d.t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{d.x}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap section-y grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead num="04" label="Modalités" title="Un projet pilote, construit avec vous." />
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-2 lg:pt-14">
            <p>Ces prestations sont proposées, dans un premier temps, comme des projets pilotes : le périmètre, la durée, les livrables et les conditions sont définis avec chaque organisation.</p>
            <p>Les conditions financières sont établies sur devis, après le premier échange. Aucun tarif public n&apos;est fixé à ce stade.</p>
            <p>L&apos;analyse s&apos;appuie sur les principes décrits dans notre <Link href="/methodologie/" className="link">méthodologie</Link> : une lecture à l&apos;échelle des tâches, des sources documentées et des limites explicitées.</p>
            <StatusTag>Premiers projets pilotes en cours de constitution</StatusTag>
          </div>
        </div>
      </section>

      <CtaBand label="Projet pilote" title="Explorons vos enjeux." text={offre.micro}
        href="/contact/?sujet=pilote" cta="Échanger sur un projet pilote" secondaryHref="/entreprises/" secondaryLabel="Retour à l’offre entreprises" />
    </>
  );
}
