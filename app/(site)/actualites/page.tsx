import { NewsletterForm } from '@/components/NewsletterForm';
import { pageMeta } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { formatDate, getArticles, getArticlesByRubrique, getUne } from '@/lib/content';
import { CtaBand } from '@/components/ui';
import { NewsTicker } from '@/components/live/NewsTicker';
import { LeadStory, Meta, RubriqueBar, SideStory } from '@/components/magazine';
import { MagazineGrid } from '@/components/MagazineGrid';
import { Carousel, type SlideItem } from '@/components/live/Carousel';
import { FloatIndex, type IndexItem } from '@/components/live/FloatIndex';
import { getRubrique } from '@/lib/rubriques';
import { getPhoto } from '@/lib/photos';

export const metadata: Metadata = pageMeta({
  title: 'Actualités : l’IA au travail',
  description: 'Le magazine de l’IA au travail : actualité, IA en entreprise, automatisations, témoignages, études sur les métiers et nouveaux modèles.',
  path: '/actualites/',
});

export default function Actualites() {
  const all = getArticles();
  const [lead, ...une] = getUne();
  const shown = new Set([lead, ...une.slice(0, 3)].map((a) => a.slug));
  const recits = getArticlesByRubrique('temoignages').slice(0, 2);
  const rest = all.filter((a) => !shown.has(a.slug) && a.rubrique !== 'temoignages');
  const fmtShort = (iso: string) => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
  const label = (r: string) => getRubrique(r)?.label ?? '';
  const index: IndexItem[] = all.map((a) => ({ slug: a.slug, title: a.title, label: label(a.rubrique), date: fmtShort(a.date), src: getPhoto(a.slug)?.src }));
  const slides: SlideItem[] = getArticlesByRubrique('metiers').map((a) => ({ slug: a.slug, title: a.title, label: label(a.rubrique), meta: `${formatDate(a.date)} · ${a.readingTime} min`, src: getPhoto(a.slug)?.src }));
  const dossier = (
    <section className="overflow-hidden border-y border-line">
      <div className="wrap py-16 lg:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-mono">Dossier · Métiers et études</p>
            <h2 className="mt-3 t-h2">Ce que l&apos;IA change, métier par métier.</h2>
          </div>
          <Link href="/actualites/rubrique/metiers/" className="text-[15px] font-medium text-blue hover:text-ink">Tout le dossier →</Link>
        </div>
        <Carousel items={slides} />
      </div>
    </section>
  );
  const temoignages = (
      <section className="bg-ground-dark text-white">
        <div className="wrap py-16 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-mono text-steel-300">Témoignages</p>
              <h2 className="mt-3 t-h2 text-white">Ils ont changé leur façon de travailler.</h2>
            </div>
            <Link href="/actualites/rubrique/temoignages/" className="text-[15px] font-medium text-steel-300 hover:text-white">Tous les récits →</Link>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {recits.map((a) => (
              <Link key={a.slug} href={`/actualites/${a.slug}/`} className="story group grid gap-6 sm:grid-cols-[180px_1fr]">
                <div className="cover relative aspect-square overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
                  <span className="cover-art absolute inset-0 flex items-center justify-center text-[150px] font-semibold leading-none text-blue">«</span>
                </div>
                <div>
                  <span className="label-mono text-steel-300">{a.exemple ? 'Récit d’exemple' : 'Récit'}</span>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-balance text-white group-hover:text-steel-300">{a.title}</h3>
                  <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-steel-300">{a.description}</p>
                  <Meta a={a} className="mt-4 !text-steel-500" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
  );

  return (
    <>
      <header className="wrap flex flex-wrap items-end justify-between gap-4 pb-6 pt-10 lg:pt-12">
        <div>
          <p className="label-mono">Le magazine de l’Institut 1801</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Actualités</h1>
        </div>
        <p className="text-sm text-muted">Mis à jour le {formatDate(all[0].date)} · L&apos;IA au travail, chaque semaine · Accès gratuit</p>
      </header>
      <RubriqueBar />
      <NewsTicker items={all.slice(0, 8)} />

      {/* La une */}
      <section className="wrap grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-12 lg:pb-20">
        <div className="lg:col-span-8"><LeadStory a={lead} /></div>
        <aside className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
          <p className="label-mono mb-5">À la une</p>
          {une.slice(0, 3).map((a) => <SideStory key={a.slug} a={a} />)}
          <div className="mt-6 rounded-2xl bg-ground-dark p-6 text-white">
            <p className="label-mono text-steel-300">La lettre du vendredi</p>
            <p className="mt-3 text-lg font-medium leading-snug tracking-tight">L&apos;essentiel de l&apos;IA au travail, trié et expliqué en cinq minutes.</p>
            <div className="mt-5"><NewsletterForm source="actualites" dark /></div>
          </div>
        </aside>
      </section>

      <MagazineGrid articles={rest} inserts={{ 1: temoignages, 3: dossier }} />

      {/* Sommaire complet */}
      <section className="border-t border-line">
        <div className="wrap py-16 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-44 lg:self-start">
              <p className="label-mono">Le sommaire</p>
              <h2 className="mt-3 t-h2">Tout le magazine, d&apos;un regard.</h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-2">{all.length} articles, du plus récent au plus ancien.<span className="hidden lg:inline"> Survolez un titre pour voir sa photo.</span></p>
            </div>
            <div className="lg:col-span-8"><FloatIndex items={index} /></div>
          </div>
        </div>
      </section>

      <CtaBand title="Recevez l’actualité chaque vendredi." text="Une lettre courte et utile sur l'IA et le travail. Gratuite, désinscription en un clic."
        href="#lettre" label="S'inscrire à la lettre" />
    </>
  );
}
