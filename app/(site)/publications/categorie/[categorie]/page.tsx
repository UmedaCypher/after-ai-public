import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticlesByRubrique } from '@/lib/content';
import { getRubrique, rubriques } from '@/lib/rubriques';
import { CtaBand } from '@/components/ui';
import { LeadStory, RubriqueBar, StoryCard } from '@/components/magazine';

export const dynamicParams = false;
export function generateStaticParams() {
  return rubriques.map((r) => ({ categorie: r.slug }));
}

type Props = { params: Promise<{ categorie: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = getRubrique((await params).categorie);
  return r ? { title: `${r.label} — Publications`, description: r.text, alternates: { canonical: `/publications/categorie/${r.slug}/` } } : {};
}

export default async function CategoriePage({ params }: Props) {
  const r = getRubrique((await params).categorie);
  if (!r) notFound();
  const [lead, ...rest] = getArticlesByRubrique(r.slug);
  return (
    <>
      <header className="wrap pb-8 pt-12 lg:pt-16">
        <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />Publications</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{r.label}</h1>
        <p className="mt-3 max-w-2xl text-ink-2">{r.text}</p>
      </header>
      <RubriqueBar active={r.slug} />
      <section className="wrap py-12 lg:py-16">
        {lead ? (
          <>
            <div className="max-w-4xl"><LeadStory a={lead} /></div>
            {rest.length > 0 && (
              <div className="mt-16 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((a, i) => <StoryCard key={a.slug} a={a} tone={i % 2 ? 'dark' : 'light'} />)}
              </div>
            )}
          </>
        ) : (
          <div className="max-w-2xl border-l-2 border-blue pl-5">
            <p className="text-lg font-medium">Aucune publication dans cette catégorie pour le moment.</p>
            <p className="mt-2 text-ink-2">Les premières analyses sont en préparation. Vous travaillez sur ce sujet et souhaitez y contribuer ?</p>
          </div>
        )}
      </section>
      <CtaBand title="Contribuer à l’Observatoire" text="Chercheurs, experts, professionnels : proposez un sujet, une donnée ou un retour d’expérience."
        href="/contact/?sujet=observatoire" cta="Proposer une contribution" />
    </>
  );
}
