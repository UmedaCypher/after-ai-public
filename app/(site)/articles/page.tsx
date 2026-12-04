import type { Metadata } from 'next';
import { getArticles } from '@/lib/content';
import { ArticleCard, PageHero } from '@/components/ui';

export const metadata: Metadata = { title: 'Articles', description: "L'actualité de l'IA expliquée sans jargon : emploi, entreprises, droits, outils." };

export default function Articles() {
  const articles = getArticles();
  return (
    <>
      <PageHero eyebrow="Comprendre" title="L'IA expliquée simplement."
        lead="Impacts sur l'emploi, conseils pour les entreprises, droits des salariés et outils du quotidien. Sans jargon ni catastrophisme." />
      <section className="container-page py-14">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>
    </>
  );
}
