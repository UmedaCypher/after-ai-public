import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getArticle, getArticles, getArticlesByRubrique } from '@/lib/content';
import { getRubrique } from '@/lib/rubriques';
import { site } from '@/lib/site';
import { Cover } from '@/components/Cover';
import { StoryCard } from '@/components/magazine';
import { NewsletterForm } from '@/components/NewsletterForm';

export const dynamicParams = false;
export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? {
    title: a.title, description: a.description,
    alternates: { canonical: `/publications/${a.slug}/` },
    openGraph: { type: 'article', title: a.title, description: a.description, publishedTime: a.date, modifiedTime: a.updated },
  } : {};
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const r = getRubrique(a.rubrique)!;
  const related = [...getArticlesByRubrique(a.rubrique), ...getArticles()].filter((x, i, arr) => x.slug !== a.slug && arr.findIndex((y) => y.slug === x.slug) === i).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description,
    datePublished: a.date, dateModified: a.updated ?? a.date, inLanguage: 'fr-FR',
    author: { '@type': 'Organization', name: site.name }, publisher: { '@type': 'Organization', name: site.name },
  };
  return (
    <>
      <article>
        <header className="wrap max-w-3xl pb-10 pt-10 sm:pt-14">
          <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <Link href="/observatoire/" className="hover:text-ink">Observatoire</Link><span aria-hidden="true">/</span>
            <Link href="/publications/" className="hover:text-ink">Publications</Link><span aria-hidden="true">/</span>
            <Link href={`/publications/categorie/${r.slug}/`} className="font-medium text-blue hover:text-blue-deep">{r.label}</Link>
          </nav>
          <p className="label-mono mt-8">{a.type}</p>
          <h1 className="mt-3 text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-balance">{a.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-ink-2">{a.description}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-5 text-sm text-muted">
            <span className="font-medium text-ink">{a.author}</span>
            <span aria-hidden="true">·</span><span>Publié le <time dateTime={a.date}>{formatDate(a.date)}</time></span>
            {a.updated && <><span aria-hidden="true">·</span><span>Mis à jour le <time dateTime={a.updated}>{formatDate(a.updated)}</time></span></>}
            <span aria-hidden="true">·</span><span>{a.readingTime} min de lecture</span>
          </p>
        </header>
        <div className="wrap max-w-5xl">
          <Cover slug={a.slug} rubrique={a.rubrique} fit="meet" className="aspect-[21/9] rounded-md" />
        </div>
        <div className="wrap max-w-3xl py-10">
          <div className="prose-aa" dangerouslySetInnerHTML={{ __html: a.html }} />

          <aside className="mt-14 border-t border-ink pt-6" aria-labelledby="sources">
            <h2 id="sources" className="label-mono">Sources</h2>
            {a.sources.length ? (
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-ink-2 marker:font-mono marker:text-muted">
                {a.sources.map((s) => (
                  <li key={s.label}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-steel-300 underline-offset-4 hover:decoration-blue">{s.label}</a> : s.label}</li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-[15px] text-ink-2">Aucune source externe citée : ce contenu est un guide pratique fondé sur l&apos;usage courant des outils.</p>
            )}
            <h2 className="label-mono mt-8">Limites</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{a.limites}</p>
            <p className="mt-6 text-[14px] text-muted">Une erreur, une source à ajouter ? <Link href="/contact/?sujet=observatoire" className="underline underline-offset-2 hover:text-ink">Écrivez-nous</Link>. <Link href="/methodologie/" className="underline underline-offset-2 hover:text-ink">Notre méthodologie</Link></p>
          </aside>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="border-t border-line">
        <div className="wrap py-14 lg:py-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="label-mono">Contenus associés</h2>
            <Link href={`/publications/categorie/${r.slug}/`} className="link text-[15px]">{r.label}</Link>
          </div>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x, i) => <StoryCard key={x.slug} a={x} tone={i % 2 ? 'light' : 'dark'} />)}
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-ground-alt">
        <div className="wrap grid gap-8 py-14 lg:grid-cols-2 lg:items-center">
          <h2 className="text-2xl font-semibold tracking-tight">Être informé des prochaines publications</h2>
          <NewsletterForm source="article" />
        </div>
      </section>
    </>
  );
}
