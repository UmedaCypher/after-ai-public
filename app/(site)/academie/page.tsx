import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { getLigne } from '@/lib/offres';
import { CtaBand, PageHero, SectionHead } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { NewsletterForm } from '@/components/NewsletterForm';
import { Atelier } from './Atelier';
import './academie.css';
import { FormationList, FormationVedette } from '@/components/catalogue';
import { tutoPath, tutoriels } from '@/lib/tutoriels';
import { exposition, familles, formations, sourceEtude } from '@/lib/catalogue';

function Pictogram({index}:{index:number}) {
  return <svg viewBox="0 0 96 64" width="96" height="64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 32H94M48 2V62" opacity=".3" strokeDasharray="1 4"/>
    {index===0 ? <g><path d="M16 40L48 25 80 40 48 55Z" fill="currentColor" fillOpacity=".15"/><path d="M16 29L48 14 80 29 48 44Z" fill="white"/><path d="M32 29L48 21 64 29 48 37Z" fill="currentColor"/></g>
      : index===1 ? <g><circle cx="48" cy="32" r="23"/><path d="M48 9A23 23 0 0 1 68 20L48 32Z" fill="currentColor" fillOpacity=".18"/><path d="M48 15V32L62 24M16 25H8M20 33H4M16 41H10"/><circle cx="48" cy="32" r="2" fill="currentColor"/></g>
      : <g><path d="M12 49H34V33H56V17H80" strokeWidth="2"/><path d="M12 41L32 20 57 9" strokeDasharray="2 4"/><circle cx="34" cy="33" r="4" fill="white"/><circle cx="56" cy="17" r="5" fill="currentColor"/></g>}
  </svg>;
}

const l = getLigne('academie');

export const metadata: Metadata = pageMeta({
  title: 'Académie : formations en ligne à l’IA',
  description: 'Formations en ligne pour comprendre l’IA, s’en servir au travail et préparer une reconversion. Dès 49 € TTC, parcours d’initiation gratuit.',
  path: '/academie/',
});


const atouts = [
  ['Votre poste, vos tâches', 'Chaque formation part de situations réelles de travail.'],
  ['Court et concret', 'Des leçons de 10 minutes, sans jargon, utiles dès le lendemain.'],
  ['À votre rythme', 'En ligne, sur ordinateur ou téléphone, avec une attestation de réussite vérifiable.'],
];

/** Porte d'entrée du catalogue, présentée à part au-dessus de la liste. */
const gratuite = formations.find((f) => f.status === 'disponible' && f.price === 'Gratuit');

export default function Academie() {
  return (
    <div className="ac-spectre">
      <div className="ac-intro">
      <PageHero pillar="academie" label={l.brand} title={<>Prenez de l&apos;avance sur vos collègues <span>avec l&apos;IA.</span></>}
        lead="Des formations en ligne pour comprendre l’IA, s’en servir dans votre métier et préparer la suite de votre carrière. Le parcours d’initiation est gratuit."
        aside={<Atelier />}>
        <Link href="/academie/l-ia-par-ou-commencer/" className="btn-primary">Commencer gratuitement</Link>
        <a href="#formations" className="btn-secondary">Voir les formations</a>
      </PageHero>
      </div>

      <section className="wrap section-y ac-perks">
        <div className="grid gap-10 sm:grid-cols-3 lg:gap-16">
          {atouts.map(([t, x], i) => (
            <div key={t} className="ac-perk">
              <Pictogram index={i} />
              <h2 className="font-sans text-base font-semibold">{t}</h2>
              <p className="mt-2 text-sm text-ink-2">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="formations" className="wrap scroll-mt-24">
        <SectionHead label={`Catalogue · ${formations.length} formations`} title={<>Comprendre, maîtriser, <span className="text-steel-500">préparer la suite.</span></>}
          aside={<p className="max-w-xs text-[15px] text-ink-2">Le premier module de chaque formation est en accès libre.</p>} />
        {gratuite && <div className="mt-12"><FormationVedette f={gratuite} /></div>}
        <nav aria-label="Familles de formations" className="mt-12 flex flex-wrap gap-2">
          {familles.map((f) => <a key={f.slug} href={`#${f.slug}`} className="ac-famille">{f.label}</a>)}
        </nav>
        {familles.map((f) => (
          <div key={f.slug} id={f.slug} className="mt-16 grid scroll-mt-24 gap-4 lg:mt-24 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start lg:pt-6">
              <h3>{f.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{f.text}</p>
            </div>
            <FormationList items={formations.filter((x) => x.famille === f.slug && x !== gratuite)} />
          </div>
        ))}
      </section>

      <section id="tutoriels" className="wrap scroll-mt-24 pt-20 sm:pt-28">
        <SectionHead title={<>Prendre un outil en main, <span className="text-steel-500">gratuitement.</span></>}
          aside={<p className="max-w-xs text-[15px] text-ink-2">Des tutoriels pas à pas, sans inscription, avec des fichiers d’entraînement. <Link href="/academie/tutoriels/" className="link">Voir les tutoriels</Link></p>} />
        <ul className="mt-10 grid gap-x-16 md:grid-cols-2">
          {tutoriels.map((t) => (
            <li key={t.slug} className="border-t border-line">
              <Link href={tutoPath(t.slug)} className="group block py-5">
                <span className="block text-lg font-semibold tracking-tight transition-colors group-hover:text-blue-deep">{t.outil}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-ink-2">{t.titre}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="priorites" className="wrap section-y scroll-mt-24">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="label-mono">Nos priorités</p>
            <h2 className="t-h2 mt-5">Les métiers où l’IA est déjà là, <span className="text-steel-500">en premier.</span></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">Le catalogue suit l’usage réel de l’IA au travail, pas seulement ce qu’elle pourrait faire en théorie. Les métiers administratifs et la relation client passent en premier.</p>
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
            <h2 className="t-h2 mt-5">Commencer gratuitement, <span className="text-steel-500">puis approfondir.</span></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">Pour une équipe ou les habitants d’un territoire, le format et le contenu se définissent avec vous.</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              <Link href="/business/" className="link">Former une équipe</Link>
              <Link href="/territoires/" className="link">Former les habitants d’un territoire</Link>
            </div>
          </div>
          <ProduitList ligne={l} />
        </div>
      </section>

      <section id="nouvelles" className="scroll-mt-24 border-y border-line bg-ground-alt">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl">Recevoir les nouvelles de l&apos;Académie</h2>
            <p className="mt-3 max-w-lg text-ink-2">Un e-mail quand les inscriptions à une formation ouvrent. Les formations de l’Académie ne sont pas, à ce jour, certifiantes ni éligibles au CPF.</p>
          </div>
          <NewsletterForm source="academie" topic="les nouvelles de l’Académie" />
        </div>
      </section>

      <CtaBand title="Par quelle formation commencer ?" text="Le diagnostic montre quelles tâches de votre métier l'IA peut accélérer, et par où commencer."
        href="/carriere/diagnostic/#diagnostic" label="Tester mon métier" secondaryHref="/business/" secondaryLabel="Former une équipe" tone="blue" />
    </div>
  );
}

