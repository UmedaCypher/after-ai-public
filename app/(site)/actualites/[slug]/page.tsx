import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getArticle, getArticles, getArticlesByRubrique } from '@/lib/content';
import { getRubrique } from '@/lib/rubriques';
import { Cover } from '@/components/Cover';
import { StoryCard } from '@/components/magazine';
import { CtaBand } from '@/components/ui';
import { site } from '@/lib/site';
import { getPhoto } from '@/lib/photos';
import { ogImage, orgId } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const url = `/actualites/${a.slug}/`;
  const photo = getPhoto(a.slug);
  return {
    title: a.seoTitle ?? a.title,
    description: a.description,
    keywords: a.keywords,
    authors: [{ name: a.author }],
    alternates: { canonical: url },
    openGraph: {
      type: 'article', url, title: a.title, description: a.description, locale: 'fr_FR', siteName: site.name,
      images: [photo ? { url: photo.src, width: 1200, height: 675 } : ogImage],
      publishedTime: a.date, modifiedTime: a.updated ?? a.date, section: getRubrique(a.rubrique)?.label, authors: [a.author],
    },
    twitter: { card: 'summary_large_image', title: a.title, description: a.description, images: [photo?.src ?? ogImage.url] },
  };
}

/** Données structurées : NewsArticle, fil d'Ariane et, si présente, FAQ. */
function jsonLd(a: NonNullable<ReturnType<typeof getArticle>>) {
  const url = `${site.url}/actualites/${a.slug}/`;
  const r = getRubrique(a.rubrique);
  const org = { '@type': 'Organization', '@id': orgId, name: site.name, url: `${site.url}/`, logo: { '@type': 'ImageObject', url: `${site.url}/icon-512.png`, width: 512, height: 512 } };
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'NewsArticle', '@id': `${url}#article`, mainEntityOfPage: url, url,
      headline: a.title, description: a.description, inLanguage: 'fr-FR',
      datePublished: a.date, dateModified: a.updated ?? a.date,
      articleSection: r?.label, keywords: a.keywords?.join(', '),
      author: a.author === site.name ? org : { '@type': 'Organization', name: a.author, url: `${site.url}/a-propos/` }, publisher: org,
      isAccessibleForFree: true,
      image: `${site.url}${getPhoto(a.slug)?.src ?? ogImage.url}`,
      ...(a.sources?.length ? { citation: a.sources.filter((s) => s.url).map((s) => ({ '@type': 'CreativeWork', name: s.label, url: s.url })) } : {}),
    },
    {
      '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Actualités', item: `${site.url}/actualites/` },
        ...(r ? [{ '@type': 'ListItem', position: 2, name: r.label, item: `${site.url}/actualites/rubrique/${r.slug}/` }] : []),
        { '@type': 'ListItem', position: r ? 3 : 2, name: a.title, item: url },
      ],
    },
  ];
  if (a.faq?.length) graph.push({
    '@type': 'FAQPage', mainEntity: a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const r = getRubrique(a.rubrique)!;
  const photo = getPhoto(a.slug);
  const related = [...getArticlesByRubrique(a.rubrique), ...getArticles()].filter((x, i, arr) => x.slug !== a.slug && arr.findIndex((y) => y.slug === x.slug) === i).slice(0, 3);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(a) }} />
      <article className="pl-story">
        <div className="wrap pl-mast">
        <header className="pl-copy">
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
            {a.updated && <><span aria-hidden="true">·</span><span>Mis à jour le <time dateTime={a.updated}>{formatDate(a.updated)}</time></span></>}
          </p>
        </header>
        <div className="pl-photo">
          <figure>
            <Cover slug={a.slug} rubrique={a.rubrique} fit="meet" eager className="aspect-[16/10] rounded-2xl" />
            {photo && (
              <figcaption className="mt-2 text-right text-xs text-muted">
                Photo : <a href={photo.authorUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">{photo.author}</a>
                {' / '}<a href={photo.photoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Unsplash</a>
              </figcaption>
            )}
          </figure>
        </div>
        </div>
        <div className="wrap max-w-3xl py-10">
          {a.essentiel && (
            <aside aria-label="L'essentiel" className="mb-10 rounded-2xl border border-line bg-steel-50 p-6">
              <p className="label-mono text-blue">L&apos;essentiel</p>
              <p className="mt-3 text-lg leading-relaxed text-ink">{a.essentiel}</p>
            </aside>
          )}
          <div className="prose-aa" dangerouslySetInnerHTML={{ __html: a.html }} />
          {a.faq && a.faq.length > 0 && (
            <section aria-labelledby="faq" className="mt-12 border-t border-line pt-8">
              <h2 id="faq" className="text-2xl font-semibold tracking-tight">Questions fréquentes</h2>
              <dl className="mt-6 space-y-6">
                {a.faq.map((f) => (
                  <div key={f.q}>
                    <dt className="text-lg font-semibold leading-snug">{f.q}</dt>
                    <dd className="mt-2 text-[17px] leading-relaxed text-ink-2">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {a.sources && a.sources.length > 0 && (
            <aside aria-labelledby="sources" className="mt-12 border-t border-line pt-6">
              <h2 id="sources" className="label-mono">Sources</h2>
              <ol className="mt-4 space-y-2 text-[15px] leading-relaxed text-ink-2">
                {a.sources.map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-mono text-sm text-muted">{i + 1}.</span>
                    {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a> : <span>{s.label}</span>}
                  </li>
                ))}
              </ol>
              {a.limites && <p className="mt-6 text-sm leading-relaxed text-muted">{a.limites}</p>}
            </aside>
          )}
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
        href="#lettre" label="S'inscrire à la lettre" />
    </>
  );
}
