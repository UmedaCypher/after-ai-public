import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui';
import { CpfDirectory, type Formation } from '@/components/CpfDirectory';

export const metadata: Metadata = {
  title: 'Annuaire des formations IA éligibles au CPF',
  description: "Comparez les formations à l'IA éligibles au CPF par métier, niveau et prix.",
};

// Données de démonstration : à remplacer par l'annuaire réel (Payload).
const formations: Formation[] = [
  { title: 'Utiliser l’IA générative en entreprise', org: 'Organisme exemple A', level: 'Débutant', metier: 'Tous métiers', duration: '14 h', price: 890, mode: 'À distance' },
  { title: 'IA et métiers de la comptabilité', org: 'Organisme exemple B', level: 'Intermédiaire', metier: 'Finance et gestion', duration: '21 h', price: 1490, mode: 'Mixte' },
  { title: 'Prompt engineering pour les assistants', org: 'Organisme exemple C', level: 'Débutant', metier: 'Support et administration', duration: '7 h', price: 490, mode: 'À distance' },
  { title: 'Automatiser le marketing avec l’IA', org: 'Organisme exemple D', level: 'Intermédiaire', metier: 'Marketing', duration: '28 h', price: 1990, mode: 'À distance' },
  { title: 'Relation client augmentée par l’IA', org: 'Organisme exemple E', level: 'Intermédiaire', metier: 'Relation client', duration: '14 h', price: 1190, mode: 'Présentiel' },
  { title: 'Post-édition de traduction automatique', org: 'Organisme exemple F', level: 'Avancé', metier: 'Langues', duration: '35 h', price: 2400, mode: 'À distance' },
];

export default function FormationsCpf() {
  return (
    <>
      <PageHero eyebrow="Annuaire des formations CPF" title="Trouvez la formation IA financée par votre CPF."
        lead="Nous sélectionnons et comparons les formations à l'IA proposées par des organismes certifiés. Gratuit pour vous, sans engagement." />
      <section className="container-page py-12">
        <div role="note" className="mb-8 rounded-xl border border-dashed border-sun bg-sun-soft/50 px-5 py-4 text-sm">
          <strong>Aperçu.</strong> Les formations ci-dessous sont des exemples fictifs pour montrer le fonctionnement de l&apos;annuaire, qui ouvrira prochainement.
        </div>
        <CpfDirectory formations={formations} />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <div className="card">
            <h2 className="text-xl">Comment nous sélectionnons</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">Organisme certifié Qualiopi, formation inscrite à un répertoire national, programme orienté métier, avis vérifiés. Les formations mises en avant contre rémunération seront toujours signalées.</p>
          </div>
          <div className="card">
            <h2 className="text-xl">Vous êtes un organisme de formation ?</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">Référencez vos formations IA auprès d&apos;un public qualifié de salariés et de personnes en reconversion.</p>
            <Link href="/contact/?sujet=organisme" className="mt-4 inline-block text-sm font-semibold text-forest hover:underline">Nous contacter →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
