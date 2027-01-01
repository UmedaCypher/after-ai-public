import Link from 'next/link';
import type { ReactNode } from 'react';
import { getArticles } from '@/lib/content';
import { ArticleCard, CtaBand, SectionHead } from '@/components/ui';
import { Glow } from '@/components/Glow';
import { GridBg } from '@/components/GridBg';
import { Passage, Embleme0, Embleme1, Embleme2, Embleme3, Routes0, Routes1, Echantillon0, Echantillon1, Echantillon2 } from './Figures';
import { LiveDay } from '@/components/live/LiveDay';
import { Scrub } from '@/components/live/Scrub';
import { Stamp } from '@/components/live/Stamp';
import { Programme } from '@/components/live/Programme';
import { LignesGrid } from '@/components/offres';
import { programmeTerritoire } from '@/lib/offres';

const metiers = ['Comptable', 'Chef de projet', 'Assistante de direction', 'Monteur vidéo', 'Chargé de marketing', 'Photographe', 'Conseiller client', 'Social media manager', 'Juriste', 'Designer', 'Commerciale', 'Gestionnaire de paie', 'Développeur'];

const chemins = [
  { label: 'Chemin 1', illus: 'adapter' as const, title: "S'adapter", text: "Les tâches qui changent dans votre métier, les outils à maîtriser, et les modules en ligne pour y arriver.", href: '/academie/', cta: "Voir l'Académie" },
  { label: 'Chemin 2', illus: 'reconvertir' as const, title: 'Se reconvertir', text: 'Les métiers moins exposés, les passerelles depuis le vôtre, et les financements possibles.', href: '/carriere/reconversion/', cta: 'Explorer les passerelles' },
];

const chiffres = [
  { n: '60 %', t: "des emplois des économies avancées sont exposés à l'IA.", s: 'FMI, 2024' },
  { n: '92 M', t: "d'emplois supprimés dans le monde d'ici 2030.", s: 'Forum économique mondial, 2025' },
  { n: '170 M', t: "d'emplois créés sur la même période.", s: 'Forum économique mondial, 2025' },
];

const triade = [
  { k: 'Connaissance', illus: 'connaissance' as const, t: 'Comprendre ce qui change', x: 'Études, fiches métier et actualités : ce que l’IA transforme réellement, sources à l’appui.' },
  { k: 'Préparation', illus: 'preparation' as const, t: 'Se former à temps', x: 'Des formations en ligne pour s’en servir au travail ou préparer une évolution.' },
  { k: 'Action', illus: 'action' as const, t: 'Transformer, concrètement', x: 'Diagnostics, formation des équipes et programmes pour les entreprises et les territoires.' },
];

/**
 * Héros de l'accueil. `background` remplace le fond (grille et halo) ; `dark` passe les textes en clair ;
 * `sansCarte` laisse la colonne de droite vide (repérée par data-scene) pour une illustration de fond.
 */
export function HomeHero({ background, dark = false, sansCarte = false }: { background?: ReactNode; dark?: boolean; sansCarte?: boolean }) {
  // Héros commun aux deux publics.
  return (
    <section className={`relative overflow-x-clip border-b ${dark ? 'hero-sombre border-transparent' : 'border-line'}`}>
      {background ?? <Glow />}
      <div className="wrap relative grid items-center gap-16 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div className="enter">
          <p className="label-mono">Plateforme de transition vers l&apos;IA · France</p>
          <h1 className="t-h1-long mt-7">
            60&nbsp;% des emplois sont exposés à l&apos;IA. <span className="text-steel-500">Où en est le vôtre&nbsp;?</span>
          </h1>
          <p className="mt-4 font-mono text-[12.5px] text-muted">Source : FMI, 2024, économies avancées.</p>
          <p className="t-lead measure mt-8 text-ink-2">
            Salariés, testez votre métier en 3 minutes. Dirigeants, découvrez ce que l&apos;IA peut automatiser dans votre entreprise.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/carriere/diagnostic/#diagnostic" className="btn-primary">Tester mon métier <span aria-hidden="true">→</span></Link>
            <Link href="/business/" className="btn-secondary">Auditer mon entreprise</Link>
          </div>
        </div>
        {sansCarte ? <div data-scene aria-hidden="true" className="h-[360px] sm:h-[420px] lg:h-[560px]" /> : <div className="enter relative [animation-delay:200ms]">
          <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-blue/10 blur-3xl" />
          <div className="relative lg:rotate-[1.5deg]"><LiveDay /></div>
          <Stamp href="/carriere/diagnostic/#diagnostic" text="GRATUIT · 3 MIN" className="-left-14 top-[42%] hidden sm:flex" />
        </div>}
      </div>
    </section>
  );
}

/** Le reste de l'accueil, sous le héros. */
export function HomeSections({ avantMetiers }: { avantMetiers?: ReactNode } = {}) {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      {/* Manifeste qui s'encre au défilement */}
      <section id="conviction" data-art="clair" className="conviction relative">
        <Passage />
        <div className="wrap relative py-28 lg:py-40">
        <p className="label-mono mb-10">Notre conviction</p>
        <div className="max-w-5xl">
          <Scrub text="L'IA va transformer chaque métier. La vraie question est de savoir *comment* vous allez vous y préparer." />
        </div>
        </div>
      </section>

      {/* Connaissance, préparation, action */}
      <section className="missions border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead label="Ce que fait l’Institut 1801" title={<>Comprendre, se préparer, agir. <span className="text-steel-500">Quatre portes, selon qui vous êtes.</span></>} />
          <ol className="mt-16 grid border-t border-line md:grid-cols-3">
            {triade.map((t, i) => (
              <li key={t.k} className="group border-b border-line py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <span className="font-mono text-[12.5px] text-blue">0{i + 1} · {t.k}</span>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{t.t}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-2">{t.x}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16"><LignesGrid colored emblems={[Embleme0, Embleme1, Embleme2, Embleme3]} /></div>
        </div>
      </section>

      {/* Les chiffres, sur fond bleu */}
      <section className="donnees section-blue relative overflow-hidden">
        <GridBg tone="blue" fade="corner" anchor="right" cells={[[0, 0], [2, 1], [1, 3], [4, 0]]} />
        <div className="wrap section-y relative">
          <SectionHead label="Les chiffres" title={<>Des emplois disparaissent, d&apos;autres apparaissent. <span className="text-steel-500">Tout l&apos;enjeu est de savoir de quel côté est le vôtre.</span></>} />
          <dl className="mt-16 grid border-t border-on-blue-line md:grid-cols-3">
            {chiffres.map((c, i) => (
              <div key={c.n} className="border-b border-on-blue-line py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <dt className="home-chiffre text-[clamp(2.75rem,2rem+3vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]">{c.n}</dt>
                <dd className="mt-5 text-lg leading-snug text-on-blue">{c.t}</dd>
                <dd className="mt-4 font-mono text-[12.5px] text-on-blue">Source : {c.s}</dd>
                {i === 0 ? <Echantillon0 /> : i === 1 ? <Echantillon1 /> : <Echantillon2 />}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Deux chemins */}
      <section className="parcours wrap section-y">
        <SectionHead label="Pour les salariés" title={<>Votre métier va changer. <span className="text-steel-500">Deux chemins s&apos;offrent à vous.</span></>} />
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {chemins.map((c) => (
            <Link key={c.title} href={c.href} className="card-link group flex flex-col">
              <div className="flex items-start justify-between gap-6">
                <span className="label-mono">{c.label}</span>
                {c.illus === 'adapter' ? <Routes0 /> : <Routes1 />}
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-4 flex-1 text-base leading-relaxed text-ink-2">{c.text}</p>
              <span className="mt-10 inline-flex items-center gap-2 text-[15px] font-medium">
                {c.cta}<span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {avantMetiers}

      {/* Bande inclinée de métiers */}
      <section className="metiers relative overflow-hidden bg-ground-dark py-20 text-white lg:py-24">
        <div className="-mx-[5%] -rotate-2 border-y border-white/10 py-5">
          <div className="marquee">
            {[...metiers, ...metiers].map((m, i) => (
              <span key={i} className="flex items-center gap-8 pr-8 text-[clamp(1.75rem,1.2rem+2vw,3.25rem)] font-semibold tracking-tight">
                {m}<span className="home-dot h-2.5 w-2.5 rounded-full bg-blue" />
              </span>
            ))}
          </div>
          <div className="marquee rev mt-3">
            {[...metiers, ...metiers].reverse().map((m, i) => (
              <span key={i} className="flex items-center gap-3 pr-10 font-mono text-[15px] text-steel-500">
                {m.toLowerCase()} <span className="rounded-full border border-white/15 px-2 py-0.5 text-xs text-steel-300">{['exposition forte', 'exposition moyenne', 'exposition modérée'][i % 3]}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="wrap mt-14 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-xl text-lg text-steel-300">Chaque métier change à sa façon. Voyez quelles tâches bougent dans le vôtre, et lesquelles restent.</p>
          <Link href="/carriere/diagnostic/#fiches" className="btn-inverse">Voir les fiches métier</Link>
        </div>
      </section>

      {/* Programme territorial */}
      <section className="programme wrap section-y">
        <div className="relative grid gap-12 overflow-hidden rounded-3xl border border-line p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <GridBg fade="left" cells={[[0, 0], [2, 1]]} />
          <div aria-hidden="true" className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue/15 blur-[100px]" />
          <div className="relative">
            <p className="label-mono">Pour les collectivités</p>
            <h2 className="t-h2 mt-5">{programmeTerritoire.name}. <span className="text-steel-500">Un programme de {programmeTerritoire.duration} pour préparer un territoire.</span></h2>
            <p className="mt-6 max-w-md text-lg text-ink-2">Quels métiers sont concernés chez vous, quels habitants former en priorité, comment aider les entreprises locales.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/territoires/" className="btn-primary">Découvrir le programme</Link>
              <Link href="/contact/?sujet=territoire" className="btn-secondary">Prendre rendez-vous</Link>
            </div>
          </div>
          <Programme etapes={programmeTerritoire.etapes} />
        </div>
      </section>

      {/* Articles */}
      <section className="revue wrap section-y pt-0 pb-0 sm:pb-0 lg:pt-0">
        <SectionHead label="Comprendre" title="Dernières actualités" aside={<Link href="/actualites/" className="link text-[15px]">Toutes les actualités</Link>} />
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} cover />)}
        </div>
      </section>

      <CtaBand
        homeStyle
        title={<>Où en est votre métier&nbsp;? <span className="text-steel-500">Réponse en 3 minutes.</span></>}
        text="Un diagnostic gratuit : ce qui va changer, ce qui restera, et vers quoi vous tourner si besoin."
        href="/carriere/diagnostic/#diagnostic"
        label="Tester mon métier"
        secondaryHref="/business/"
        secondaryLabel="Auditer mon entreprise"
      />
    </>
  );
}
