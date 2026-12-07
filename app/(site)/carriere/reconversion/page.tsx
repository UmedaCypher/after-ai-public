import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero } from '@/components/ui';

export const metadata: Metadata = {
  title: "Se reconvertir à l'ère de l'IA",
  description: "Les métiers moins exposés à l'IA, les passerelles depuis le vôtre et les financements pour changer de voie.",
};

const etapes = [
  { t: 'Faire le point', x: 'Vos compétences, ce que vous aimez, ce que l’IA change dans votre métier actuel.' },
  { t: 'Explorer les pistes', x: 'Les métiers qui recrutent et les passerelles réalistes depuis votre parcours.' },
  { t: 'Construire le plan', x: 'La formation adaptée, son financement (CPF, Pro-A, France Travail) et le calendrier.' },
  { t: 'Passer à l’action', x: 'Les démarches, étape par étape, jusqu’au nouveau poste.' },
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
      <PageHero label="Carrière · Reconversion" title="Les métiers moins exposés à l'IA, et le chemin pour y aller."
        lead="L'IA ferme certaines portes et en ouvre d'autres. Trouvez les passerelles depuis votre métier, les formations utiles et leur financement.">
        <Link href="/carriere/diagnostic/#diagnostic" className="btn-primary">Commencer par le diagnostic</Link>
        <a href="#financements" className="btn-secondary">Voir les financements</a>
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

      <section id="financements" className="scroll-mt-24 border-y border-line bg-ground-alt">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-2">
          <div>
            <p className="label-mono">Financer sa reconversion</p>
            <h2 className="mt-4 text-3xl">Les principaux dispositifs</h2>
            <p className="mt-4 text-ink-2">Les conditions évoluent : vérifiez toujours votre éligibilité auprès de l'organisme concerné.</p>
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
            <span className="chip">After ai+</span>
            <h2 className="mt-4 text-3xl">Vos passerelles en détail</h2>
            <p className="mt-3 max-w-2xl text-ink-2">Pour votre métier : les passerelles réalistes, les formations utiles et les dispositifs de financement, réunis dans votre plan personnel.</p>
          </div>
          <div className="lg:text-right">
            <p className="text-sm text-ink-2">Inclus dans l&apos;abonnement</p>
            <p className="text-4xl font-semibold tracking-tight">14 € <span className="text-lg font-normal text-ink-2">/ mois</span></p>
            <Link href="/contact/?sujet=abonnement" className="btn-primary mt-4">Être prévenu du lancement</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Pas encore sûr de vouloir changer ?" text="Commencez par comprendre ce que l'IA change vraiment dans votre métier actuel."
        href="/carriere/diagnostic/" label="Faire le diagnostic" />
    </>
  );
}
