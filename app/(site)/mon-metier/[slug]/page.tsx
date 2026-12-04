import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMetier, getMetiers } from '@/lib/content';
import { CtaBand, ExposureBadge } from '@/components/ui';

export const dynamicParams = false;
export function generateStaticParams() {
  return getMetiers().map((m) => ({ slug: m.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMetier((await params).slug);
  return m ? { title: `${m.title} et l'IA`, description: m.summary } : {};
}

export default async function FicheMetier({ params }: Props) {
  const d = getMetier((await params).slug);
  if (!d) notFound();
  const blocks = [
    { title: "Tâches que l'IA transforme", items: d.exposed, dot: 'bg-sun' },
    { title: 'Tâches qui restent humaines', items: d.preserved, dot: 'bg-forest' },
    { title: 'Compétences à développer', items: d.skills, dot: 'bg-[#d9b44a]' },
    { title: 'Passerelles possibles', items: d.bridges, dot: 'bg-ink' },
  ];
  return (
    <>
      <section className="border-b border-line/70">
        <div className="container-page py-14 sm:py-16">
          <Link href="/mon-metier/#fiches" className="text-sm text-ink-soft hover:text-ink">← Toutes les fiches métier</Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-sm text-ink-soft">{d.family}</span>
            <ExposureBadge level={d.exposure} />
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl">{d.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{d.summary}</p>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-5 md:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.title} className="card !p-7">
              <h2 className="text-xl">{b.title}</h2>
              <ul className="mt-5 space-y-3">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3 text-ink-soft"><span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${b.dot}`} />{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-soft">Fiche éditoriale indicative, rédigée par After ai à partir de l&apos;état des outils fin 2026. Elle sera mise à jour régulièrement.</p>
      </section>

      <CtaBand
        title="Prêt à prendre l'IA en main ?"
        text="Le parcours d'initiation de l'Académie vous montre, en une heure, comment utiliser l'IA sur les tâches de votre métier."
        href="/academie/"
        label="Commencer gratuitement"
        secondaryHref="/reconversion/"
        secondaryLabel="Envisager une reconversion"
      />
    </>
  );
}
