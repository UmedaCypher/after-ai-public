import type { Metadata } from 'next';
import Link from 'next/link';
import { getMetiers } from '@/lib/content';
import { CtaBand, ExposureBadge, PageHero } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Fiches métier — Transformation des métiers par l’intelligence artificielle',
  description: 'Pour chaque métier : les tâches que l’IA transforme, celles qui restent humaines, les compétences à développer et les passerelles possibles.',
  alternates: { canonical: '/observatoire/metiers/' },
};

export default function Metiers() {
  const metiers = getMetiers();
  return (
    <>
      <PageHero label="Observatoire · Fiches métier" status="Analyses éditoriales"
        title="Les métiers, tâche par tâche."
        lead={<p>Pour chaque métier : les tâches que l&apos;intelligence artificielle peut transformer, celles qui reposent sur l&apos;humain, les compétences à développer et des passerelles à explorer. Le niveau indiqué est une estimation éditoriale de l&apos;exposition des tâches, pas un risque de disparition du métier.</p>}>
        <Link href="/evaluer-mon-metier/#diagnostic" className="btn-primary">Évaluer mon métier</Link>
        <Link href="/methodologie/" className="btn-secondary">Notre méthodologie</Link>
      </PageHero>
      <section className="wrap section-y">
        <ul className="grid border-t border-ink md:grid-cols-2 md:gap-x-10">
          {metiers.map((m) => (
            <li key={m.slug}>
              <Link href={`/observatoire/metiers/${m.slug}/`} className="group flex h-full flex-col border-b border-line py-7">
                <span className="flex flex-wrap items-center justify-between gap-3">
                  <span className="label-mono">{m.family}</span>
                  <ExposureBadge level={m.exposure} />
                </span>
                <span className="mt-4 text-2xl font-semibold tracking-tight group-hover:text-blue">{m.title}</span>
                <span className="mt-2 text-[15px] leading-relaxed text-ink-2">{m.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand title="Votre métier n’a pas encore de fiche ?" text="Dites-nous lequel : nous priorisons les prochaines fiches selon les demandes reçues."
        href="/contact/?sujet=observatoire" cta="Proposer un métier" />
    </>
  );
}
