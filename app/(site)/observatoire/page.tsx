import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { getArticles } from '@/lib/content';
import { getLigne } from '@/lib/offres';
import { ArticleCard, CtaBand, PageHero, SectionHead } from '@/components/ui';
import { ProduitList } from '@/components/offres';
import { Barometre } from '@/components/live/Barometre';
import { GridBg } from '@/components/GridBg';
import { StudyRequestForm } from '@/components/StudyRequestForm';
import { etude, pct, ETUDE_PATH } from '@/lib/etudes-idf';
import { CarteSvg } from '@/components/etude-idf/CarteSvg';

const l = getLigne('observatoire');

export const metadata: Metadata = pageMeta({
  title: 'Observatoire : études sur l’IA et les métiers',
  description: 'Cartographies des métiers exposés à l’IA, baromètres, rapports sectoriels et études sur mesure, avec données et méthode documentées.',
  path: '/observatoire/',
});

const principes = [
  ['Des sources nommées', 'Chaque chiffre vient d’une publication identifiée (OIT, OCDE, FMI, INSEE, DARES…), avec sa date.'],
  ['Une méthode publiée', 'Ce qui est mesuré, comment, et ce que l’étude ne permet pas de conclure.'],
  ['Exposé n’est pas menacé', 'Nous analysons les tâches. Une tâche que l’IA sait faire ne signifie pas un emploi supprimé.'],
];

export default function Observatoire() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      <PageHero pillar="observatoire" label={l.brand} title={<>Ce que l&apos;IA change dans les métiers, <span className="text-steel-500">étudié secteur par secteur.</span></>}
        lead="Cartographies des métiers exposés, baromètres d’adoption, rapports sectoriels et études sur mesure. Les synthèses sont gratuites ; les études approfondies se commandent."
        aside={<div className="lg:rotate-[-1.2deg]"><Barometre /></div>}>
        <Link href={l.cta.href} className="btn-primary">{l.cta.label}</Link>
        <Link href="/actualites/" className="btn-secondary">Lire les synthèses gratuites</Link>
      </PageHero>

      <section id="etudes" className="relative scroll-mt-24">
        <GridBg fade="corner" anchor="right" cells={[[1, 0], [0, 2]]} />
        <div className="wrap section-y relative">
        <SectionHead label="Les études" title={<>Une première étude publiée. <span className="text-steel-500">D’autres en préparation.</span></>} />
        <Link href={ETUDE_PATH} className="group mt-14 grid items-center gap-10 rounded-3xl border border-line bg-white p-8 transition-colors hover:border-ink sm:p-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-mono text-[13px] text-blue">Étude n° 1 · {etude.millesime}</p>
            <h3 className="mt-4 text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-semibold leading-tight tracking-tight">IA et emploi en Île-de-France&nbsp;: quels territoires sont les plus exposés&nbsp;?</h3>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-ink-2">{pct(etude.idf.forte)} des actifs franciliens exercent un métier fortement exposé à l’IA générative, contre {pct(etude.france.forte)} en France. Carte, huit départements, sept fiches territoire, méthode publiée.</p>
            <span className="btn-primary mt-8">Lire l’étude</span>
          </div>
          <CarteSvg vue="territoires" className="h-auto w-full" />
        </Link>
        <ol className="mt-10 border-t border-line">
          {l.examples.map((e, i) => (
            <li key={e} className="group flex items-baseline gap-6 border-b border-line py-6">
              <span className="font-mono text-[13px] text-blue">0{i + 1}</span>
              <span className="flex-1 text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-semibold tracking-tight">{e}</span>
              <span className="hidden font-mono text-[12.5px] text-muted sm:inline">en préparation</span>
            </li>
          ))}
        </ol>
        </div>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="label-mono">Les formats</p>
            <h2 className="t-h2 mt-5">Gratuit pour comprendre. <span className="text-steel-500">Sur devis pour approfondir.</span></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">Branches, OPCO, entreprises, collectivités, médias : l’étude part de vos questions et de vos métiers.</p>
            <Link href="#demande-etude" className="btn-primary mt-10">Demander une étude</Link>
          </div>
          <ProduitList ligne={l} />
        </div>
      </section>

      <section id="methode" className="wrap section-y scroll-mt-24">
        <SectionHead label="La méthode" title="Ce qu’une étude de l’Institut 1801 garantit." />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {principes.map(([t, x]) => (
            <div key={t} className="border-l-2 border-blue pl-6">
              <h3 className="text-xl font-semibold tracking-tight">{t}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-2">{x}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-[15px] text-ink-2">Le diagnostic individuel en ligne est un outil indicatif d’orientation. Il n’est jamais présenté comme une étude.</p>
      </section>

      <section id="demande-etude" className="wrap section-y scroll-mt-24 pt-0">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHead label="Étude sur mesure" title="Demander une étude." />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-2">Un secteur, une famille de métiers, un territoire ou votre entreprise. Décrivez votre besoin : nous revenons vers vous pour cadrer le périmètre et la méthode, puis un devis, sans engagement.</p>
          </div>
          <StudyRequestForm />
        </div>
      </section>

      <section className="wrap section-y pt-0">
        <SectionHead label="En accès libre" title="Les dernières synthèses" aside={<Link href="/actualites/" className="link text-[15px]">Toutes les actualités</Link>} />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>

      <CtaBand title={<>Une question sur vos métiers&nbsp;? <span className="text-steel-500">Étudions-la ensemble.</span></>}
        text="Un premier échange pour cadrer le sujet, le périmètre et le format. Devis ensuite, sans engagement."
        href={l.cta.href} label="Échanger sur une étude" secondaryHref="/carriere/diagnostic/#fiches" secondaryLabel="Voir les fiches métier" />
    </>
  );
}
