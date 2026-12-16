import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles, getMetier } from '@/lib/content';
import { lignes, programmeTerritoire } from '@/lib/offres';
import { ArticleCard } from '@/components/ui';
import { HeaderCrepuscule } from '@/components/crepuscule/Chrome';
import { EclipseHero } from '@/components/crepuscule/EclipseHero';
import { MetierEclipse, type MetierLite } from '@/components/crepuscule/MetierEclipse';
import { Phase } from '@/components/crepuscule/Phase';

export const metadata: Metadata = { title: 'Accueil, piste Éclipse' };

const slugs = ['comptable', 'conseiller-relation-client', 'assistant-administratif', 'charge-marketing', 'juriste'];

const chiffres = [
  { n: '60 %', t: "des emplois des économies avancées sont exposés à l'IA.", s: 'FMI, 2024' },
  { n: '92 M', t: "d'emplois supprimés dans le monde d'ici 2030.", s: 'Forum économique mondial, 2025' },
  { n: '170 M', t: "d'emplois créés sur la même période.", s: 'Forum économique mondial, 2025' },
];

const verbes: Record<string, string> = { observatoire: 'Observer', academie: 'Se former', business: 'Transformer', territoires: 'Accompagner' };

export default function EclipsePage() {
  const metiers = slugs.map(getMetier).filter(Boolean).map((m) => ({ slug: m!.slug, title: m!.title, exposed: m!.exposed, preserved: m!.preserved })) as MetierLite[];
  const articles = getArticles().slice(0, 3);

  return (
    <>
      <HeaderCrepuscule after="dark" />
      <main id="contenu" className="flex-1">
        <EclipseHero />

        {/* La démonstration sur un vrai métier : la lumière revient */}
        <section className="wrap py-24 sm:py-32">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <h2 className="t-h2 max-w-2xl">Dans chaque métier, une part s&apos;efface. <span className="text-encre-2">Une autre prend toute sa valeur.</span></h2>
            <p className="t-lead text-encre-2">Choisissez un métier et faites passer l&apos;IA. Ce n&apos;est pas une prédiction : c&apos;est la lecture qu&apos;en fait notre Observatoire, tâche par tâche.</p>
          </div>
          <MetierEclipse metiers={metiers} />
        </section>

        {/* Les quatre pôles, comme les phases d'une éclipse */}
        <section className="bg-nuit text-white">
          <div className="wrap py-24 sm:py-32">
            <h2 className="t-h2 max-w-3xl text-white">Quatre pôles, de la compréhension à l&apos;action. <span className="text-brume-2">Selon qui vous êtes.</span></h2>
            <ul className="mt-16 grid border-t border-white/12 md:grid-cols-2 lg:grid-cols-4">
              {lignes.map((l, k) => {
                const offre = l.produits.find((p) => p.price) ?? l.produits[0];
                return (
                  <li key={l.slug} className="border-b border-white/12 lg:border-b-0 lg:border-r lg:last:border-r-0">
                    <Link href={l.href} className="group flex h-full flex-col py-10 lg:px-8 lg:first:pl-0">
                      <Phase p={[0.25, 0.55, 0.82, 1][k]} dark />
                      <p className="mt-8 text-[14px] font-medium text-peche">{verbes[l.slug]}</p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">{l.name}</h3>
                      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-brume">{l.claim}</p>
                      <p className="mt-8 flex items-center justify-between border-t border-white/12 pt-5 text-[14px]">
                        <span><span className="block text-brume-2">{offre.t}</span><span className="mt-0.5 block text-white">{offre.price ?? 'Bientôt'}</span></span>
                        <span className="text-brume-2 transition-[transform,color] group-hover:translate-x-1 group-hover:text-braise" aria-hidden="true">→</span>
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Les chiffres, sans tableau de bord */}
        <section className="wrap py-24 sm:py-32">
          <h2 className="t-h2 max-w-3xl">Des emplois disparaissent, d&apos;autres apparaissent. <span className="text-encre-2">Tout l&apos;enjeu : de quel côté est le vôtre.</span></h2>
          <dl className="mt-14 border-t border-encre/12">
            {chiffres.map((c) => (
              <div key={c.n} className="grid gap-2 border-b border-encre/12 py-8 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline sm:gap-10">
                <dt className="text-[clamp(2.5rem,2rem+2vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] text-braise tabular-nums">{c.n}</dt>
                <dd className="text-xl leading-snug tracking-tight">{c.t}</dd>
                <dd className="text-[14px] text-encre-2">{c.s}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Deux chemins */}
        <section className="bg-sable-2">
          <div className="wrap py-24 sm:py-32">
            <h2 className="t-h2 max-w-3xl">Votre métier change. <span className="text-encre-2">Deux chemins pour garder la main.</span></h2>
            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              {[
                { p: 0.45, t: "S'adapter", x: 'Les tâches qui changent dans votre métier, les outils à maîtriser, et des formations en ligne pour y arriver.', href: '/academie/', cta: "Voir l'Académie" },
                { p: 0.85, t: 'Se reconvertir', x: 'Les métiers moins exposés, les passerelles depuis le vôtre, et les financements possibles.', href: '/carriere/reconversion/', cta: 'Explorer les passerelles' },
              ].map((c) => (
                <Link key={c.t} href={c.href} className="group flex flex-col rounded-[28px] border border-encre/10 bg-sable p-8 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgb(26_18_34/0.45)] sm:p-10">
                  <Phase p={c.p} />
                  <h3 className="mt-8 text-3xl font-semibold tracking-tight">{c.t}</h3>
                  <p className="mt-4 flex-1 text-[17px] leading-relaxed text-encre-2">{c.x}</p>
                  <span className="mt-10 inline-flex items-center gap-2 text-[15px] font-medium">{c.cta}<span className="text-braise-fonce transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Territoires */}
        <section className="bg-crepuscule text-white">
          <div className="wrap grid gap-14 py-24 sm:py-32 lg:grid-cols-2">
            <div>
              <h2 className="t-h2 text-white">{programmeTerritoire.name}. <span className="text-brume">Trois mois pour préparer un territoire.</span></h2>
              <p className="t-lead mt-6 max-w-md text-brume">Quels métiers sont concernés chez vous, quels habitants former en priorité, comment aider les entreprises locales.</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/territoires/" className="btn-braise">Découvrir le programme</Link>
                <Link href="/contact/?sujet=territoire" className="btn-ghost-light">Prendre rendez-vous</Link>
              </div>
            </div>
            <ol className="border-t border-white/15">
              {programmeTerritoire.etapes.map((e, k) => (
                <li key={e.t} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/15 py-5">
                  <span className="pt-0.5 text-[14px] font-medium tabular-nums text-peche">{k + 1}</span>
                  <span>
                    <span className="block text-[17px] font-medium tracking-tight text-white">{e.t}</span>
                    <span className="mt-1 block text-[15px] text-brume">{e.x}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Actualités */}
        <section className="wrap py-24 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="t-h2">Dernières actualités</h2>
            <Link href="/actualites/" className="link text-[15px]">Toutes les actualités</Link>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </section>

        {/* Fin : la totalité, puis l'appel */}
        <section className="relative overflow-hidden bg-nuit text-white">
          <div aria-hidden="true" className="absolute -right-24 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 md:block">
            <div className="couronne absolute inset-[-30%] rounded-full" />
            <div className="absolute inset-[15%] rounded-full bg-nuit shadow-[0_0_0_1.5px_rgb(255_228_196/0.7),0_0_40px_6px_rgb(255_190_150/0.35)]" />
          </div>
          <div className="wrap relative py-28 sm:py-36">
            <h2 className="t-h2 max-w-2xl text-white">Où en est votre métier&nbsp;? <span className="text-peche">Réponse en 3 minutes.</span></h2>
            <p className="t-lead mt-6 max-w-lg text-brume">Un diagnostic gratuit : ce qui va changer, ce qui restera, et vers quoi vous tourner si besoin.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/carriere/diagnostic/#diagnostic" className="btn-braise">Tester mon métier <span aria-hidden="true">→</span></Link>
              <Link href="/business/" className="btn-ghost-light">Auditer mon entreprise</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
