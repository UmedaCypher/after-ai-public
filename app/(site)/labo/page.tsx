import type { Metadata } from 'next';
import Link from 'next/link';
import { Glow } from '@/components/Glow';
import { Rotator } from '@/components/labo/Rotator';
import { LiveDay } from '@/components/labo/LiveDay';
import { Scrub } from '@/components/labo/Scrub';
import { Stamp } from '@/components/labo/Stamp';

export const metadata: Metadata = { title: 'Labo', robots: { index: false, follow: false } };

const metiers = ['Comptable', 'Assistante de direction', 'Chargé de marketing', 'Traductrice', 'Conseiller client', 'Rédacteur web', 'Juriste', 'Commerciale', 'Gestionnaire RH', 'Développeur'];
const steps = [
  { n: '01', t: 'Comprendre', x: "L'actualité de l'IA expliquée sans jargon." },
  { n: '02', t: 'Se situer', x: 'Ce qui change dans votre métier, en 3 minutes.' },
  { n: '03', t: 'Se former', x: "Les parcours courts de l'Académie." },
  { n: '04', t: 'Agir', x: 'Changer de poste ou transformer son entreprise.' },
];

export default function Labo() {
  return (
    <>
      {/* 1. Héros : mot qui tourne, journée en direct, pastille en travers, mot géant qui déborde */}
      <section className="relative overflow-x-clip border-b border-line">
        <Glow />
        <div className="wrap relative grid items-center gap-16 pb-40 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-56 lg:pt-20">
          <div className="enter">
            <p className="label-mono">Plateforme d&apos;adaptation à l&apos;IA · France</p>
            <h1 className="t-h1 mt-7">
              L&apos;IA change<br />
              <Rotator words={['la compta.', 'les RH.', 'la vente.', 'le marketing.', 'votre métier.']} /><br />
              <span className="text-steel-500">Changez avec elle.</span>
            </h1>
            <p className="t-lead measure mt-8 text-ink-2">
              Comprendre ce qui change, se former et agir. Pour les salariés, les personnes en reconversion et les entreprises.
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
        <div aria-hidden="true" className="giant-word pointer-events-none absolute -bottom-[0.38em] left-1/2 z-20 -translate-x-1/2 select-none whitespace-nowrap">after</div>
      </section>

      {/* 2. Bande inclinée de métiers qui défile */}
      <section className="relative z-10 overflow-hidden bg-ground-dark pb-24 pt-40 text-white lg:pt-56">
        <div className="-mx-[5%] -rotate-2 border-y border-white/10 py-6">
          <div className="marquee">
            {[...metiers, ...metiers].map((m, i) => (
              <span key={i} className="flex items-center gap-10 pr-10 text-[clamp(2.5rem,1.5rem+4vw,6rem)] font-semibold tracking-tight">
                {m}<span className="h-4 w-4 rounded-full bg-blue" />
              </span>
            ))}
          </div>
          <div className="marquee rev mt-4">
            {[...metiers, ...metiers].reverse().map((m, i) => (
              <span key={i} className="flex items-center gap-4 pr-12 font-mono text-lg text-steel-500">
                {m.toLowerCase()} <span className="rounded-full border border-white/15 px-2 py-0.5 text-xs text-steel-300">{['exposition forte', 'exposition moyenne', 'exposition modérée'][i % 3]}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="wrap mt-20 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-xl text-lg text-steel-300">Chaque métier change à sa façon. Le vôtre aussi : voyez quelles tâches bougent, et lesquelles restent les vôtres.</p>
          <Link href="/carriere/diagnostic/" className="btn-inverse">Voir les fiches métier</Link>
        </div>
      </section>

      {/* 3. Manifeste qui s'encre au défilement */}
      <section className="wrap py-32 lg:py-44">
        <p className="label-mono mb-10">Notre conviction</p>
        <div className="max-w-5xl">
          <Scrub text="Ni fin du travail, ni statu quo. L'IA va transformer une partie de chaque métier. La vraie question n'est pas de savoir si, mais *comment* vous allez vous y préparer. Nous sommes là pour ça." />
        </div>
      </section>

      {/* 4. Étapes : numéros géants rognés, une carte qui déborde de la grille */}
      <section className="bg-ground-alt">
        <div className="wrap py-28">
          <h2 className="t-h2 max-w-xl">De l&apos;inquiétude à l&apos;action.</h2>
          <ol className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.n} className={`relative overflow-hidden rounded-2xl border border-line bg-white p-7 pt-24 ${i === 2 ? 'lg:-translate-y-10 lg:rotate-[-2.5deg] lg:border-blue lg:shadow-[0_30px_60px_-30px_rgb(47_107_255_/_0.5)]' : ''}`}>
                <span aria-hidden="true" className={`num-crop absolute -right-3 -top-6 ${i === 2 ? '[-webkit-text-stroke-color:#2f6bff]' : ''}`}>{s.n}</span>
                <h3 className="text-2xl font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-3 text-ink-2">{s.x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
