import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { CtaBand, PageHero, SectionHead } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Méthodologie — Comment nous analysons les transformations des métiers',
  description: `Les principes méthodologiques d’${site.name} : analyse par tâche, distinction entre exposition, adoption, automatisation et transformation, sources documentées, limites et incertitudes.`,
  alternates: { canonical: '/methodologie/' },
};

const principes = [
  { t: 'Raisonner à l’échelle des tâches', x: 'Un intitulé de métier recouvre des réalités très différentes. Nous analysons les tâches et les activités concrètes, plutôt que les seuls noms de métiers.' },
  { t: 'Distinguer quatre notions souvent confondues', x: 'L’exposition technologique (ce que l’IA pourrait faire), l’adoption effective (ce que les organisations utilisent vraiment), l’automatisation (une tâche réalisée sans intervention humaine) et la transformation professionnelle (un métier dont le contenu évolue).' },
  { t: 'S’appuyer sur des sources documentées', x: 'Publications d’organismes de référence (OIT, OCDE, FMI, INSEE, DARES, France Stratégie…), toujours citées avec leur date et une formulation fidèle.' },
  { t: 'Tenir compte du contexte', x: 'Secteur, taille de l’organisation, réglementation, organisation du travail : un même outil n’a pas les mêmes effets partout.' },
  { t: 'Expliciter les limites et les incertitudes', x: 'Chaque publication indique ce qu’elle ne permet pas de conclure. Une projection n’est pas une certitude.' },
  { t: 'Actualiser progressivement', x: 'Les outils et les connaissances évoluent vite. Nos contenus sont datés et mis à jour lorsque l’état des connaissances change.' },
  { t: 'Écouter les professionnels', x: 'Le retour d’expérience des personnes qui exercent les métiers étudiés est indispensable pour corriger et enrichir les analyses.' },
];

const niveaux = [
  { t: 'Données vérifiées', x: 'Chiffres et résultats issus d’une publication identifiée, avec sa source, sa date et un lien.', ex: '« Un travailleur sur quatre dans le monde occupe un métier présentant un certain degré d’exposition à l’IA générative » (OIT, mai 2025).' },
  { t: 'Tendances observées', x: 'Évolutions constatées dans plusieurs sources ou retours de terrain, sans mesure précise propre à After AI.', ex: 'Les métiers administratifs figurent parmi les plus exposés à l’IA générative selon plusieurs études.' },
  { t: 'Hypothèses prospectives', x: 'Scénarios et estimations raisonnées, présentés comme tels, avec leurs hypothèses.', ex: 'Les niveaux d’exposition des fiches métier et les ordres de grandeur du diagnostic individuel.' },
  { t: 'Recommandations', x: 'Pistes d’action proposées par After AI à partir de ce qui précède. Elles relèvent du conseil, pas de la mesure.', ex: 'Commencer par identifier les tâches répétitives de son poste avant de choisir un outil.' },
];

export default function Methodologie() {
  return (
    <>
      <PageHero label="Méthodologie"
        title={<>Comprendre les mutations <span className="text-steel-500">pour mieux les anticiper.</span></>}
        lead={<p>Les principes qui guident nos analyses, nos fiches métier, le diagnostic individuel et nos accompagnements. Notre objectif : être utile sans prétendre à plus de certitude que ce que les connaissances permettent.</p>} />

      <section className="wrap section-y">
        <SectionHead num="01" label="Principes" title="Sept principes méthodologiques." />
        <ol className="mt-14 border-t border-ink">
          {principes.map((p, i) => (
            <li key={p.t} className="grid gap-3 border-b border-line py-7 md:grid-cols-[60px_320px_1fr] md:gap-8">
              <span className="font-mono text-[12.5px] leading-8 text-blue">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-xl font-semibold leading-snug tracking-tight">{p.t}</h3>
              <p className="text-[17px] leading-relaxed text-ink-2">{p.x}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="niveaux" className="scroll-mt-24 border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="02" label="Niveaux de preuve" title="Ce qui relève de la donnée, de la tendance, de l’hypothèse ou du conseil."
            lead="Nos contenus distinguent explicitement ces quatre niveaux, pour que chacun sache quel crédit accorder à une information." />
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {niveaux.map((n, i) => (
              <div key={n.t} className="rule-top">
                <p className="font-mono text-[12.5px] text-blue">Niveau {i + 1}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{n.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{n.x}</p>
                <p className="mt-4 border-l-2 border-line-strong pl-3 text-[14px] italic leading-relaxed text-muted">{n.ex}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ia" className="wrap section-y scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHead num="03" label="Transparence" title="Ce que nos contenus ne sont pas." />
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-2 lg:pt-14">
            <p>{site.name} n&apos;a pas encore conduit d&apos;étude scientifique originale. Nos publications actuelles sont des analyses éditoriales et des synthèses de travaux publiés par d&apos;autres organismes.</p>
            <p>Certains contenus sont préparés avec l&apos;aide d&apos;outils d&apos;intelligence artificielle, puis relus. Une analyse produite ou assistée par une IA n&apos;est jamais présentée comme une étude scientifique validée.</p>
            <p>Les futurs travaux de recherche d&apos;{site.name} seront publiés avec leur protocole, leurs données lorsque c&apos;est possible, et leurs limites.</p>
          </div>
        </div>
      </section>

      <section id="diagnostic" className="scroll-mt-24 border-t border-line">
        <div className="wrap section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHead num="04" label="Le diagnostic individuel" title="Un outil d’orientation, pas une prédiction." />
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-2 lg:pt-14">
            <p>Le diagnostic « Évaluer mon métier » part de la façon dont une personne décrit sa semaine de travail. Pour chaque type de tâche, il applique un niveau d&apos;exposition à l&apos;IA générative (élevé, moyen ou faible), ajusté par quelques réponses : caractère répétitif des tâches, part du travail sur écran, usage de modèles, enjeu d&apos;une erreur.</p>
            <p>Ces niveaux sont des hypothèses de travail d&apos;{site.name}, inspirées des approches par tâche des études publiques. Ils ne sont pas encore calibrés sur des données mesurées. Le résultat est un ordre de grandeur indicatif ; il ne dit pas ce qu&apos;un employeur fera de ce temps, ni si un emploi est menacé.</p>
            <p><Link href="/evaluer-mon-metier/" className="link">Essayer le diagnostic</Link></p>
          </div>
        </div>
      </section>

      <CtaBand label="Contribuer" title="Vous exercez un métier que nous analysons ?" text="Vos retours permettent de corriger et d’enrichir nos analyses. Signalez une erreur, une source ou une réalité de terrain."
        href="/contact/?sujet=observatoire" cta="Contribuer à l’Observatoire" />
    </>
  );
}
