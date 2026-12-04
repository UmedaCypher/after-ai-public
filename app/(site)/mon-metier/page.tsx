import type { Metadata } from 'next';
import Link from 'next/link';
import { getMetiers } from '@/lib/content';
import { CtaBand, ExposureBadge, PageHero } from '@/components/ui';
import { Diagnostic } from '@/components/Diagnostic';

export const metadata: Metadata = {
  title: "Mon métier et l'IA",
  description: "Diagnostic gratuit : découvrez quelles tâches de votre métier l'IA transforme, et les compétences à développer.",
};

export default function MonMetier() {
  const metiers = getMetiers();
  return (
    <>
      <PageHero
        eyebrow="Mon métier et l'IA"
        title="Que change l'IA pour votre métier ?"
        lead="Répondez à sept questions sur votre quotidien. Vous saurez quelle part de vos tâches est exposée, ce qui reste humain, et par où commencer."
      >
        <a href="#diagnostic" className="btn-accent">Faire le diagnostic</a>
        <a href="#fiches" className="btn-ghost">Parcourir les fiches métier</a>
      </PageHero>

      <section id="diagnostic" className="container-page scroll-mt-24 py-16">
        <Diagnostic metiers={metiers.map(({ slug, title }) => ({ slug, title }))} />
      </section>

      <section id="fiches" className="container-page scroll-mt-24">
        <p className="eyebrow">Fiches métier</p>
        <h2 className="mt-4 text-3xl sm:text-4xl">Les métiers les plus concernés</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">Tâches exposées, tâches préservées, compétences à acquérir et passerelles possibles. De nouvelles fiches chaque mois.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {metiers.map((m) => (
            <Link key={m.slug} href={`/mon-metier/${m.slug}/`} className="card group flex flex-col transition-colors hover:border-ink/30">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-ink-soft">{m.family}</span>
                <ExposureBadge level={m.exposure} />
              </div>
              <h3 className="mt-4 text-xl group-hover:text-forest">{m.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{m.summary}</p>
              <span className="mt-5 text-sm font-semibold text-forest">Lire la fiche →</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        title="Votre métier n'est pas encore dans la liste ?"
        text="Dites-nous lequel : nous priorisons les prochaines fiches selon vos demandes."
        href="/contact/?sujet=autre"
        label="Proposer un métier"
      />
    </>
  );
}
