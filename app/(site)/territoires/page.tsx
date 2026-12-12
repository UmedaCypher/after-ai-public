import type { Metadata } from 'next';
import Link from 'next/link';
import { getLigne, programmeTerritoire as prog } from '@/lib/offres';
import { CtaBand, PageHero, SectionHead } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { TerritoireBoard } from '@/components/live/TerritoireBoard';

const l = getLigne('territoires');

export const metadata: Metadata = {
  title: 'Territoires : préparer un territoire à l’IA',
  description: 'Institut 1801 Territoires : programmes sur mesure pour les communes, intercommunalités, départements, régions et opérateurs de l’emploi. Diagnostic territorial, sensibilisation des habitants, formation, accompagnement des entreprises locales.',
};

const questions = [
  'Comment accompagner les habitants dont le métier évolue ?',
  'Comment aider les demandeurs d’emploi à acquérir de nouvelles compétences ?',
  'Comment sensibiliser les commerçants et les petites entreprises ?',
  'Comment anticiper les transformations du bassin d’emploi ?',
  'Comment préparer les agents de la collectivité eux-mêmes ?',
];

export default function Territoires() {
  return (
    <>
      <PageHero pillar="territoires" label={l.brand} title={<>Préparer votre territoire <span className="text-steel-500">aux mutations du travail.</span></>}
        lead="Pour les communes, intercommunalités, départements, régions et opérateurs de l’emploi : des programmes pour accompagner les habitants, les entreprises locales et les agents face à l’IA."
        aside={<TerritoireBoard />}>
        <Link href={l.cta.href} className="btn-primary">Échanger sur votre territoire</Link>
        <a href="#programme" className="btn-secondary">Voir un exemple de programme</a>
      </PageHero>

      <section className="wrap section-y">
        <SectionHead label="Vos questions" title={<>Une collectivité n&apos;a pas besoin d&apos;une étude sur l&apos;IA. <span className="text-steel-500">Elle a besoin de réponses concrètes.</span></>} />
        <ul className="mt-14 border-t border-line">
          {questions.map((q, i) => (
            <li key={q} className="flex items-baseline gap-6 border-b border-line py-6">
              <span className="font-mono text-[13px] text-blue">0{i + 1}</span>
              <span className="text-[clamp(1.2rem,1rem+0.9vw,1.6rem)] font-semibold tracking-tight">{q}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="programme" className="scroll-mt-24 bg-ground-dark text-white">
        <div className="wrap section-y">
          <p className="font-mono text-[12.5px] text-steel-500">Exemple de programme · {prog.duration}</p>
          <h2 className="t-h2 mt-5 max-w-3xl text-white">{prog.name}</h2>
          <p className="t-lead mt-6 max-w-2xl text-steel-300">Un programme clé en main pour préparer le territoire aux mutations du travail, et pas seulement une formation. {prog.note}</p>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-5">
            {prog.etapes.map((e, i) => (
              <li key={e.t} className="flex flex-col bg-ground-dark p-6">
                <span className="font-mono text-[13px] text-blue">0{i + 1}</span>
                <h3 className="mt-8 text-lg font-semibold text-white">{e.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-steel-300">{e.x}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href={l.cta.href} className="btn-inverse">Construire un programme avec nous</Link>
          </div>
        </div>
      </section>

      <section id="offres" className="wrap section-y scroll-mt-24">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="label-mono">Les formats</p>
            <h2 className="t-h2 mt-5">Du premier atelier <span className="text-steel-500">au programme complet.</span></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">Chaque intervention est construite sur mesure avec la collectivité, à partir d’un premier rendez-vous exploratoire.</p>
          </div>
          <ProduitList ligne={l} />
        </div>
      </section>

      <section className="border-t border-line bg-ground-alt">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="label-mono">Territoire pilote</p>
            <h2 className="mt-4 text-3xl">Nous cherchons une première collectivité partenaire.</h2>
            <p className="mt-3 max-w-2xl text-ink-2">Aucun programme territorial n’est encore engagé. Le premier sera construit avec vous, et ses résultats partagés avec votre accord.</p>
          </div>
          <Link href="/contact/?sujet=territoire" className="btn-primary">Proposer votre territoire</Link>
        </div>
      </section>

      <CtaBand title={<>Votre territoire se pose ces questions&nbsp;? <span className="text-steel-500">Parlons-en.</span></>}
        text="Un rendez-vous exploratoire pour comprendre vos enjeux et imaginer ensemble le bon format."
        href={l.cta.href} label="Prendre rendez-vous" secondaryHref="/observatoire/" secondaryLabel="Découvrir l’Observatoire" />
    </>
  );
}
