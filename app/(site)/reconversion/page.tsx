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
      <PageHero eyebrow="Se reconvertir" title="Changer de voie, avec un plan et quelqu'un à vos côtés."
        lead="L'IA ferme certaines portes et en ouvre d'autres. Nous vous aidons à trouver la vôtre, à la financer et à la franchir.">
        <Link href="/contact/?sujet=reconversion" className="btn-accent">Parler à un conseiller</Link>
        <Link href="/mon-metier/" className="btn-ghost">Commencer par le diagnostic</Link>
      </PageHero>

      <section className="container-page py-16">
        <h2 className="text-3xl sm:text-4xl">Le parcours reconversion</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {etapes.map((e, i) => (
            <li key={e.t}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest font-display text-paper">{i + 1}</span>
              <h3 className="mt-4 text-xl">{e.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{e.x}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line/70 bg-white/50">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Financer sa reconversion</p>
            <h2 className="mt-4 text-3xl">Les principaux dispositifs</h2>
            <p className="mt-4 text-ink-soft">Les conditions évoluent : nous vous aidons à vérifier votre éligibilité et à monter le dossier.</p>
            <Link href="/articles/financer-sa-formation-ia/" className="mt-6 inline-block text-sm font-semibold text-forest hover:underline">Lire notre guide du financement →</Link>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {financements.map((f) => (
              <div key={f.t} className="card">
                <dt className="font-semibold">{f.t}</dt>
                <dd className="mt-2 text-sm text-ink-soft">{f.x}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="card grid gap-8 !p-8 sm:!p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="tag">Accompagnement</span>
            <h2 className="mt-4 text-3xl">Parcours reconversion After ai</h2>
            <p className="mt-3 max-w-2xl text-ink-soft">Bilan d&apos;orientation, plan de formation personnalisé, 3 à 5 séances de coaching individuel et aide au montage du financement.</p>
          </div>
          <div className="lg:text-right">
            <p className="text-sm text-ink-soft">À partir de</p>
            <p className="font-display text-4xl">490 €</p>
            <Link href="/contact/?sujet=reconversion" className="btn-primary mt-4">Prendre rendez-vous</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Pas encore sûr de vouloir changer ?" text="Commencez par comprendre ce que l'IA change vraiment dans votre métier actuel."
        href="/mon-metier/" label="Faire le diagnostic" />
    </>
  );
}
