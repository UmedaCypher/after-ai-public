import Link from 'next/link';
import { getArticles } from '@/lib/content';
import { ArticleCard, CtaBand, SectionHead } from '@/components/ui';
import { Glow } from '@/components/Glow';
import { Rotator } from '@/components/live/Rotator';
import { LiveDay } from '@/components/live/LiveDay';
import { Scrub } from '@/components/live/Scrub';
import { Stamp } from '@/components/live/Stamp';

const metiers = ['Comptable', 'Assistante de direction', 'Chargé de marketing', 'Traductrice', 'Conseiller client', 'Rédacteur web', 'Juriste', 'Commerciale', 'Gestionnaire RH', 'Développeur'];

const steps = [
  { n: '01', title: 'Comprendre', text: "L'actualité de l'IA expliquée sans jargon, ses effets par secteur et vos droits.", href: '/actualites/' },
  { n: '02', title: 'Se situer', text: 'Un diagnostic de votre métier : ce qui change, ce qui reste, ce qu’il faut apprendre.', href: '/carriere/diagnostic/' },
  { n: '03', title: 'Se former', text: "Les parcours courts de l'Académie After ai, dont un gratuit pour commencer.", href: '/academie/' },
  { n: '04', title: 'Agir', text: 'Changer de poste, se reconvertir ou transformer son entreprise, accompagné.', href: '/carriere/reconversion/' },
];

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" className="mt-1 shrink-0 text-blue" aria-hidden="true">
    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      {/* Héros : titre vivant et journée en direct */}
      <section className="relative overflow-x-clip border-b border-line">
        <Glow />
        <div className="wrap relative grid items-center gap-16 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div className="enter">
            <p className="label-mono">Plateforme d&apos;adaptation à l&apos;IA · France</p>
            <h1 className="t-h1 mt-7">
              L&apos;IA change<br />
              <Rotator words={['la compta.', 'les RH.', 'la vente.', 'le marketing.', 'votre métier.']} /><br />
              <span className="text-steel-500">Changez avec elle.</span>
            </h1>
            <p className="t-lead measure mt-8 text-ink-2">
              After ai aide les salariés, les personnes en reconversion et les entreprises à comprendre ce qui change, à se former et à agir. En français, sans jargon.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/carriere/diagnostic/#diagnostic" className="btn-primary">Tester mon métier <span aria-hidden="true">→</span></Link>
              <Link href="/entreprises/" className="btn-secondary">Offre entreprises</Link>
            </div>
          </div>
          <div className="enter relative [animation-delay:200ms]">
            <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-blue/10 blur-3xl" />
            <div className="relative lg:rotate-[1.5deg]"><LiveDay /></div>
            <Stamp href="/carriere/diagnostic/#diagnostic" text="GRATUIT · 3 MIN" className="-left-14 top-[42%] hidden sm:flex" />
          </div>
        </div>
      </section>

      {/* Bande inclinée de métiers */}
      <section className="relative overflow-hidden bg-ground-dark py-20 text-white lg:py-24">
        <div className="-mx-[5%] -rotate-2 border-y border-white/10 py-5">
          <div className="marquee">
            {[...metiers, ...metiers].map((m, i) => (
              <span key={i} className="flex items-center gap-8 pr-8 text-[clamp(1.75rem,1.2rem+2vw,3.25rem)] font-semibold tracking-tight">
                {m}<span className="h-2.5 w-2.5 rounded-full bg-blue" />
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
          <p className="max-w-xl text-lg text-steel-300">Chaque métier change à sa façon. Le vôtre aussi : voyez quelles tâches bougent, et lesquelles restent les vôtres.</p>
          <Link href="/carriere/diagnostic/#fiches" className="btn-inverse">Voir les fiches métier</Link>
        </div>
      </section>

      {/* Manifeste qui s'encre au défilement */}
      <section className="wrap py-28 lg:py-40">
        <p className="label-mono mb-10">Notre conviction</p>
        <div className="max-w-5xl">
          <Scrub text="Ni fin du travail, ni statu quo. L'IA va transformer une partie de chaque métier. La vraie question n'est pas de savoir si, mais *comment* vous allez vous y préparer. Nous sommes là pour ça." />
        </div>
      </section>

      {/* Parcours */}
      <section className="wrap section-y">
        <SectionHead label="Un parcours simple" title={<>De l&apos;inquiétude à l&apos;action. <span className="text-steel-500">Quatre étapes.</span></>} />
        <ol className="mt-16 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className={`border-b border-line sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 ${s.n === '03' ? 'lg:relative lg:z-10 lg:-my-6 lg:rotate-[-2.5deg] lg:rounded-2xl lg:border lg:border-blue lg:bg-white lg:shadow-[0_30px_60px_-30px_rgb(47_107_255_/_0.5)]' : ''}`}>
              <Link href={s.href} className={`group flex h-full flex-col py-8 sm:px-8 sm:py-10 ${s.n === '01' ? 'lg:pl-0' : ''}`}>
                <span className="font-mono text-[13px] text-blue">{s.n}</span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:mt-10">{s.title}</h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-ink-2">{s.text}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium">
                  Découvrir <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Deux publics */}
      <section className="bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead label="Pour qui" title={<>Une plateforme, <span className="text-steel-500">deux portes d&apos;entrée.</span></>} />
          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            <div className="flex flex-col rounded-3xl border border-line bg-white p-8 sm:p-12">
              <p className="label-mono">Particuliers</p>
              <h3 className="mt-6 text-3xl font-semibold tracking-tight">Salarié, en reconversion ou simplement curieux</h3>
              <ul className="mt-8 space-y-4 text-base text-ink-2">
                {['Savoir ce que l’IA change dans votre métier', 'Apprendre les outils utiles, à votre rythme', 'Suivre des parcours courts, avec attestation', 'Être accompagné pour changer de voie'].map((t) => (
                  <li key={t} className="flex gap-3"><Check />{t}</li>
                ))}
              </ul>
              <div className="mt-auto pt-12"><Link href="/carriere/diagnostic/" className="btn-secondary">Commencer gratuitement</Link></div>
            </div>
            <div className="relative flex flex-col overflow-hidden rounded-3xl bg-ground-dark p-8 text-white sm:p-12">
              <div aria-hidden="true" className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue/30 blur-[100px]" />
              <p className="relative font-mono text-[12.5px] text-steel-500">Entreprises</p>
              <h3 className="relative mt-6 text-3xl font-semibold tracking-tight text-white">Dirigeants de TPE et PME, managers, RH</h3>
              <ul className="relative mt-8 space-y-4 text-base text-steel-300">
                {['Un diagnostic IA express en une semaine', 'Des ateliers pour toute l’équipe', 'Des licences Académie avec suivi de progression', 'Un accompagnement des postes qui évoluent'].map((t) => (
                  <li key={t} className="flex gap-3"><Check />{t}</li>
                ))}
              </ul>
              <div className="relative mt-auto pt-12"><Link href="/entreprises/" className="btn-inverse">Voir l&apos;offre entreprises</Link></div>
            </div>
          </div>
        </div>
      </section>

      {/* Rubriques en bento */}
      <section className="wrap section-y">
        <SectionHead label="Tout au même endroit" title={<>S&apos;informer, se former, se reconvertir. <span className="text-steel-500">Sans chercher partout.</span></>} />
        <div className="mt-16 grid gap-5 md:grid-cols-6">
          <Link href="/academie/l-ia-par-ou-commencer/" className="card-link group flex flex-col md:col-span-4">
            <div className="flex items-center justify-between"><span className="chip">Freemium</span><span className="text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></div>
            <div className="mt-8 grid flex-1 items-end gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">Académie After ai</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-2">Des parcours courts et concrets : bases de l’IA, outils du quotidien, usages par métier.</p>
              </div>
              <div className="rounded-xl border border-line bg-steel-50 p-5" aria-hidden="true">
                <p className="text-[15px] font-medium">L&apos;IA, par où commencer ?</p>
                <p className="label mt-1">Module 3 sur 5</p>
                <div className="mt-4 h-1.5 rounded-full bg-steel-200"><div className="h-1.5 w-3/5 rounded-full bg-blue" /></div>
                <div className="mt-4 space-y-2 text-[14px] text-ink-2">
                  <p className="flex items-center gap-2"><span className="h-4 w-4 rounded-full bg-ink" />Ce que l’IA sait faire</p>
                  <p className="flex items-center gap-2"><span className="h-4 w-4 rounded-full bg-ink" />Écrire une bonne demande</p>
                  <p className="flex items-center gap-2"><span className="h-4 w-4 rounded-full border-2 border-blue" />Vérifier une réponse</p>
                </div>
              </div>
            </div>
          </Link>
          <Link href="/entreprises/#licences" className="card-link group flex flex-col md:col-span-2">
            <div className="flex items-center justify-between"><span className="chip">Entreprises</span><span className="text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></div>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">Former votre équipe</h3>
            <p className="mt-3 text-base leading-relaxed text-ink-2">Des licences Académie pour vos équipes, avec suivi de progression et ateliers sur mesure.</p>
          </Link>
          <Link href="/carriere/reconversion/" className="card-link group flex flex-col md:col-span-2">
            <div className="flex items-center justify-between"><span className="chip">Accompagnement</span><span className="text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></div>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">Se reconvertir</h3>
            <p className="mt-3 text-base leading-relaxed text-ink-2">Métiers qui recrutent, passerelles depuis le vôtre, financements et coaching.</p>
          </Link>
          <Link href="/carriere/diagnostic/#fiches" className="card-link group flex flex-col md:col-span-4">
            <div className="flex items-center justify-between"><span className="chip">Fiches métier</span><span className="text-xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></div>
            <div className="mt-8 grid flex-1 items-end gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">Mon métier et l&apos;IA</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-2">Tâches exposées, tâches préservées, compétences à acquérir et passerelles, métier par métier.</p>
              </div>
              <ul className="divide-y divide-line rounded-xl border border-line text-[15px]" aria-hidden="true">
                {[['Comptable', 3], ['Chargé de marketing', 2], ['Traducteur', 3]].map(([t, b]) => (
                  <li key={t} className="flex items-center justify-between px-4 py-3">
                    <span>{t}</span>
                    <span className="flex items-end gap-[2px]">
                      {[1, 2, 3].map((i) => <span key={i} className={`w-[3px] rounded-full ${i <= (b as number) ? 'bg-ink' : 'bg-steel-200'}`} style={{ height: 4 + i * 3 }} />)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        </div>
      </section>

      {/* Mission */}
      <section className="relative overflow-hidden border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <p className="label-mono">Notre mission</p>
          <blockquote className="mt-8 max-w-5xl text-[clamp(1.875rem,1.2rem+2.6vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
            Il n&apos;y aura pas de retour en arrière. <span className="text-steel-500">Notre mission : que chacun puisse s&apos;adapter au plus tôt, pas seulement ceux qui en ont les moyens.</span>
          </blockquote>
          <Link href="/a-propos/" className="link mt-10 inline-block text-[15px]">Lire notre engagement</Link>
        </div>
      </section>

      {/* Articles */}
      <section className="wrap section-y">
        <SectionHead label="Comprendre" title="Dernières actualités" aside={<Link href="/actualites/" className="link text-[15px]">Toutes les actualités</Link>} />
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      <CtaBand
        title={<>Faites le point sur votre métier. <span className="text-steel-500">En 3 minutes.</span></>}
        text="Un diagnostic gratuit pour savoir quelles tâches changent, lesquelles restent, et quoi apprendre en premier."
        href="/carriere/diagnostic/#diagnostic"
        label="Lancer le diagnostic"
        secondaryHref="/academie/"
        secondaryLabel="Voir l'Académie"
      />
    </>
  );
}
