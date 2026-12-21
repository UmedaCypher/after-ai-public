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

import './observatoire.css';

function Figure({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 120" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M12 60H228M120 2V118" strokeDasharray="2 5" opacity=".32" />
      {index === 0 ? (
        <g>
          {[38,19,0].map(y => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M54 39L120 8 186 39 120 70Z" fill="white" fillOpacity=".87" />
              <path d="M54 39L120 70 186 39V43L120 74 54 43Z" fill="currentColor" fillOpacity=".24" />
            </g>
          ))}
          <path d="M90 39L120 25M102 45L132 31M114 51L132 42" strokeWidth="3" />
        </g>
      ) : index === 1 ? (
        <g>
          <path d="M46 96V20M46 96H200" />
          {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${46+i*10} 96v${i%5 ? 4 : 9}`} />)}
          <path d="M46 84C116 84 114 28 196 28" strokeWidth="3" />
          <path d="M46 56H120V96" strokeDasharray="4 3" />
          <circle cx="120" cy="56" r="13" fill="currentColor" opacity=".14" />
          <circle cx="120" cy="56" r="6" fill="currentColor" stroke="white" />
        </g>
      ) : (
        <g>
          <rect x="73" y="13" width="94" height="94" rx="18" strokeDasharray="3 4" />
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={i===2 ? 161 : 86+i%3*24} y={i===2 ? 8 : 26+Math.floor(i/3)*24}
              width="20" height="20" rx="4" fill="currentColor" fillOpacity={i===2 ? 1 : .12} />
          ))}
          <path d="M135 46L156 25" strokeDasharray="3 3" />
        </g>
      )}
    </svg>
  );
}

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
      <div className="obs-intro">
      <PageHero pillar="observatoire" label={l.brand} title={<>Ce que l&apos;IA change dans les métiers, <span className="text-steel-500">étudié secteur par secteur.</span></>}
        lead="Cartographies des métiers exposés, baromètres d’adoption, rapports sectoriels et études sur mesure. Les synthèses sont gratuites ; les études approfondies se commandent."
        aside={<div className="obs-meter"><Barometre /></div>}>
        <Link href={l.cta.href} className="btn-primary">{l.cta.label}</Link>
        <Link href="/actualites/" className="btn-secondary">Lire les synthèses gratuites</Link>
      </PageHero>
      </div>

      <section id="etudes" className="relative scroll-mt-24">
        <GridBg fade="corner" anchor="right" cells={[[1, 0], [0, 2]]} />
        <div className="wrap section-y relative">
        <SectionHead label="Les études" title={<>Cinq sujets en préparation. <span className="text-steel-500">D’autres selon vos besoins.</span></>} />
        <ol className="mt-14 border-t border-line">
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

      <section id="methode" className="obs-method wrap section-y scroll-mt-24">
        <SectionHead label="La méthode" title={<>Ce qu’une étude de l’Institut 1801 <span>garantit.</span></>} />
        <div className="obs-principles">
          {principes.map(([t, x], index) => (
            <div key={t} className="obs-principle">
              <Figure index={index} />
              <h3 className="text-xl font-semibold tracking-tight">{t}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-2">{x}</p>
            </div>
          ))}
        </div>
        <p className="obs-note">Le diagnostic individuel en ligne est un outil indicatif d’orientation. Il n’est jamais présenté comme une étude.</p>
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
