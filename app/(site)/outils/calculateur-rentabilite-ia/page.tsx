import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumb, ldJson, orgId, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { reperes } from '@/lib/outils/rentabilite';
import { CtaBand, PageHero } from '@/components/ui';
import { CalculateurRentabilite } from '@/components/outils/CalculateurRentabilite';

const path = '/outils/calculateur-rentabilite-ia/';

export const metadata: Metadata = pageMeta({
  title: 'Calculateur de rentabilité de l’IA',
  description: 'Vos licences d’IA sont-elles rentables ? Coût mensuel, temps réellement gagné après relecture, seuil de rentabilité et rendement à 3 et 12 mois. Gratuit.',
  path,
});

const lecture = [
  { t: 'Du temps, pas encore de l’argent', x: 'Le calcul chiffre la valeur du temps libéré. Elle ne devient une économie que si ce temps sert : plus de clients traités, moins d’heures supplémentaires, moins de sous-traitance.' },
  { t: 'Le gain se vérifie', x: 'Chaque réponse de l’IA doit être relue. Sur un travail sensible, la relecture peut absorber l’essentiel du temps gagné : c’est pourquoi elle figure en clair dans le calcul.' },
  { t: 'Le prix de l’outil compte peu', x: 'Au coût horaire moyen français, une licence est remboursée en quelques minutes par jour. Le vrai risque est ailleurs : des licences inutilisées et des usages mal choisis.' },
];

const ld = {
  '@graph': [
    {
      '@type': 'WebApplication', name: 'Calculateur de rentabilité de l’IA', url: `${site.url}${path}`, inLanguage: 'fr-FR',
      applicationCategory: 'BusinessApplication', operatingSystem: 'Navigateur web', isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' }, publisher: { '@id': orgId },
    },
    breadcrumb([['Outils gratuits', '/outils/'], ['Calculateur de rentabilité de l’IA', path]]),
  ],
};

export default function CalculateurPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <PageHero aside={<Planche sujet="calcul" />}
        pillar="business"
        label="Outil gratuit · Business"
        title={<>Vos licences d’IA sont-elles rentables&nbsp;? <span className="text-steel-500">Faites le calcul.</span></>}
        lead="Entrez vos chiffres : le calculateur compare le coût des licences au temps réellement libéré, une fois la relecture déduite. Deux minutes, sans inscription."
      >
        <a href="#calculateur" className="btn-primary">Faire le calcul</a>
        <Link href="/actualites/rentabilite-ia-entreprise-calcul/" className="btn-secondary">Lire la méthode</Link>
      </PageHero>

      <section id="calculateur" className="wrap section-y scroll-mt-24">
        <CalculateurRentabilite />
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <p className="label-mono">Bien lire le résultat</p>
          <h2 className="t-h2 mt-5 max-w-3xl">Trois choses que le chiffre ne dit pas seul.</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {lecture.map((l, i) => (
              <div key={l.t} className="card">
                <span className="font-mono text-[12.5px] text-blue">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{l.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{l.x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="label-mono">Sources</p>
            <h2 className="t-h2 mt-5">D’où viennent les valeurs par défaut.</h2>
            <p className="mt-5 max-w-md text-ink-2">Chaque valeur se modifie. Celles qui ne viennent pas d’une source publique sont présentées comme des hypothèses.</p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {reperes.map((r) => (
              <div key={r.k} className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr]">
                <dt className="font-mono text-[12.5px] text-muted sm:pt-0.5">{r.k}</dt>
                <dd className="text-[15px] leading-relaxed text-ink-2">
                  {r.t}{' '}
                  {'url' in r && r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">Source</a>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand tone="blue"
        title={<>Quelles tâches, chez vous, valent vraiment d’être confiées à l’IA&nbsp;?</>}
        text="Le diagnostic Business mesure le temps gagné tâche par tâche, avec vos équipes, et chiffre un plan de mise en place."
        href="/contact/?sujet=diagnostic" label="Demander un appel de 20 minutes"
        secondaryHref="/business/#offres" secondaryLabel="Voir l’offre" />
    </>
  );
}
