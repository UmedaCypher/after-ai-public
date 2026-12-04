import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui';

export const metadata: Metadata = { title: 'Tarifs', description: 'Gratuit pour commencer, abonnement pour apprendre, accompagnement pour se reconvertir.' };

const plans = [
  { name: 'Découverte', price: '0 €', from: false, period: '', text: 'Pour comprendre et faire le point.', features: ['Tous les articles et fiches métier', 'Auto-diagnostic simple', 'Lettre hebdomadaire', '1 parcours d’initiation'], cta: 'Commencer', href: '/mon-metier/', featured: false },
  { name: 'After ai+', price: '14 €', from: false, period: '/ mois', note: 'ou 119 € par an', text: 'Pour apprendre et progresser.', features: ['Tous les parcours de l’Académie', 'Rapport de diagnostic détaillé', 'Bibliothèque de prompts par métier', 'Ateliers mensuels en direct', 'Attestation de suivi'], cta: 'Être prévenu du lancement', href: '/contact/?sujet=abonnement', featured: true },
  { name: 'Reconversion', price: '490 €', from: true, period: '', text: 'Pour changer de voie, accompagné.', features: ['Bilan d’orientation', 'Plan de formation personnalisé', '3 à 5 séances de coaching', 'Aide au montage du financement'], cta: 'Prendre rendez-vous', href: '/contact/?sujet=reconversion', featured: false },
];

export default function Tarifs() {
  return (
    <>
      <PageHero eyebrow="Tarifs particuliers" title="Gratuit pour commencer. Simple ensuite."
        lead="L'essentiel pour comprendre reste gratuit, c'est notre mission. Les offres payantes financent la plateforme." />
      <section className="container-page py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`flex flex-col rounded-2xl border p-8 ${p.featured ? 'border-forest bg-forest text-paper' : 'border-line bg-white/70'}`}>
              <div className="flex items-center justify-between">
                <h2 className={`font-sans text-lg font-semibold ${p.featured ? 'text-paper' : ''}`}>{p.name}</h2>
                {p.featured && <span className="rounded-full bg-sun px-3 py-1 text-xs font-semibold text-white">Recommandé</span>}
              </div>
              <p className={`mt-2 text-sm ${p.featured ? 'text-paper/70' : 'text-ink-soft'}`}>{p.text}</p>
              <p className="mt-6">
                {p.from && <span className="mr-1 text-sm">dès</span>}
                <span className="font-display text-5xl">{p.price}</span>
                {p.period && <span className="ml-1 text-sm">{p.period}</span>}
              </p>
              {p.note && <p className="mt-1 text-sm text-paper/70">{p.note}</p>}
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.features.map((f) => <li key={f} className="flex gap-3"><span className="text-sun">✓</span>{f}</li>)}
              </ul>
              <Link href={p.href} className={`mt-8 ${p.featured ? 'btn-accent' : 'btn-primary'}`}>{p.cta}</Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink-soft">
          Vous êtes une entreprise ? <Link href="/entreprises/#offres" className="font-semibold text-forest underline">Voir les offres entreprises</Link>. Tarifs indicatifs, susceptibles d&apos;évoluer avant le lancement.
        </p>
      </section>
    </>
  );
}
