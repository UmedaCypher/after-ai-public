import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { CtaBand, PageHero, SectionHead, StatusTag, TagList } from '@/components/ui';
import { NewsletterForm } from '@/components/NewsletterForm';
import { MiniLesson } from '@/components/live/MiniLesson';

export const metadata: Metadata = {
  title: 'Académie — Compétences de demain et intelligence artificielle',
  description: `L’Académie ${site.name} aide les actifs, les personnes en reconversion et les organisations à comprendre les transformations du travail liées à l’IA et à développer des compétences durables.`,
  alternates: { canonical: '/academie/' },
};

const thematiques = [
  'Comprendre l’intelligence artificielle', 'Identifier les transformations de son métier', 'Utiliser l’IA dans son activité professionnelle',
  'Développer son esprit critique', 'Renforcer ses compétences humaines et professionnelles', 'Préparer son évolution de carrière', 'Anticiper une éventuelle reconversion',
];

const parcours = [
  { title: 'L’IA, par où commencer ?', level: 'Débutant', duration: '1 h', open: true, href: '/academie/l-ia-par-ou-commencer/', text: 'Ce qu’est l’IA générative, ce qu’elle sait faire, ses limites, et des premiers usages en toute sécurité.' },
  { title: 'Anticiper une reconversion', level: 'Tous niveaux', duration: 'Ressource', open: true, href: '/academie/reconversion/', text: 'Les étapes d’une reconversion, les dispositifs de financement à connaître et les premières questions à se poser.' },
  { title: 'Comprendre ce qui change dans son métier', level: 'Tous niveaux', duration: '—', open: false, text: 'Lire son poste tâche par tâche, repérer ce qui évolue et ce qui garde sa valeur.' },
  { title: 'Garder un esprit critique face à l’IA', level: 'Tous niveaux', duration: '—', open: false, text: 'Vérifier, sourcer, repérer les erreurs et les biais, protéger les données.' },
  { title: 'Les compétences humaines qui comptent', level: 'Tous niveaux', duration: '—', open: false, text: 'Relation, coopération, jugement, transmission : les reconnaître et les développer.' },
  { title: 'L’IA dans son activité professionnelle', level: 'Intermédiaire', duration: '—', open: false, text: 'Des usages concrets par famille de métiers, avec leurs limites.' },
];

const aTerme = [
  { t: 'Ressources gratuites', s: 'Disponibles' },
  { t: 'Formations en ligne autonomes', s: 'Un premier parcours' },
  { t: 'Parcours pédagogiques par métier', s: 'En préparation' },
  { t: 'Programmes de sensibilisation', s: 'En préparation' },
  { t: 'Licences collectives pour les organisations', s: 'À l’étude' },
  { t: 'Formations pour les entreprises et les territoires', s: 'À l’étude' },
];

export default function Academie() {
  return (
    <>
      <PageHero label={`${site.name} — Académie`} status="Premier parcours disponible"
        title={<>Développer les compétences <span className="text-steel-500">pour préparer l&apos;avenir.</span></>}
        lead={<p>L&apos;Académie accompagne les actifs, les personnes en reconversion et les organisations dans leur adaptation aux transformations professionnelles liées à l&apos;intelligence artificielle. L&apos;objectif n&apos;est pas seulement d&apos;apprendre à utiliser des outils, mais de comprendre les transformations du travail et de développer des compétences durables.</p>}
        aside={<MiniLesson />}>
        <a href="#parcours" className="btn-primary">Explorer les parcours <span aria-hidden="true">→</span></a>
        <Link href="/academie/l-ia-par-ou-commencer/" className="btn-secondary">Commencer le parcours gratuit</Link>
      </PageHero>

      <section className="wrap section-y">
        <SectionHead num="01" label="Thématiques" title={site.signatures.academie} />
        <div className="mt-12"><TagList items={thematiques} /></div>
      </section>

      <section id="parcours" className="scroll-mt-24 border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="02" label="Parcours" title="Ce qui est disponible, et ce qui se prépare." />
          <ul className="mt-14 grid border-t border-ink md:grid-cols-2 md:gap-x-10">
            {parcours.map((p) => {
              const inner = (
                <>
                  <span className="flex flex-wrap items-center gap-3">
                    <StatusTag>{p.open ? 'Disponible · gratuit' : 'En préparation'}</StatusTag>
                    <span className="label-mono">{p.level}{p.open && p.duration !== '—' ? ` · ${p.duration}` : ''}</span>
                  </span>
                  <span className={`mt-4 block text-xl font-semibold tracking-tight ${p.open ? 'group-hover:text-blue' : 'text-ink-2'}`}>{p.title}</span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-ink-2">{p.text}</span>
                </>
              );
              return (
                <li key={p.title} className="border-b border-line py-7">
                  {p.open && p.href ? <Link href={p.href} className="group block">{inner}</Link> : <div>{inner}</div>}
                </li>
              );
            })}
          </ul>
          <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Être informé du lancement</h3>
              <p className="mt-2 max-w-lg text-ink-2">Recevez un e-mail à l&apos;ouverture des prochains parcours. Les parcours de l&apos;Académie ne sont pas, à ce jour, des formations certifiantes ni éligibles au CPF.</p>
            </div>
            <NewsletterForm source="academie" />
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead num="03" label="À terme" title="Une offre qui se construira avec ses utilisateurs." />
            <p className="mt-6 text-[17px] leading-relaxed text-ink-2">Nous développons l&apos;Académie progressivement, en fonction des besoins exprimés par les actifs et les organisations.</p>
          </div>
          <ul className="border-t border-ink lg:mt-14">
            {aTerme.map((f) => (
              <li key={f.t} className="flex items-center justify-between gap-6 border-b border-line py-4">
                <span className="text-[17px]">{f.t}</span>
                <span className={`shrink-0 font-mono text-[12.5px] ${f.s === 'Disponibles' || f.s === 'Un premier parcours' ? 'text-blue-deep' : 'text-muted'}`}>{f.s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand label="Organisations" title="Former et sensibiliser vos équipes ?" text="Programmes de sensibilisation, parcours par métier, licences collectives : parlons de vos besoins pour construire les prochains parcours."
        href="/contact/?sujet=formation" cta="Échanger sur vos besoins" secondaryHref="/evaluer-mon-metier/" secondaryLabel="Évaluer mon métier" />
    </>
  );
}
