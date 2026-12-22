import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { getMetiers } from '@/lib/content';
import { CtaBand, ExposureBadge, PageHero } from '@/components/ui';
import { Diagnostic } from '@/components/Diagnostic';

export const metadata: Metadata = pageMeta({
  title: 'Diagnostic gratuit : mon métier et l’IA',
  description: 'Diagnostic gratuit en 3 minutes : les tâches de votre métier que l’IA transforme, celles qui restent les vôtres et les compétences à développer.',
  path: '/carriere/diagnostic/',
});

export default function Diagnostic_Page() {
  const metiers = getMetiers();
  return (
    <>
      <PageHero aside={<Planche sujet="diagnostic" />}
        label="Carrière · Diagnostic"
        title="Que change l'IA pour votre métier ?"
        lead="Décrivez votre semaine de travail en quelques écrans. Vous saurez combien d'heures l'IA peut vous rendre, ce qui reste humain chez vous, et par où commencer."
      >
        <a href="#diagnostic" className="btn-primary">Commencer le diagnostic</a>
        <a href="#fiches" className="btn-secondary">Parcourir les fiches métier</a>
      </PageHero>

      <section id="diagnostic" className="wrap scroll-mt-24 section-y">
        <Diagnostic metiers={metiers.map(({ slug, title, preserved, skills, bridges, aliases }) => ({ slug, title, preserved, skills, bridges, aliases }))} />
      </section>

      <section id="fiches" className="wrap scroll-mt-24">
        <p className="label-mono">Fiches métier</p>
        <h2 className="mt-4 t-h2">Les métiers les plus concernés</h2>
        <p className="mt-3 max-w-2xl text-ink-2">Tâches exposées, tâches préservées, compétences à acquérir et passerelles possibles. De nouvelles fiches chaque mois.</p>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {metiers.map((m) => (
            <Link key={m.slug} href={`/carriere/metiers/${m.slug}/`} className="card-link group flex flex-col transition-colors hover:border-line-strong">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-ink-2">{m.family}</span>
                <ExposureBadge level={m.exposure} />
              </div>
              <h3 className="mt-4 text-xl group-hover:text-ink">{m.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{m.summary}</p>
              <span className="mt-5 text-sm font-semibold text-ink">Lire la fiche →</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        title="Votre métier n'est pas encore dans la liste ?"
        text="Dites-nous lequel : nous priorisons les prochaines fiches selon vos demandes."
        href="/contact/?sujet=autre"
        label="Proposer un métier"
        tone="blue"
      />
    </>
  );
}
