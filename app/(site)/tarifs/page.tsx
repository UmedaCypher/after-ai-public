import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, CtaBand } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { lignes } from '@/lib/offres';

export const metadata: Metadata = {
  title: 'Tarifs',
  description: 'Les offres d’After AI : publications gratuites, formations en ligne à partir de 49 € TTC, diagnostic des transformations professionnelles à partir de 490 € HT, programmes territoriaux sur mesure.',
};

export default function Tarifs() {
  return (
    <>
      <PageHero label="Tarifs" title="Ce qui est gratuit, ce qui est payant."
        lead="Les publications et le diagnostic de votre métier restent gratuits. Les formations, les diagnostics d'entreprise et les programmes financent la plateforme.">
        <a href="#academie" className="btn-primary">Particuliers</a>
        <a href="#business" className="btn-secondary">Entreprises</a>
        <a href="#territoires" className="btn-secondary">Collectivités</a>
      </PageHero>

      {lignes.map((l, i) => (
        <section key={l.slug} id={l.slug} className={`scroll-mt-24 ${i % 2 ? 'border-y border-line bg-ground-alt' : ''}`}>
          <div className="wrap section-y grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="label-mono">{l.pillar} · {l.public}</p>
              <h2 className="t-h2 mt-5">{l.brand}</h2>
              <p className="mt-4 max-w-sm text-ink-2">{l.claim}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
                <Link href={l.cta.href} className="btn-primary">{l.cta.label}</Link>
                <Link href={l.href} className="link text-[15px]">Voir l&apos;offre {l.name}</Link>
              </div>
            </div>
            <ProduitList ligne={l} />
          </div>
        </section>
      ))}

      <section className="wrap pb-16">
        <p className="max-w-3xl text-sm text-ink-2">
          Les offres marquées « En pilote » sont proposées à un petit nombre de premiers clients, leur périmètre est défini avec vous. Les offres marquées « Bientôt » ne sont pas encore commercialisées. Tarifs indicatifs, susceptibles d&apos;évoluer.
        </p>
      </section>

      <CtaBand
        title={<>Une question sur une offre&nbsp;? <span className="text-steel-500">Parlons-en.</span></>}
        text="Un premier échange de 20 minutes, sans engagement, pour voir ce qui correspond à votre situation."
        href="/contact/"
        label="Nous contacter"
      />
    </>
  );
}
