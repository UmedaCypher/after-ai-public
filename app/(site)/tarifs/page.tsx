import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui';

export const metadata: Metadata = { title: 'Tarifs', description: 'Particuliers : gratuit pour commencer, abonnement pour s’adapter ou se reconvertir. Entreprises : appel gratuit, audit des process, mise en place.' };

const plans = [
  { name: 'Gratuit', price: '0 €', from: false, period: '', text: 'Pour savoir où vous en êtes.', features: ['Diagnostic de votre métier', 'Fiches métier et actualités', 'Le premier module de l’Académie'], cta: 'Tester mon métier', href: '/carriere/diagnostic/#diagnostic', featured: false },
  { name: 'After ai+', price: '14 €', from: false, period: '/ mois', note: 'ou 119 € par an', text: 'Pour s’adapter ou se reconvertir.', features: ['Votre plan d’adaptation complet', 'Tous les modules de l’Académie', 'Passerelles de reconversion détaillées', 'Bibliothèque de prompts par métier', 'Attestation de suivi'], cta: 'Être prévenu du lancement', href: '/contact/?sujet=abonnement', featured: true },
];

const pro = [
  { t: 'Appel découverte', p: 'Gratuit', x: '20 minutes pour cerner vos process et vos priorités.' },
  { t: 'Audit des process', p: 'dès 490 €', x: 'Tâches automatisables, gains estimés et plan d’automatisation chiffré.' },
  { t: 'Mise en place', p: 'sur devis', x: 'Installation des outils retenus et formation de l’équipe.' },
];

export default function Tarifs() {
  return (
    <>
      <PageHero label="Tarifs" title="Gratuit pour commencer. Simple ensuite."
        lead="L'essentiel pour comprendre reste gratuit, c'est notre mission. Les offres payantes financent la plateforme.">
        <a href="#particuliers" className="btn-primary">Particuliers</a>
        <a href="#entreprises" className="btn-secondary">Entreprises</a>
      </PageHero>
      <section id="particuliers" className="wrap section-y scroll-mt-24">
        <p className="label-mono">Particuliers</p>
        <div className="mt-8 grid max-w-4xl gap-5 md:grid-cols-2">
          {plans.map((p) => (
            <div key={p.name} className={`flex flex-col rounded-2xl border p-8 ${p.featured ? 'border-ink bg-ground-dark text-white' : 'border-line bg-white'}`}>
              <div className="flex items-center justify-between">
                <h2 className={`font-sans text-lg font-semibold ${p.featured ? 'text-white' : ''}`}>{p.name}</h2>
                {p.featured && <span className="rounded-full bg-blue px-3 py-1 text-xs font-semibold text-white">Recommandé</span>}
              </div>
              <p className={`mt-2 text-sm ${p.featured ? 'text-steel-300' : 'text-ink-2'}`}>{p.text}</p>
              <p className="mt-6">
                {p.from && <span className="mr-1 text-sm">dès</span>}
                <span className="text-5xl font-semibold tracking-tight">{p.price}</span>
                {p.period && <span className="ml-1 text-sm">{p.period}</span>}
              </p>
              {p.note && <p className="mt-1 text-sm text-steel-300">{p.note}</p>}
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.features.map((f) => <li key={f} className="flex gap-3"><span className="text-blue">✓</span>{f}</li>)}
              </ul>
              <Link href={p.href} className={`mt-8 ${p.featured ? 'btn-inverse' : 'btn-secondary'}`}>{p.cta}</Link>
            </div>
          ))}
        </div>
        </section>

      <section id="entreprises" className="scroll-mt-24 border-t border-line bg-ground-alt">
        <div className="wrap section-y">
          <p className="label-mono">Entreprises</p>
          <h2 className="t-h2 mt-5">Un appel, un audit, une mise en place.</h2>
          <ul className="mt-12 border-t border-line">
            {pro.map((o) => (
              <li key={o.t} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[1fr_2fr_auto] sm:items-baseline sm:gap-8">
                <span className="text-lg font-semibold tracking-tight">{o.t}</span>
                <span className="text-ink-2">{o.x}</span>
                <span className="font-semibold">{o.p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10"><Link href="/entreprises/" className="btn-primary">Voir la démarche</Link></div>
          <p className="mt-8 text-sm text-ink-2">Tarifs indicatifs, susceptibles d&apos;évoluer avant le lancement.</p>
        </div>
      </section>
    </>
  );
}
