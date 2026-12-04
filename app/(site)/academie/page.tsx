import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero } from '@/components/ui';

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
  ['Concret', 'Chaque leçon part d’une tâche réelle de votre quotidien.'],
  ['À votre rythme', 'Des modules de 10 à 20 minutes, sur ordinateur ou mobile.'],
  ['Attesté', 'Une attestation de suivi à la fin de chaque parcours.'],
];

export default function Academie() {
  return (
    <>
      <PageHero eyebrow="Académie After ai" title="Apprenez l'IA par votre métier, pas par la technique."
        lead="Des parcours courts, en vidéo et en exercices, pensés pour des non-spécialistes. Le premier est gratuit.">
        <a href="#parcours" className="btn-accent">Voir les parcours</a>
        <Link href="/tarifs/" className="btn-ghost">Tarifs</Link>
      </PageHero>

      <section className="container-page py-14">
        <div className="grid gap-5 sm:grid-cols-3">
          {atouts.map(([t, x]) => (
            <div key={t} className="border-l-2 border-sun pl-5">
              <h2 className="font-sans text-base font-semibold">{t}</h2>
              <p className="mt-2 text-sm text-ink-soft">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="parcours" className="container-page scroll-mt-24">
        <h2 className="text-3xl sm:text-4xl">Les parcours</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {parcours.map((p) => (
            <article key={p.title} className="card flex flex-col">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="tag">{p.level}</span>
                <span className="text-ink-soft">{p.duration}</span>
                {p.free
                  ? <span className="ml-auto rounded-full bg-sun px-2.5 py-1 font-semibold text-white">Gratuit</span>
                  : <span className="ml-auto text-ink-soft">After ai+</span>}
              </div>
              <h3 className="mt-4 text-xl">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{p.text}</p>
              <Link href="/contact/?sujet=academie" className="mt-6 text-sm font-semibold text-forest hover:underline">
                {p.free ? 'Commencer →' : 'Être prévenu de l’ouverture →'}
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-soft">L&apos;Académie ouvre progressivement. Les parcours marqués After ai+ sont en cours de production.</p>
      </section>

      <CtaBand title="Former toute une équipe ?" text="Licences Académie avec suivi de progression pour le manager, à partir de quelques salariés."
        href="/entreprises/#offres" label="Offre entreprises" />
    </>
  );
}
