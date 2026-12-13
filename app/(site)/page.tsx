import Link from 'next/link';
import { getArticles } from '@/lib/content';
import { ArticleCard, CtaBand, SectionHead } from '@/components/ui';
import { Glow } from '@/components/Glow';
import { GridBg } from '@/components/GridBg';
import { MiniIllus } from '@/components/MiniIllus';
import { LiveDay } from '@/components/live/LiveDay';
import { Scrub } from '@/components/live/Scrub';
import { Stamp } from '@/components/live/Stamp';
import { LignesGrid } from '@/components/offres';
import { PillarGlyph } from '@/components/PillarMark';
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

export default function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      {/* Héros commun aux deux publics */}
      <section className="sky-wash relative overflow-x-clip border-b border-line">
        <Glow />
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
          <div className="enter relative [animation-delay:200ms]">
            <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgb(47_107_255/0.22),rgb(143_180_255/0.12)_60%,transparent)] blur-2xl" />
            <div className="relative lg:rotate-[1.5deg]"><LiveDay /></div>
            <Stamp href="/carriere/diagnostic/#diagnostic" text="GRATUIT · 3 MIN" className="-left-14 top-[42%] hidden sm:flex" />
          </div>
        </div>
      </section>

      {/* Manifeste qui s'encre au défilement */}
      <section className="relative">
        <GridBg fade="right" anchor="right" cells={[[1, 1], [4, 3], [2, 5]]} />
        <div className="wrap relative py-28 lg:py-40">
        <p className="label-mono mb-10">Notre conviction</p>
        <div className="max-w-5xl">
          <Scrub text="L'IA va transformer chaque métier. La vraie question est de savoir *comment* vous allez vous y préparer." />
        </div>
        </div>
      </section>

      {/* Connaissance, préparation, action */}
      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead label="Ce que fait l’Institut 1801" title={<>Comprendre, se préparer, agir. <span className="text-steel-500">Quatre portes, selon qui vous êtes.</span></>} />
          <ol className="mt-16 grid border-t border-line md:grid-cols-3">
            {triade.map((t, i) => (
              <li key={t.k} className="group border-b border-line py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <MiniIllus name={t.illus} className="mb-6 w-32" />
                <span className="font-mono text-[12.5px] text-blue">0{i + 1} · {t.k}</span>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{t.t}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-2">{t.x}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16"><LignesGrid colored /></div>
        </div>
      </section>

      {/* Les chiffres, sur un dégradé profond (test couleurs v3) */}
      <section className="aurora relative overflow-hidden">
        <GridBg tone="white" fade="corner" anchor="right" cells={[[0, 0], [2, 1], [1, 3], [4, 0]]} />
        <div className="wrap section-y relative">
          <p className="label-mono !text-steel-200">Les chiffres</p>
          <h2 className="t-h2 mt-5 max-w-4xl !text-white">Des emplois disparaissent, d&apos;autres apparaissent. <span className="text-sky">Tout l&apos;enjeu est de savoir de quel côté est le vôtre.</span></h2>
          <dl className="mt-16 grid gap-4 md:grid-cols-3">
            {chiffres.map((c) => (
              <div key={c.n} className="glass p-8 sm:p-10">
                <dt className="text-gradient-sky text-[clamp(2.75rem,2rem+3vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]">{c.n}</dt>
                <dd className="mt-5 text-lg leading-snug text-white">{c.t}</dd>
                <dd className="mt-6 border-t border-white/15 pt-4 font-mono text-[12.5px] text-steel-200">Source : {c.s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Deux chemins */}
      <section className="wrap section-y">
        <SectionHead label="Pour les salariés" title={<>Votre métier va changer. <span className="text-steel-500">Deux chemins s&apos;offrent à vous.</span></>} />
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {chemins.map((c) => (
            <Link key={c.title} href={c.href} className="card-link pole-card pole-academie group flex flex-col overflow-hidden [--color-blue:var(--pole)]">
              <div className="flex items-start justify-between gap-6">
                <span className="pole-pill"><span className="pole-ico"><PillarGlyph slug="academie" size={11} /></span>{c.label}</span>
                <MiniIllus name={c.illus} className="w-28 sm:w-36" />
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-4 flex-1 text-base leading-relaxed text-ink-2">{c.text}</p>
              <span className="mt-10 inline-flex items-center gap-2 text-[15px] font-medium">
                {c.cta}<span className="pole-text transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bande inclinée de métiers */}
      <section className="aurora relative overflow-hidden py-20 text-white lg:py-24">
        <div className="-mx-[5%] -rotate-2 border-y border-white/10 py-5">
          <div className="marquee">
            {[...metiers, ...metiers].map((m, i) => (
              <span key={i} className="flex items-center gap-8 pr-8 text-[clamp(1.75rem,1.2rem+2vw,3.25rem)] font-semibold tracking-tight">
                {m}<span className="h-2.5 w-2.5 rounded-full bg-sky" />
              </span>
            ))}
          </div>
          <div className="marquee rev mt-3">
            {[...metiers, ...metiers].reverse().map((m, i) => (
              <span key={i} className="flex items-center gap-3 pr-10 font-mono text-[15px] text-steel-300">
                {m.toLowerCase()} <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-xs text-steel-200"><span className={`h-1.5 w-1.5 rounded-full ${['bg-data-forte', 'bg-data-moyenne', 'bg-data-moderee'][i % 3]}`} />{['exposition forte', 'exposition moyenne', 'exposition modérée'][i % 3]}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="wrap mt-14 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-xl text-lg text-steel-200">Chaque métier change à sa façon. Voyez quelles tâches bougent dans le vôtre, et lesquelles restent.</p>
          <Link href="/carriere/diagnostic/#fiches" className="btn-inverse">Voir les fiches métier</Link>
        </div>
      </section>

      {/* Programme territorial */}
      <section className="wrap section-y">
        <div className="pole-territoires relative grid gap-12 overflow-hidden rounded-3xl border border-line bg-[linear-gradient(135deg,#ffffff_45%,#eefaf4)] p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <GridBg fade="left" cells={[[0, 0], [2, 1]]} />
          <div aria-hidden="true" className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-pole-territoires/20 blur-[100px]" />
          <div className="relative">
            <span className="pole-pill"><span className="pole-ico"><PillarGlyph slug="territoires" size={11} /></span>04 · Pour les collectivités</span>
            <h2 className="t-h2 mt-5">{programmeTerritoire.name}. <span className="text-steel-500">Un programme de {programmeTerritoire.duration} pour préparer un territoire.</span></h2>
            <p className="mt-6 max-w-md text-lg text-ink-2">Quels métiers sont concernés chez vous, quels habitants former en priorité, comment aider les entreprises locales.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/territoires/" className="btn-primary">Découvrir le programme</Link>
              <Link href="/contact/?sujet=territoire" className="btn-secondary">Prendre rendez-vous</Link>
            </div>
          </div>
          <ol className="relative self-end border-t border-line">
            {programmeTerritoire.etapes.map((e, i) => (
              <li key={e.t} className="flex gap-6 border-b border-line py-5 text-lg">
                <span className="pole-text font-mono text-[13px] leading-7">0{i + 1}</span>{e.t}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Articles */}
      <section className="wrap section-y pt-0 lg:pt-0">
        <SectionHead label="Comprendre" title="Dernières actualités" aside={<Link href="/actualites/" className="link text-[15px]">Toutes les actualités</Link>} />
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      {/* Mission */}
      <section className="border-t border-line">
        <div className="wrap py-16 lg:py-20">
          <p className="max-w-4xl text-2xl font-semibold leading-snug tracking-tight">
            Notre mission : que chacun puisse s&apos;adapter à l&apos;IA, <span className="text-steel-500">pas seulement ceux qui en ont les moyens.</span>
          </p>
          <Link href="/a-propos/" className="link mt-6 inline-block text-[15px]">Lire notre engagement</Link>
        </div>
      </section>

      <CtaBand
        tone="aurora"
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
