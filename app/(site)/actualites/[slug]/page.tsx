import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getArticle, getArticles, getArticlesByRubrique } from '@/lib/content';
import { getRubrique } from '@/lib/rubriques';
import { Cover } from '@/components/Cover';
import { StoryCard } from '@/components/magazine';
import { CtaBand } from '@/components/ui';

export const dynamicParams = false;
export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.description, openGraph: { type: 'article', title: a.title, description: a.description } } : {};
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const r = getRubrique(a.rubrique)!;
  const related = [...getArticlesByRubrique(a.rubrique), ...getArticles()].filter((x, i, arr) => x.slug !== a.slug && arr.findIndex((y) => y.slug === x.slug) === i).slice(0, 3);
  return (
    <>
      <article>
        <header className="wrap max-w-3xl pb-10 pt-10 sm:pt-14">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-sm text-muted">
            <Link href="/actualites/" className="hover:text-ink">Actualités</Link><span aria-hidden="true">/</span>
            <Link href={`/actualites/rubrique/${r.slug}/`} className="font-medium text-blue hover:text-blue-deep">{r.label}</Link>
          </nav>
          <h1 className="mt-6 text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-balance">{a.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-ink-2">{a.description}</p>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-5 text-sm text-muted">
            <span className="font-medium text-ink">{a.author}</span>
            <span aria-hidden="true">·</span><time dateTime={a.date}>{formatDate(a.date)}</time>
            <span aria-hidden="true">·</span><span>{a.readingTime} min de lecture</span>
          </p>
        </header>
        <div className="wrap max-w-5xl">
          <Cover slug={a.slug} rubrique={a.rubrique} fit="meet" className="aspect-[21/9] rounded-2xl" />
        </div>
        <div className="wrap max-w-3xl py-10">
          <div className="prose-aa" dangerouslySetInnerHTML={{ __html: a.html }} />
        </div>
      </article>
      <section className="border-t border-line">
        <div className="wrap py-14 lg:py-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="label-mono">À lire aussi</h2>
            <Link href={`/actualites/rubrique/${r.slug}/`} className="link text-[15px]">{r.label}</Link>
          </div>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x, i) => <StoryCard key={x.slug} a={x} tone={i % 2 ? 'light' : 'dark'} />)}
          </div>
        </div>
      </section>
      <CtaBand title="Recevez l’actualité chaque vendredi." text="Une lettre courte et utile sur l'IA et le travail. Gratuite, désinscription en un clic."
        href="/contact/?sujet=newsletter" label="S'inscrire à la lettre" />
    </>
  );
}
