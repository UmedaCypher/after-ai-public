import type { Metadata } from 'next';
import Link from 'next/link';
import { getMetiers } from '@/lib/content';
import { diagnosticNotice } from '@/lib/site';
import { CtaBand, PageHero } from '@/components/ui';
import { Diagnostic } from '@/components/Diagnostic';

export const metadata: Metadata = {
  title: 'Évaluer mon métier — Diagnostic gratuit : l’IA et votre métier',
  description: 'Diagnostic gratuit et anonyme : identifiez les activités de votre métier susceptibles d’être transformées par l’intelligence artificielle, les compétences à développer et des pistes pour préparer votre avenir professionnel.',
  alternates: { canonical: '/evaluer-mon-metier/' },
};

export default function EvaluerMonMetier() {
  const metiers = getMetiers();
  return (
    <>
      <PageHero
        label="Comprendre son avenir professionnel"
        status="Gratuit · anonyme · indicatif"
        title="Comment votre métier pourrait-il évoluer avec l’intelligence artificielle ?"
        lead={<>
          <p>Identifiez les activités de votre métier susceptibles d&apos;être transformées par l&apos;intelligence artificielle, découvrez les compétences à développer et explorez des pistes pour préparer votre avenir professionnel.</p>
          <p className="mt-5 border-l-2 border-blue pl-4 text-[15px] leading-relaxed text-muted">{diagnosticNotice}</p>
        </>}
      >
        <a href="#diagnostic" className="btn-primary">Évaluer gratuitement mon métier <span aria-hidden="true">→</span></a>
        <Link href="/methodologie/#diagnostic" className="btn-secondary">Comment ça fonctionne</Link>
      </PageHero>

      <section id="diagnostic" className="wrap scroll-mt-24 section-y">
        <Diagnostic metiers={metiers.map(({ slug, title, preserved, skills, bridges }) => ({ slug, title, preserved, skills, bridges }))} />
      </section>

      <section className="wrap pb-24">
        <div className="grid gap-8 border-t border-ink pt-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="label-mono">Observatoire</p>
            <h2 className="mt-3 text-3xl">Les fiches métier</h2>
            <p className="mt-3 max-w-2xl text-ink-2">Pour {metiers.length} métiers : les tâches que l&apos;IA peut transformer, celles qui restent humaines, les compétences à développer et des passerelles possibles.</p>
          </div>
          <Link href="/observatoire/metiers/" className="btn-secondary">Parcourir les fiches métier</Link>
        </div>
      </section>

      <CtaBand
        title="Vous accompagnez des salariés ou des demandeurs d’emploi ?"
        text="Entreprises, OPCO, acteurs de l’emploi : nous pouvons adapter cette démarche à vos publics, dans le cadre d’un projet pilote."
        href="/contact/?sujet=diagnostic"
        cta="Échanger avec nous"
        secondaryHref="/diagnostic-transformations/"
        secondaryLabel="Le diagnostic pour les organisations"
      />
    </>
  );
}
