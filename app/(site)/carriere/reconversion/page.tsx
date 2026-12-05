import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero } from '@/components/ui';

export const metadata: Metadata = {
  title: "Se reconvertir à l'ère de l'IA",
  description: "Métiers qui recrutent, passerelles, financements et accompagnement pour changer de voie à l'ère de l'IA.",
};

const etapes = [
  { t: 'Faire le point', x: 'Vos compétences, ce que vous aimez, ce que l’IA change dans votre métier actuel.' },
  { t: 'Explorer les pistes', x: 'Les métiers qui recrutent et les passerelles réalistes depuis votre parcours.' },
  { t: 'Construire le plan', x: 'La formation adaptée, son financement (CPF, Pro-A, France Travail) et le calendrier.' },
  { t: 'Passer à l’action', x: 'Candidatures, réseau, entretiens : un suivi jusqu’au nouveau poste.' },
];
const financements = [
  { t: 'CPF', x: 'Vos droits à la formation, utilisables pour une formation certifiante.' },
  { t: 'Pro-A', x: 'Reconversion ou promotion par alternance, en restant salarié.' },
  { t: 'France Travail', x: 'Aides à la formation pour les demandeurs d’emploi, selon votre projet.' },
  { t: 'Projet de transition professionnelle', x: 'Pour un salarié qui veut changer de métier, avec maintien de la rémunération sous conditions.' },
];

export default function Reconversion() {
  return (
    <>
      <PageHero label="Carrière · Reconversion" title="Changer de voie, avec un plan et quelqu'un à vos côtés."
        lead="L'IA ferme certaines portes et en ouvre d'autres. Nous vous aidons à trouver la vôtre, à la financer et à la franchir.">
        <Link href="/contact/?sujet=reconversion" className="btn-primary">Parler à un conseiller</Link>
        <Link href="/carriere/diagnostic/" className="btn-secondary">Commencer par le diagnostic</Link>
      </PageHero>

      <section className="wrap section-y">
        <h2 className="t-h2">Le parcours reconversion</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {etapes.map((e, i) => (
            <li key={e.t}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">{i + 1}</span>
              <h3 className="mt-4 text-xl">{e.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{e.x}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-2">
          <div>
            <p className="label-mono">Financer sa reconversion</p>
            <h2 className="mt-4 text-3xl">Les principaux dispositifs</h2>
            <p className="mt-4 text-ink-2">Les conditions évoluent : nous vous aidons à vérifier votre éligibilité et à monter le dossier.</p>
            <Link href="/actualites/financer-sa-formation-ia/" className="mt-6 inline-block text-sm font-semibold text-ink hover:underline">Lire notre guide du financement →</Link>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {financements.map((f) => (
              <div key={f.t} className="card">
                <dt className="font-semibold">{f.t}</dt>
                <dd className="mt-2 text-sm text-ink-2">{f.x}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="card grid gap-8 !p-8 sm:!p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="chip">Accompagnement</span>
            <h2 className="mt-4 text-3xl">Parcours reconversion After ai</h2>
            <p className="mt-3 max-w-2xl text-ink-2">Bilan d&apos;orientation, plan de formation personnalisé, 3 à 5 séances de coaching individuel et aide au montage du financement.</p>
          </div>
          <div className="lg:text-right">
            <p className="text-sm text-ink-2">À partir de</p>
            <p className="text-4xl font-semibold tracking-tight">490 €</p>
            <Link href="/contact/?sujet=reconversion" className="btn-primary mt-4">Prendre rendez-vous</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Pas encore sûr de vouloir changer ?" text="Commencez par comprendre ce que l'IA change vraiment dans votre métier actuel."
        href="/carriere/diagnostic/" label="Faire le diagnostic" />
    </>
  );
}
