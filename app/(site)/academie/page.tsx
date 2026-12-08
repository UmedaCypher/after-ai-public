import type { Metadata } from 'next';
import Link from 'next/link';
import { getLigne } from '@/lib/offres';
import { CtaBand, PageHero, SectionHead } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { NewsletterForm } from '@/components/NewsletterForm';
import { MiniLesson } from '@/components/live/MiniLesson';

const l = getLigne('academie');

export const metadata: Metadata = {
  title: 'Académie : formations en ligne à l’IA',
  description: 'After AI Academy : des formations en ligne pour comprendre l’IA, s’en servir au travail et préparer une évolution ou une reconversion. Formations à partir de 49 € TTC, parcours d’initiation gratuit.',
};

const formations = [
  { title: 'L’IA, par où commencer ?', meta: 'Disponible · 1 h', price: 'Gratuit', open: true, text: 'Ce qu’est l’IA générative, ce qu’elle sait faire, ses limites, et vos premiers usages en sécurité.' },
  { title: 'Comprendre l’IA et ses conséquences sur son métier', meta: 'Bientôt', price: 'À partir de 49 € TTC', open: false, text: 'Lire son poste tâche par tâche : ce qui change, ce qui reste, ce qu’il faut apprendre.' },
  { title: 'Maîtriser les outils IA au quotidien', meta: 'Bientôt', price: 'À partir de 49 € TTC', open: false, text: 'ChatGPT, Claude, Copilot, Mistral : lequel pour quoi, et comment les intégrer à votre journée.' },
  { title: 'Devenir un professionnel augmenté par l’IA', meta: 'Bientôt', price: 'À partir de 49 € TTC', open: false, text: 'Passer de l’essai à la méthode, tâche par tâche, en gardant la main.' },
  { title: 'Automatiser ses tâches administratives', meta: 'Bientôt', price: 'À partir de 49 € TTC', open: false, text: 'Courriers, comptes rendus, relances, classement : des automatisations simples, sans développeur.' },
  { title: 'Préparer une évolution ou une reconversion', meta: 'Bientôt', price: 'À partir de 49 € TTC', open: false, text: 'Faire le point, explorer les métiers moins exposés, construire son plan et son financement.' },
];

const atouts = [
  ['Votre poste, vos tâches', 'Chaque formation part de situations réelles de travail.'],
  ['Court et concret', 'Des leçons de 10 minutes, sans jargon, utiles dès le lendemain.'],
  ['À votre rythme', 'En ligne, sur ordinateur ou téléphone, avec une attestation de suivi.'],
];

export default function Academie() {
  return (
    <>
      <PageHero label={l.brand} title="Prenez de l'avance sur vos collègues avec l'IA."
        lead="Des formations en ligne pour comprendre l’IA, s’en servir dans votre métier et préparer la suite de votre carrière. Le parcours d’initiation est gratuit."
        aside={<div className="lg:rotate-[1.5deg]"><MiniLesson /></div>}>
        <Link href="/academie/l-ia-par-ou-commencer/" className="btn-primary">Commencer gratuitement</Link>
        <a href="#formations" className="btn-secondary">Voir les formations</a>
      </PageHero>

      <section className="wrap section-y">
        <div className="grid gap-5 sm:grid-cols-3">
          {atouts.map(([t, x]) => (
            <div key={t} className="border-l-2 border-blue pl-5">
              <h2 className="font-sans text-base font-semibold">{t}</h2>
              <p className="mt-2 text-sm text-ink-2">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="formations" className="wrap scroll-mt-24">
        <SectionHead label="Les formations" title={<>Comprendre, maîtriser, <span className="text-steel-500">préparer la suite.</span></>} />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {formations.map((p) => (
            <article key={p.title} className={`card flex flex-col ${p.open ? '' : 'bg-steel-50'}`}>
              <div className="flex items-center gap-2 text-xs">
                <span className={p.open ? 'rounded-full bg-blue px-2.5 py-1 font-semibold text-white' : 'chip'}>{p.meta}</span>
              </div>
              <h3 className="mt-5 text-xl">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{p.text}</p>
              <p className="mt-5 border-t border-line pt-4 text-[15px] font-semibold">{p.price}</p>
              {p.open
                ? <Link href="/academie/l-ia-par-ou-commencer/" className="mt-4 text-sm font-semibold text-ink hover:underline">Commencer →</Link>
                : <a href="#lancement" className="mt-4 text-sm font-semibold text-ink-2 hover:text-ink hover:underline">Être prévenu du lancement →</a>}
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="label-mono">Formules</p>
            <h2 className="t-h2 mt-5">Une formation, un parcours, <span className="text-steel-500">ou tout en abonnement.</span></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">Les formations payantes ouvrent progressivement. Entreprises et collectivités peuvent offrir l’accès à leurs salariés ou à leurs habitants.</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              <Link href="/business/" className="link">Licences pour les entreprises</Link>
              <Link href="/territoires/" className="link">Accès pour les territoires</Link>
            </div>
          </div>
          <ProduitList ligne={l} />
        </div>
      </section>

      <section id="lancement" className="scroll-mt-24 border-y border-line bg-ground-alt">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl">Être prévenu de l&apos;ouverture des formations</h2>
            <p className="mt-3 max-w-lg text-ink-2">Un e-mail quand une nouvelle formation ouvre. Les formations de l’Académie ne sont pas, à ce jour, certifiantes ni éligibles au CPF.</p>
          </div>
          <NewsletterForm source="academie" />
        </div>
      </section>

      <CtaBand title="Par quelle formation commencer ?" text="Le diagnostic montre quelles tâches de votre métier l'IA peut accélérer, et par où commencer."
        href="/carriere/diagnostic/#diagnostic" label="Tester mon métier" secondaryHref="/business/" secondaryLabel="Former une équipe" />
    </>
  );
}
