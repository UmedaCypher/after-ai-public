import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Anticiper une reconversion professionnelle avec l’IA',
  description: 'Reconversion professionnelle et intelligence artificielle : les étapes pour faire le point, explorer des pistes et financer une formation (CPF, Pro-A, France Travail, PTP).',
  alternates: { canonical: '/academie/reconversion/' },
};

const etapes = [
  { t: 'Faire le point', x: 'Vos compétences, ce que vous aimez, ce que l’IA change dans votre métier actuel.' },
  { t: 'Explorer les pistes', x: 'Les métiers qui recrutent et les passerelles réalistes depuis votre parcours.' },
  { t: 'Construire le plan', x: 'La formation adaptée, son financement (CPF, Pro-A, France Travail) et le calendrier.' },
  { t: 'Passer à l’action', x: 'Les démarches auprès des organismes compétents, et l’appui d’un conseiller en évolution professionnelle (CEP), gratuit.' },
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
      <PageHero label="Académie · Ressource gratuite" title="Anticiper une éventuelle reconversion."
        lead="Une reconversion se prépare. Voici les étapes pour faire le point sur votre métier, explorer des pistes réalistes et connaître les dispositifs de financement.">
        <Link href="/evaluer-mon-metier/#diagnostic" className="btn-primary">Commencer par évaluer mon métier</Link>
        <a href="#financements" className="btn-secondary">Voir les financements</a>
      </PageHero>

      <section className="wrap section-y">
        <h2 className="t-h2">Le parcours reconversion</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {etapes.map((e, i) => (
            <li key={e.t} className="rule-top">
              <span className="font-mono text-[12.5px] text-blue">Étape {i + 1}</span>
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
            <Link href="/publications/financer-sa-formation-ia/" className="mt-6 inline-block text-sm font-semibold text-ink hover:underline">Lire notre guide du financement →</Link>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {financements.map((f) => (
              <div key={f.t} className="rule-top">
                <dt className="font-semibold">{f.t}</dt>
                <dd className="mt-2 text-sm text-ink-2">{f.x}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="grid gap-8 border-t border-ink pt-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="text-3xl">Se faire accompagner</h2>
            <p className="mt-3 max-w-2xl text-ink-2">Les ressources de l&apos;Académie aident à préparer la réflexion ; elles ne remplacent pas un accompagnement personnalisé. Le conseil en évolution professionnelle (CEP) est un service public gratuit, ouvert à tous les actifs.</p>
          </div>
          <Link href="/academie/" className="btn-secondary">Retour à l&apos;Académie</Link>
        </div>
      </section>

      <CtaBand title="Pas encore sûr de vouloir changer ?" text="Commencez par comprendre ce que l'IA change vraiment dans votre métier actuel."
        href="/evaluer-mon-metier/#diagnostic" cta="Évaluer mon métier" />
    </>
  );
}
