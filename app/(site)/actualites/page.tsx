import { NewsletterForm } from '@/components/NewsletterForm';
import type { Metadata } from 'next';
import Link from 'next/link';
import { formatDate, getArticles, getArticlesByRubrique, getUne } from '@/lib/content';
import { rubriques } from '@/lib/rubriques';
import { CtaBand } from '@/components/ui';
import { NewsTicker } from '@/components/live/NewsTicker';
import { LeadStory, Meta, RubriqueBar, SideStory, StoryCard, TextStory } from '@/components/magazine';

export const metadata: Metadata = {
  title: 'Actualités',
  description: "Le magazine de l'IA au travail : actualité, IA en entreprise, automatisations, témoignages, études sur les métiers, nouveaux modèles.",
};

export default function Actualites() {
  const all = getArticles();
  const [lead, ...une] = getUne();
  const shown = new Set([lead, ...une.slice(0, 3)].map((a) => a.slug));
  const latest = all.filter((a) => !shown.has(a.slug)).slice(0, 4);
  latest.forEach((a) => shown.add(a.slug));
  const recits = getArticlesByRubrique('temoignages').slice(0, 2);
  const sections = rubriques.filter((r) => r.slug !== 'temoignages');

  return (
    <>
      <header className="wrap flex flex-wrap items-end justify-between gap-4 pb-6 pt-10 lg:pt-12">
        <div>
          <p className="label-mono">Le magazine After AI</p>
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

      {/* Dernières publications */}
      <section className="border-t border-line">
        <div className="wrap py-14 lg:py-16">
          <h2 className="label-mono">Dernières publications</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {latest.map((a, i) => <StoryCard key={a.slug} a={a} tone={i % 2 ? 'light' : 'dark'} />)}
          </div>
        </div>
      </section>

      {/* Témoignages */}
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

      {/* Rubriques */}
      <div className="wrap py-10 lg:py-14">
        {sections.map((r) => {
          const items = getArticlesByRubrique(r.slug).slice(0, 3);
          if (!items.length) return null;
          return (
            <section key={r.slug} className="grid gap-8 border-b border-line py-12 last:border-0 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <h2 className="text-2xl font-semibold tracking-tight">{r.label}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{r.text}</p>
                <Link href={`/actualites/rubrique/${r.slug}/`} className="link mt-5 inline-block text-[15px]">Toute la rubrique</Link>
              </div>
              <div className="grid gap-8 sm:grid-cols-3 lg:col-span-9">
                {items.map((a) => <TextStory key={a.slug} a={a} />)}
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand title="Recevez l’actualité chaque vendredi." text="Une lettre courte et utile sur l'IA et le travail. Gratuite, désinscription en un clic."
        href="#lettre" label="S'inscrire à la lettre" />
    </>
  );
}
