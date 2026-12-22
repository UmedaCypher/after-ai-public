import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getArticlesByRubrique } from '@/lib/content';
import { getRubrique, rubriques } from '@/lib/rubriques';
import { CtaBand } from '@/components/ui';
import { LeadStory, RubriqueBar, StoryCard } from '@/components/magazine';

export const dynamicParams = false;
export function generateStaticParams() {
  return rubriques.map((r) => ({ rubrique: r.slug }));
}

type Props = { params: Promise<{ rubrique: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = getRubrique((await params).rubrique);
  return r ? pageMeta({ title: `${r.label} · Actualités`, description: r.text, path: `/actualites/rubrique/${r.slug}/` }) : {};
}

export default async function RubriquePage({ params }: Props) {
  const r = getRubrique((await params).rubrique);
  if (!r) notFound();
  const [lead, ...rest] = getArticlesByRubrique(r.slug);
  return (
    <>
      <header className="wrap pl-split pl-index"><div>
        <p className="label-mono">Actualités</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{r.label}</h1>
        <p className="mt-3 max-w-2xl text-ink-2">{r.text}</p>
      </div><Planche sujet="edition" />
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
        ) : <p className="text-ink-2">Les premiers articles de cette rubrique arrivent bientôt.</p>}
      </section>
      <CtaBand title="Recevez l’actualité chaque vendredi." text="Une lettre courte et utile sur l'IA et le travail. Gratuite, désinscription en un clic."
        href="#lettre" label="S'inscrire à la lettre" />
    </>
  );
}
