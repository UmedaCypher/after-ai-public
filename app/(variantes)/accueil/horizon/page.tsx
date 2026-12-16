import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles, getMetier } from '@/lib/content';
import { lignes, programmeTerritoire } from '@/lib/offres';
import { ArticleCard } from '@/components/ui';
import { HeaderCrepuscule } from '@/components/crepuscule/Chrome';
import { HorizonHero } from '@/components/crepuscule/HorizonHero';
import { MetierHorizon } from '@/components/crepuscule/MetierHorizon';

export const metadata: Metadata = { title: 'Accueil, piste Horizon solaire' };

const slugs = ['comptable', 'conseiller-relation-client', 'assistant-administratif', 'charge-marketing', 'juriste', 'developpeur'];

/** Chaque pôle prend une strate du ciel, de la nuit vers la lumière. */
const strates: Record<string, { bg: string; fg: string; sub: string; verbe: string }> = {
  observatoire: { bg: 'bg-nuit-2', fg: 'text-white', sub: 'text-brume', verbe: 'Observer' },
  academie: { bg: 'bg-crepuscule', fg: 'text-white', sub: 'text-brume', verbe: 'Se former' },
  business: { bg: 'bg-prune', fg: 'text-white', sub: 'text-[#ecdcea]', verbe: 'Transformer' },
  territoires: { bg: 'bg-rose', fg: 'text-encre', sub: 'text-encre', verbe: 'Accompagner' },
};

const frise = [
  { y: '2024', n: '60 %', t: "des emplois des économies avancées exposés à l'IA", s: 'FMI' },
  { y: '2025', n: '22 %', t: "des emplois mondiaux transformés d'ici 2030 (créations et suppressions)", s: 'Forum économique mondial' },
  { y: 'Horizon 2030', n: '+78 M', t: "d'emplois nets : 170 M créés, 92 M supprimés", s: 'Forum économique mondial' },
];

function DemiSoleil({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true">
      <path d="M8 32a24 24 0 0 1 48 0z" fill="#ff4f1a" />
      <path d="M17 32a15 15 0 0 1 30 0z" fill="#ffb31a" />
      <rect x="0" y="32" width="64" height="1.5" fill="#1a1222" />
      <rect x="20" y="36" width="24" height="1.5" fill="#ff4f1a" opacity="0.6" />
    </svg>
  );
}

export default function HorizonPage() {
  const metiers = slugs.map(getMetier).filter(Boolean).map((m) => ({ slug: m!.slug, title: m!.title, exposed: m!.exposed, preserved: m!.preserved, skills: m!.skills }));
  const articles = getArticles().slice(0, 3);

  return (
    <>
      <HeaderCrepuscule after="light" />
      <main id="contenu" className="flex-1">
        <HorizonHero />

        {/* La ligne d'horizon d'un métier */}
        <section className="wrap py-24 sm:py-32">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <h2 className="t-h2 max-w-2xl">Chaque métier a sa ligne d&apos;horizon. <span className="text-encre-2">Regardez ce qui monte, et ce qui passe dessous.</span></h2>
            <p className="t-lead text-encre-2">Avancez de 2026 à 2030 : les tâches exposées s&apos;effacent, les compétences qui comptent prennent la lumière.</p>
          </div>
          <MetierHorizon metiers={metiers} />
        </section>

        {/* Les quatre pôles en strates de ciel */}
        <section aria-labelledby="poles">
          <div className="wrap pb-12">
            <h2 id="poles" className="t-h2 max-w-3xl">Quatre pôles, de la nuit au plein jour. <span className="text-encre-2">Comprendre, se préparer, agir.</span></h2>
          </div>
          <ul>
            {lignes.map((l) => {
              const s = strates[l.slug];
              const offre = l.produits.find((p) => p.price) ?? l.produits[0];
              return (
                <li key={l.slug} className={s.bg}>
                  <Link href={l.href} className={`group wrap grid gap-4 py-10 transition-[padding] duration-500 ease-out hover:py-14 md:grid-cols-[12rem_1fr_14rem_2rem] md:items-center md:gap-10 ${s.fg}`}>
                    <span className={`text-[14px] font-medium ${s.sub}`}>{s.verbe}</span>
                    <span>
                      <span className="block text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.035em]">{l.name}</span>
                      <span className={`mt-2 block max-w-xl text-[16px] leading-relaxed ${s.sub}`}>{l.claim}</span>
                    </span>
                    <span className="text-[14px]">
                      <span className={`block ${s.sub}`}>{offre.t}</span>
                      <span className="mt-0.5 block font-medium">{offre.price ?? 'Bientôt'}</span>
                    </span>
                    <span className="hidden text-2xl transition-transform group-hover:translate-x-1 md:block" aria-hidden="true">→</span>
                  </Link>
                </li>
              );
            })}
            {/* La dernière strate : la lueur, et l'or au ras de l'horizon */}
            <li aria-hidden="true" className="h-6 bg-peche" />
            <li aria-hidden="true" className="h-3 bg-or" />
          </ul>
        </section>

        {/* Les chiffres sur une frise */}
        <section className="wrap py-24 sm:py-32">
          <h2 className="t-h2 max-w-3xl">D&apos;ici 2030, le travail se redessine. <span className="text-encre-2">Des emplois partent, d&apos;autres arrivent.</span></h2>
          <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-0">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-encre/20 md:block" />
            {frise.map((f) => (
              <li key={f.y} className="relative md:pr-10">
                <span aria-hidden="true" className="relative z-10 block h-[15px] w-[15px] rounded-full border-[3px] border-sable bg-braise" />
                <p className="mt-5 text-[14px] font-medium tabular-nums text-braise-fonce">{f.y}</p>
                <p className="mt-3 text-[clamp(2.5rem,2rem+2vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums">{f.n}</p>
                <p className="mt-4 max-w-xs text-lg leading-snug">{f.t}</p>
                <p className="mt-3 text-[14px] text-encre-2">Source : {f.s}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Deux chemins */}
        <section className="bg-sable-2">
          <div className="wrap py-24 sm:py-32">
            <h2 className="t-h2 max-w-3xl">Votre métier change. <span className="text-encre-2">Deux façons de voir plus loin.</span></h2>
            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              {[
                { t: "S'adapter", x: 'Les tâches qui changent dans votre métier, les outils à maîtriser, et des formations en ligne pour y arriver.', href: '/academie/', cta: "Voir l'Académie" },
                { t: 'Se reconvertir', x: 'Les métiers moins exposés, les passerelles depuis le vôtre, et les financements possibles.', href: '/carriere/reconversion/', cta: 'Explorer les passerelles' },
              ].map((c) => (
                <Link key={c.t} href={c.href} className="group flex flex-col rounded-[28px] border border-encre/10 bg-sable p-8 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgb(26_18_34/0.45)] sm:p-10">
                  <DemiSoleil className="w-16" />
                  <h3 className="mt-8 text-3xl font-semibold tracking-tight">{c.t}</h3>
                  <p className="mt-4 flex-1 text-[17px] leading-relaxed text-encre-2">{c.x}</p>
                  <span className="mt-10 inline-flex items-center gap-2 text-[15px] font-medium">{c.cta}<span className="text-braise-fonce transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Territoires */}
        <section className="bg-nuit text-white">
          <div className="wrap grid gap-14 py-24 sm:py-32 lg:grid-cols-2">
            <div>
              <h2 className="t-h2 text-white">{programmeTerritoire.name}. <span className="text-brume">Trois mois pour préparer un territoire.</span></h2>
              <p className="t-lead mt-6 max-w-md text-brume">Quels métiers sont concernés chez vous, quels habitants former en priorité, comment aider les entreprises locales.</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/territoires/" className="btn-braise">Découvrir le programme</Link>
                <Link href="/contact/?sujet=territoire" className="btn-ghost-light">Prendre rendez-vous</Link>
              </div>
            </div>
            <ol className="relative pl-8">
              <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-white/15" />
              {programmeTerritoire.etapes.map((e, k) => (
                <li key={e.t} className="relative pb-7 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-8 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-nuit" style={{ background: ['#5b3563', '#a2577a', '#e0705a', '#ff8a2a', '#ffb31a'][k] }} />
                  <span className="block text-[17px] font-medium tracking-tight">{e.t}</span>
                  <span className="mt-1 block text-[15px] text-brume">{e.x}</span>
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

        {/* L'aube : le soleil se lève quand la section entre à l'écran */}
        <section className="aube relative overflow-hidden bg-crepuscule text-white">
          <div aria-hidden="true" className="aube-soleil absolute bottom-0 left-1/2 h-[min(70vw,560px)] w-[min(70vw,560px)] rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff4dc,#ffc861_40%,#ff8a2a_70%,#ff4f1a)]" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-nuit">
            <span className="block h-px bg-lueur/60" />
            <span className="mx-auto mt-4 block h-1 w-1/3 bg-or/50" />
            <span className="mx-auto mt-3 block h-1 w-1/5 bg-braise/40" />
          </div>
          <div className="wrap relative pb-64 pt-28 text-center sm:pb-80 sm:pt-36">
            <h2 className="t-h2 mx-auto max-w-2xl text-white">Où en est votre métier&nbsp;? <span className="text-or">Réponse en 3 minutes.</span></h2>
            <p className="t-lead mx-auto mt-6 max-w-lg text-brume">Un diagnostic gratuit : ce qui va changer, ce qui restera, et vers quoi vous tourner si besoin.</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/carriere/diagnostic/#diagnostic" className="btn-braise">Tester mon métier <span aria-hidden="true">→</span></Link>
              <Link href="/business/" className="btn-ghost-light">Auditer mon entreprise</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
