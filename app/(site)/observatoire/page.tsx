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

function Relief() {
  const peak = (x: number, y: number, a: number, b: number, w: number, h: number) =>
    Math.exp(-(((x-a)/w)**2 + ((y-b)/h)**2));
  function point(x: number, y: number) {
    const z = 179*peak(x,y,.62,.34,.155,.245) + 99*peak(x,y,.28,.52,.153,.20)
      + 77*peak(x,y,.81,.69,.17,.14) + 22*peak(x,y,.49,.5,.36,.4);
    return [+(303+295*x-279*y).toFixed(1), +(150+140*x+142*y-z).toFixed(1)];
  }
  return (
    <svg viewBox="0 0 640 490" className="obs-relief" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="obs-ink" x1="10%" y1="0%" x2="95%" y2="60%">
          <stop stopColor="#177aba"/><stop offset=".54" stopColor="#164ed6"/><stop offset="1" stopColor="#6640cd"/>
        </linearGradient>
      </defs>
      <g stroke="#9cafd2" strokeWidth=".85">
        <path d="M24 313L303 171 598 311 319 453Z" />
        {Array.from({length:11},(_,i)=><path key={i} opacity=".42" d={`M${24+29.5*i} ${313+14*i}l279 -142M${24+27.9*i} ${313-14.2*i}l295 140`}/>)}
        {Array.from({length:61},(_,i)=><path key={i} d={`M${24+295*i/60} ${313+140*i/60}l${i%5 ? '-2 3':'-5 8'}M${319+279*i/60} ${453-142*i/60}l${i%5 ? '2 3':'5 8'}`}/>)}
        <path d="M24 313v-80M598 311v-80M319 453v-21M303 171V56" strokeDasharray="3 5"/>
      </g>
      {Array.from({length:65},(_,i)=>{
        const y=i/64;
        const d=Array.from({length:71},(_,j)=>point(j/70,y).join(',')).join(' ');
        return <g key={i}>
          {i%2===0 && <polygon points={d+' '+point(1,y)[0]+',480 '+point(0,y)[0]+',480'} fill="white" opacity=".27" />}
          <polyline points={d} stroke="url(#obs-ink)" strokeWidth={i%8 ? 2.45 : 1.1} strokeLinecap="round"
            strokeDasharray={i%8 ? '0.1 4.7' : undefined} opacity={.45+.45*Math.sin(Math.PI*y)} />
        </g>;
      })}
      {[[.28,.52,59],[.62,.34,50],[.89,.58,54]].map(([x,y,h],i)=>{
        const [u,v]=point(x,y);
        return <g key={i} transform={`translate(${u} ${v})`} stroke="#204dda">
          <path d={`M0 0V-${h}`} />
          <circle r="5" fill="#204dda" stroke="white" strokeWidth="2"/>
          <circle cy={-h} r="12" className="obs-ping" style={{animationDelay:`-${i*1.45}s`}} />
          <circle cy={-h} r="6" fill="#fff" strokeWidth="2"/>
          <circle cy={-h} r="2" fill="#204dda"/>
        </g>;
      })}
    </svg>
  );
}

function Atlas() {
  return (
    <div className="obs-atlas">
      <details>
        <summary aria-label="Baromètre" title="Baromètre">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <path d="M4 16V9M10 16V3M16 16V6"/>
            <path d="M4 4L16 16M4 16L16 4"/>
          </svg>
        </summary>
        <div className="obs-meter"><Barometre /></div>
      </details>
      <Relief />
    </div>
  );
}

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
        aside={<Atlas />}>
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

