import type { Metadata } from 'next';
import { CtaBand, PageHero } from '@/components/ui';

export const metadata: Metadata = { title: 'Notre mission', description: "After ai, entreprise à mission : permettre à chacun de s'adapter au plus tôt à l'essor de l'IA." };

const engagements = [
  { t: 'L’essentiel reste gratuit', x: 'Articles, fiches métier et diagnostic simple sont accessibles à tous, sans inscription.' },
  { t: 'Personne n’est laissé de côté', x: 'Des contenus sans jargon pour les publics les moins à l’aise avec le numérique, et un accès facilité pour les publics fragiles.' },
  { t: 'Un ton juste', x: 'Ni catastrophisme, ni enthousiasme marketing : des informations vérifiées et des conseils concrets.' },
  { t: 'Transparence', x: 'Les contenus sponsorisés et les partenariats rémunérés sont toujours signalés.' },
];

export default function APropos() {
  return (
    <>
      <PageHero eyebrow="Notre mission" title="Le travail change vite. Personne ne devrait le subir seul."
        lead="After ai est née d'un constat simple : l'IA transforme les métiers plus vite que les dispositifs de formation et d'orientation. Il n'y aura pas de retour en arrière. Il faut donc aider chacun à s'adapter, au plus tôt." />
      <section className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Entreprise à mission</p>
            <h2 className="mt-4 text-3xl">Nos engagements</h2>
            <p className="mt-4 text-ink-soft">After ai a vocation à devenir une société à mission : ces engagements seront inscrits dans ses statuts et guident déjà nos choix.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {engagements.map((e) => (
              <div key={e.t} className="card">
                <h3 className="font-sans text-base font-semibold">{e.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{e.x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Vous partagez cette conviction ?" text="Organismes de formation, acteurs publics, entreprises : construisons ensemble."
        href="/contact/?sujet=partenariat" label="Devenir partenaire" />
    </>
  );
}
