import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { CtaBand, PageHero, SectionHead } from '@/components/ui';
import { LignesGrid } from '@/components/offres';
import { emblemes } from '@/components/Embleme';

export const metadata: Metadata = pageMeta({
  title: 'À propos de l’Institut 1801',
  description: 'L’Institut 1801 aide salariés, entreprises et territoires à comprendre l’IA, à s’y préparer et à agir : notre mission, nos engagements, nos quatre pôles.',
  path: '/a-propos/',
});

const engagements = [
  { t: 'L’essentiel reste gratuit', x: 'Actualités, fiches métier et diagnostic simple sont accessibles à tous, sans inscription.' },
  { t: 'Personne n’est laissé de côté', x: 'Des contenus sans jargon pour les publics les moins à l’aise avec le numérique, et un accès facilité pour les publics fragiles.' },
  { t: 'Un ton juste', x: 'Ni catastrophisme, ni enthousiasme marketing : des informations vérifiées et des conseils concrets.' },
  { t: 'Transparence', x: 'Les contenus sponsorisés et les partenariats rémunérés sont toujours signalés.' },
];

export default function APropos() {
  return (
    <>
      <PageHero aside={<Planche sujet="reseau" />} label="Notre mission" title="Le travail change vite. Personne ne devrait le subir seul."
        lead="L’Institut 1801 est né d'un constat simple : l'IA transforme les métiers plus vite que les dispositifs de formation et d'orientation. Il n'y aura pas de retour en arrière. Il faut donc aider chacun à s'adapter, au plus tôt." />
      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="label-mono">Nos principes</p>
            <h2 className="mt-4 text-3xl">Nos engagements</h2>
            <p className="mt-4 text-ink-2">L’Institut 1801 est un projet en phase de lancement. Ces engagements guident déjà nos choix, quelle que soit l&apos;offre.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {engagements.map((e) => (
              <div key={e.t} className="card">
                <h3 className="font-sans text-base font-semibold">{e.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-2">{e.x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead label="Ce que nous faisons" title={<>Connaissance, préparation, action. <span className="text-steel-500">Quatre offres, un même but.</span></>} />
          <div className="mt-16"><LignesGrid colored emblems={emblemes} /></div>
        </div>
      </section>
      <section id="pourquoi-1801" className="scroll-mt-24 border-t border-line">
        <div className="wrap py-16 md:py-20">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <p className="label-mono">Pourquoi 1801</p>
            <p className="max-w-2xl text-ink-2">
              En 1801, à Lyon, le métier à tisser Jacquard, piloté par des cartes perforées, change pour toujours le travail des tisserands. Chaque époque a sa révolution du travail. La nôtre s’appelle l’IA.
            </p>
          </div>
        </div>
      </section>
      <CtaBand title="Vous partagez cette conviction ?" text="Organismes de formation, acteurs publics, entreprises : construisons ensemble."
        href="/contact/?sujet=partenariat" label="Devenir partenaire" />
    </>
  );
}
