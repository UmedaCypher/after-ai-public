import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getArticle, getArticles } from '@/lib/content';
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
  return (
    <>
      <article>
        <header className="border-b border-line/70">
          <div className="container-page max-w-3xl py-14 sm:py-16">
            <Link href="/articles/" className="text-sm text-ink-soft hover:text-ink">← Tous les articles</Link>
            <div className="mt-6 flex items-center gap-3 text-sm text-ink-soft">
              <span className="tag">{a.category}</span>
              <time dateTime={a.date}>{formatDate(a.date)}</time>
              <span>· {a.readingTime} min</span>
            </div>
            <h1 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{a.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{a.description}</p>
          </div>
        </header>
        <div className="container-page max-w-3xl py-10">
          <div className="prose-aa" dangerouslySetInnerHTML={{ __html: a.html }} />
        </div>
      </article>
      <CtaBand title="Recevez nos articles chaque semaine." text="Une lettre courte et utile sur l'IA et le travail. Gratuite, désinscription en un clic."
        href="/contact/?sujet=newsletter" label="S'inscrire à la lettre" />
    </>
  );
}
