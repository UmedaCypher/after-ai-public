import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { getLigne } from '@/lib/offres';
import { CtaBand, PageHero, SectionHead } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { NewsletterForm } from '@/components/NewsletterForm';
import { MiniLesson } from '@/components/live/MiniLesson';
import { FormationCard } from '@/components/catalogue';
import { exposition, familles, formations, sourceEtude } from '@/lib/catalogue';
import { courses, totalMinutes } from '@/lib/courses';

/** Formations complètes, ouvertes en pilote aux organisations (accès par lien, hors catalogue public). */
const pilotes = courses.filter((c) => c.draft && !c.upcoming?.length);

const l = getLigne('academie');

export const metadata: Metadata = pageMeta({
  title: 'Académie : formations en ligne à l’IA',
  description: 'Formations en ligne pour comprendre l’IA, s’en servir au travail et préparer une reconversion. Parcours d’initiation gratuit, formations ouvertes en pilote aux organisations.',
  path: '/academie/',
});


const atouts = [
  ['Votre poste, vos tâches', 'Chaque formation part de situations réelles de travail.'],
  ['Court et concret', 'Des leçons de 10 minutes, sans jargon, utiles dès le lendemain.'],
  ['À votre rythme', 'En ligne, sur ordinateur ou téléphone, avec une attestation de réussite vérifiable.'],
];

export default function Academie() {
  return (
    <>
      <PageHero pillar="academie" label={l.brand} title="Prenez de l'avance sur vos collègues avec l'IA."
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

      <section id="pilote" className="wrap scroll-mt-24 pb-20">
        <div className="rounded-3xl border border-line bg-ground-alt p-6 sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="label-mono">Ouvertes en pilote aux organisations</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">{pilotes.length} formations complètes, prêtes à tester avec vos équipes.</h2>
              <p className="mt-3 max-w-2xl text-[15px] text-ink-2">Collectivités, opérateurs de l’emploi, entreprises et organismes de formation : nous ouvrons ces formations en pilote, sur demande. Formations non certifiantes et non éligibles aux financements de la formation professionnelle à ce jour.</p>
            </div>
            <Link href="/contact/?sujet=pilote" className="btn-primary shrink-0">Demander un accès pilote</Link>
          </div>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {pilotes.map((c) => (
              <li key={c.slug}>
                <Link href={`/academie/${c.slug}/`} className="card group flex h-full flex-col !bg-white transition-colors hover:border-ink/40">
                  <span className="text-lg font-semibold tracking-tight">{c.title}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">{c.summary}</span>
                  <span className="mt-4 font-mono text-[12.5px] text-muted">{c.modules.length} modules · {Math.round(totalMinutes(c) / 5) * 5} min de contenu</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="formations" className="wrap scroll-mt-24">
        <SectionHead label={`Catalogue · ${formations.length} formations`} title={<>Comprendre, maîtriser, <span className="text-steel-500">préparer la suite.</span></>}
          aside={<p className="max-w-xs text-sm text-ink-2">Le parcours d’initiation est ouvert à tous. {pilotes.length} formations sont ouvertes en pilote aux organisations ; les autres ouvrent progressivement.</p>} />
        <nav aria-label="Familles de formations" className="mt-10 flex flex-wrap gap-2">
          {familles.map((f) => (
            <a key={f.slug} href={`#${f.slug}`} className="chip transition-colors hover:border-ink hover:text-ink">{f.label} · {formations.filter((x) => x.famille === f.slug).length}</a>
          ))}
        </nav>
        {familles.map((f) => (
          <div key={f.slug} id={f.slug} className="scroll-mt-24 border-t border-line pt-10 mt-14">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-2xl font-semibold tracking-tight">{f.title}</h3>
              <p className="text-[15px] text-ink-2">{f.text}</p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {formations.filter((x) => x.famille === f.slug).map((x) => <FormationCard key={x.slug} f={x} />)}
            </div>
          </div>
        ))}
      </section>

      <section id="priorites" className="wrap section-y scroll-mt-24">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="label-mono">Ordre d’ouverture</p>
            <h2 className="t-h2 mt-5">Les métiers où l’IA est déjà là, <span className="text-steel-500">en premier.</span></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">L’ouverture des formations suit l’usage réel de l’IA au travail, pas seulement ce qu’elle pourrait faire en théorie. Les métiers administratifs et la relation client ouvrent en premier.</p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">Source : {sourceEtude.org}, « {sourceEtude.title} », {sourceEtude.date}. Données des États-Unis. Valeurs approchées, lues sur le graphique de l’étude. L’étude ne constate pas, à ce stade, de hausse générale du chômage dans les métiers exposés. <a href={sourceEtude.url} className="link" rel="noopener" target="_blank">Lire l’étude</a></p>
          </div>
          <figure>
            <figcaption className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ink-2">
              <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-blue" aria-hidden="true" />Usage de l’IA déjà observé</span>
              <span className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-steel-200" aria-hidden="true" />Tâches théoriquement réalisables par l’IA</span>
            </figcaption>
            <ul className="mt-6 space-y-4">
              {exposition.map((e) => (
                <li key={e.famille} className="grid grid-cols-[minmax(0,10.5rem)_1fr] items-center gap-4 text-sm sm:grid-cols-[13rem_1fr]">
                  <span className="text-ink-2">{e.famille}</span>
                  <span className="relative block h-6 rounded bg-steel-50" role="img" aria-label={`${e.observe} % observé, ${e.theorique} % théorique`}>
                    <span className="absolute inset-y-0 left-0 rounded bg-steel-200" style={{ width: `${e.theorique}%` }} />
                    <span className="absolute inset-y-0 left-0 rounded bg-blue" style={{ width: `${e.observe}%` }} />
                    <span className="absolute inset-y-0 flex items-center pl-2 font-mono text-[12px] font-semibold text-ink" style={{ left: `${e.observe}%` }}>{e.observe} %</span>
                  </span>
                </li>
              ))}
            </ul>
          </figure>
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
          <NewsletterForm source="academie" topic="les annonces d’ouverture des formations" />
        </div>
      </section>

      <CtaBand title="Par quelle formation commencer ?" text="Le diagnostic montre quelles tâches de votre métier l'IA peut accélérer, et par où commencer."
        href="/carriere/diagnostic/#diagnostic" label="Tester mon métier" secondaryHref="/business/" secondaryLabel="Former une équipe" tone="blue" />
    </>
  );
}
