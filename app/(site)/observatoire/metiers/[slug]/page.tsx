import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMetier, getMetiers } from '@/lib/content';
import { CtaBand, ExposureBadge } from '@/components/ui';
import { site } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return getMetiers().map((m) => ({ slug: m.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMetier((await params).slug);
  return m ? { title: `${m.title} : ce que l’IA change dans le métier`, description: m.summary, alternates: { canonical: `/observatoire/metiers/${m.slug}/` } } : {};
}

export default async function FicheMetier({ params }: Props) {
  const d = getMetier((await params).slug);
  if (!d) notFound();
  const blocks = [
    { title: "Tâches que l'IA transforme", items: d.exposed, dot: 'bg-blue' },
    { title: 'Tâches qui restent humaines', items: d.preserved, dot: 'bg-ink' },
    { title: 'Compétences à développer', items: d.skills, dot: 'bg-blue' },
    { title: 'Passerelles possibles', items: d.bridges, dot: 'bg-ink' },
  ];
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap section-y sm:py-16">
          <Link href="/observatoire/metiers/" className="text-sm text-ink-2 hover:text-ink">← Observatoire · Toutes les fiches métier</Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-sm text-ink-2">{d.family}</span>
            <ExposureBadge level={d.exposure} />
          </div>
          <h1 className="mt-4 t-h1">{d.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">{d.summary}</p>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.title} className="rule-top">
              <h2 className="text-xl">{b.title}</h2>
              <ul className="mt-5 space-y-3">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3 text-ink-2"><span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${b.dot}`} />{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <aside className="mt-10 border-l-2 border-blue pl-5 text-[14px] leading-relaxed text-ink-2">
          <p className="font-medium text-ink">Nature et limites de cette fiche</p>
          <p className="mt-1">Analyse éditoriale indicative, rédigée par la rédaction d&apos;{site.name} à partir de l&apos;état des outils fin 2026. Le niveau d&apos;exposition porte sur les tâches et ne prédit pas la disparition du métier. Elle n&apos;a pas encore été relue par des professionnels du métier ; vos retours sont bienvenus. <Link href="/methodologie/" className="underline underline-offset-2">Méthodologie</Link></p>
        </aside>
      </section>

      <CtaBand
        title="Et dans votre poste, concrètement ?"
        text="Le diagnostic individuel part de votre propre semaine de travail pour repérer les activités qui pourraient évoluer et les compétences à renforcer."
        href="/evaluer-mon-metier/#diagnostic"
        cta="Évaluer mon métier"
        secondaryHref="/academie/reconversion/"
        secondaryLabel="Anticiper une reconversion"
      />
    </>
  );
}
