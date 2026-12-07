import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero } from '@/components/ui';
import { MiniLesson } from '@/components/live/MiniLesson';

export const metadata: Metadata = {
  title: 'Académie After ai',
  description: "Des parcours en ligne courts et concrets pour apprendre à utiliser l'IA dans votre métier.",
};

const parcours = [
  { title: "L'IA, par où commencer ?", level: 'Débutant', duration: '1 h', free: true, text: "Ce qu'est l'IA générative, ce qu'elle sait faire, ses limites, et vos premiers usages en toute sécurité." },
  { title: 'Bien écrire ses demandes (prompts)', level: 'Débutant', duration: '2 h', free: false, text: 'Obtenir des réponses utiles : contexte, consignes, exemples, vérification.' },
  { title: 'Les outils du quotidien', level: 'Débutant', duration: '3 h', free: false, text: 'ChatGPT, Claude, Copilot, Mistral : lequel pour quoi, et comment les intégrer à votre journée.' },
  { title: "L'IA pour les métiers administratifs", level: 'Intermédiaire', duration: '4 h', free: false, text: 'Courriers, comptes rendus, plannings, classement : gagner du temps sans perdre la maîtrise.' },
  { title: "L'IA pour la relation client", level: 'Intermédiaire', duration: '4 h', free: false, text: 'Réponses assistées, analyse des retours, supervision des agents conversationnels.' },
  { title: 'Utiliser l’IA de façon responsable', level: 'Tous niveaux', duration: '1 h 30', free: false, text: 'Données personnelles, confidentialité, droits d’auteur, biais et cadre européen.' },
];

const atouts = [
  ['Des heures gagnées chaque semaine', 'L’IA appliquée aux tâches qui vous prennent le plus de temps.'],
  ['Votre poste, vos tâches', 'Chaque module part de situations réelles de votre métier.'],
  ['Simple', 'Des leçons de 10 minutes, sans jargon, utiles dès le lendemain.'],
];

export default function Academie() {
  return (
    <>
      <PageHero label="Académie After ai" title="Prenez de l'avance sur vos collègues avec l'IA."
        lead="Des modules courts, adaptés à votre poste. Vous apprenez sur vos vraies tâches et vous gagnez du temps dès le lendemain. Le premier est gratuit."
        aside={<div className="lg:rotate-[1.5deg]"><MiniLesson /></div>}>
        <Link href="/academie/l-ia-par-ou-commencer/" className="btn-primary">Commencer le module gratuit</Link>
        <a href="#parcours" className="btn-secondary">Voir les parcours</a>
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

      <section id="parcours" className="wrap scroll-mt-24">
        <h2 className="t-h2">Les parcours</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {parcours.map((p) => (
            <article key={p.title} className="card flex flex-col">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="chip">{p.level}</span>
                <span className="text-ink-2">{p.duration}</span>
                {p.free
                  ? <span className="ml-auto rounded-full bg-blue px-2.5 py-1 font-semibold text-white">Gratuit</span>
                  : <span className="ml-auto text-ink-2">After ai+</span>}
              </div>
              <h3 className="mt-4 text-xl">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{p.text}</p>
              <Link href={p.free ? '/academie/l-ia-par-ou-commencer/' : '/contact/?sujet=academie'} className="mt-6 text-sm font-semibold text-ink hover:underline">
                {p.free ? 'Commencer →' : 'Être prévenu de l’ouverture →'}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-2">L&apos;Académie ouvre progressivement. Les parcours marqués After ai+ sont en cours de production.</p>
      </section>

      <CtaBand title="Combien d'heures pouvez-vous gagner ?" text="Le diagnostic montre quelles tâches de votre métier l'IA peut accélérer, et par où commencer."
        href="/carriere/diagnostic/#diagnostic" label="Tester mon métier" secondaryHref="/entreprises/" secondaryLabel="Former une équipe" />
    </>
  );
}
