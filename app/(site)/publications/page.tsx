import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles, getUne } from '@/lib/content';
import { rubriques } from '@/lib/rubriques';
import { site } from '@/lib/site';
import { NewsletterForm } from '@/components/NewsletterForm';
import { LeadStory, RubriqueBar, SideStory, TextStory } from '@/components/magazine';

export const metadata: Metadata = {
  title: 'Actualités et publications — Intelligence artificielle et emploi',
  description: `Analyses, synthèses de publications et guides de l’Observatoire ${site.name} sur l’intelligence artificielle, l’emploi, les métiers, les compétences, les entreprises et les territoires.`,
  alternates: { canonical: '/publications/' },
};

export default function Publications() {
  const all = getArticles();
  const [lead, ...une] = getUne();
  const shown = new Set([lead, ...une.slice(0, 3)].map((a) => a.slug));
  return (
    <>
      <header className="wrap flex flex-wrap items-end justify-between gap-6 pb-8 pt-12 lg:pt-16">
        <div>
          <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />Observatoire</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Actualités et publications</h1>
          <p className="mt-4 max-w-2xl text-ink-2">Des analyses liées aux transformations professionnelles, économiques et sociales de l&apos;intelligence artificielle. Chaque publication précise sa nature, ses sources et ses limites.</p>
        </div>
        <p className="text-sm text-muted">{all.length} publications</p>
      </header>
      <RubriqueBar />

      <section className="wrap grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8"><LeadStory a={lead} /></div>
        <aside className="lg:col-span-4 lg:border-l lg:border-line lg:pl-10">
          <p className="label-mono mb-5">À la une</p>
          {une.slice(0, 3).map((a) => <SideStory key={a.slug} a={a} />)}
        </aside>
      </section>

      {rubriques.map((r) => {
        const list = all.filter((a) => a.rubrique === r.slug && !shown.has(a.slug));
        if (!list.length) return null;
        return (
          <section key={r.slug} className="border-t border-line">
            <div className="wrap py-14">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">{r.label}</h2>
                  <p className="mt-2 max-w-xl text-[15px] text-ink-2">{r.text}</p>
                </div>
                <Link href={`/publications/categorie/${r.slug}/`} className="link text-[15px]">Toute la catégorie</Link>
              </div>
              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {list.slice(0, 3).map((a) => <TextStory key={a.slug} a={a} />)}
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-line bg-ground-alt">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Être informé des prochaines publications</h2>
            <p className="mt-3 max-w-lg text-ink-2">Un e-mail lorsqu&apos;une nouvelle analyse est publiée. Pas de publicité.</p>
          </div>
          <NewsletterForm source="publications" />
        </div>
      </section>
    </>
  );
}
