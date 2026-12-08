import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { etapes } from '@/lib/offre';
import { CtaBand, PageHero, RuledList, SectionHead, TagList } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Entreprises — Anticiper l’impact de l’intelligence artificielle sur vos métiers',
  description: `${site.name} accompagne les entreprises dans la compréhension des transformations liées à l’intelligence artificielle et dans la préparation de leurs collaborateurs : diagnostic des activités, compétences à développer, plan d’adaptation.`,
  alternates: { canonical: '/entreprises/' },
};

const axes = [
  { t: 'Diagnostic des activités et des métiers', x: 'Décrire les métiers de l’organisation à l’échelle des tâches.' },
  { t: 'Identification des tâches susceptibles d’être transformées', x: 'Distinguer ce qui peut être automatisé, assisté ou ce qui reste humain.' },
  { t: 'Analyse des opportunités et des risques', x: 'Pour l’activité, pour les équipes et pour les personnes.' },
  { t: 'Identification des compétences à développer', x: 'Compétences techniques, mais aussi humaines et organisationnelles.' },
  { t: 'Sensibilisation des collaborateurs', x: 'Comprendre ce qui change, sans jargon ni alarmisme.' },
  { t: 'Accompagnement des transformations organisationnelles', x: 'Associer les équipes, les managers et les représentants du personnel.' },
  { t: 'Construction de plans d’adaptation', x: 'Des actions concrètes, priorisées et réalistes.' },
];

const publics = [
  'TPE et PME', 'Directions générales', 'Directions des ressources humaines', 'Responsables de formation',
  'Fédérations professionnelles', 'Branches professionnelles', 'Réseaux d’entreprises',
];

export default function Entreprises() {
  return (
    <>
      <PageHero label={`${site.name} — Entreprises`} status="Projets pilotes"
        title={<>Anticiper les mutations <span className="text-steel-500">pour renforcer la résilience des organisations.</span></>}
        lead={<p>{site.name} accompagne les entreprises dans la compréhension des transformations provoquées par l&apos;intelligence artificielle et dans la préparation de leurs collaborateurs. L&apos;objectif : dépasser la simple adoption d&apos;outils pour intégrer les dimensions humaines, organisationnelles et professionnelles.</p>}>
        <Link href="/contact/?sujet=pilote" className="btn-primary">Échanger sur vos enjeux <span aria-hidden="true">→</span></Link>
        <Link href="/diagnostic-transformations/" className="btn-secondary">Notre offre pilote</Link>
      </PageHero>

      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHead num="01" label="L’enjeu" title="Au-delà des outils, des métiers qui évoluent." />
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-2 lg:pt-14">
            <p>L&apos;intelligence artificielle ne change pas seulement les logiciels utilisés. Elle modifie la répartition des tâches, les compétences attendues, l&apos;organisation du travail et parfois le sens des métiers.</p>
            <p>Anticiper ces évolutions permet de saisir les opportunités, de limiter les risques pour les équipes et de préparer les compétences avant que les difficultés n&apos;apparaissent.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="02" label="Axes d’intervention" title="Sept axes pour anticiper les transformations." />
          <div className="mt-14"><RuledList items={axes} /></div>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead num="03" label="Offre prioritaire" title="Le diagnostic des transformations professionnelles." />
            <p className="mt-6 text-[17px] leading-relaxed text-ink-2">Un dispositif exploratoire pour mieux comprendre comment l&apos;intelligence artificielle pourrait transformer vos métiers, vos activités et vos besoins en compétences. Il est proposé sous forme de projet pilote, dont le périmètre est défini avec chaque organisation.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/diagnostic-transformations/" className="btn-primary">Découvrir la démarche</Link>
              <Link href="/contact/?sujet=pilote" className="btn-secondary">Échanger sur un projet pilote</Link>
            </div>
          </div>
          <ol className="border-t border-ink">
            {etapes.map((e, i) => (
              <li key={e.t} className="flex gap-6 border-b border-line py-5">
                <span className="font-mono text-[12.5px] leading-7 text-blue">Étape {i + 1}</span>
                <span><span className="block text-lg font-semibold tracking-tight">{e.t}</span><span className="text-[15px] text-ink-2">{e.x}</span></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap section-y grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead num="04" label="Publics concernés" title="Pour qui ?" />
            <div className="mt-10"><TagList items={publics} /></div>
          </div>
          <div>
            <SectionHead num="05" label="Vos collaborateurs" title="Préparer les équipes." />
            <p className="mt-6 text-[17px] leading-relaxed text-ink-2">Chaque salarié peut utiliser gratuitement le diagnostic individuel pour comprendre ce qui pourrait évoluer dans son poste, et suivre le parcours d&apos;initiation de l&apos;Académie. Des programmes de sensibilisation et des licences collectives sont en préparation.</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              <Link href="/evaluer-mon-metier/" className="link">Le diagnostic individuel</Link>
              <Link href="/academie/" className="link">L’Académie</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand label={site.signatures.entreprises} title="Parlons de vos métiers." text="Un premier échange pour comprendre vos enjeux et définir ensemble un périmètre d’intervention adapté."
        href="/contact/?sujet=pilote" cta="Échanger sur vos enjeux" secondaryHref="/methodologie/" secondaryLabel="Notre méthodologie" />
    </>
  );
}
