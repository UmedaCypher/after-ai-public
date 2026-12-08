import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact — Échangeons sur l’avenir du travail',
  description: `Entreprises, branches, OPCO, collectivités, acteurs de l’emploi, chercheurs : contactez ${site.name} pour un projet pilote, un diagnostic, une étude ou un partenariat.`,
  alternates: { canonical: '/contact/' },
};

const reperes = [
  { t: 'Projet pilote', x: 'Diagnostic des transformations professionnelles pour une entreprise, une branche ou un territoire.', href: '/diagnostic-transformations/' },
  { t: 'Partenariats et Observatoire', x: 'Études, contributions, retours de terrain, actions de sensibilisation.', href: '/observatoire/' },
  { t: 'Particuliers', x: 'Pour une première lecture de votre métier, le diagnostic individuel est gratuit et immédiat.', href: '/evaluer-mon-metier/' },
];

export default function Contact() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pb-14 pt-16 sm:pt-24">
          <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />Contact</p>
          <h1 className="t-h1 mt-6 max-w-4xl">Échangeons sur l&apos;avenir du travail.</h1>
          <div className="t-lead measure mt-7 text-ink-2">
            <p>Vous souhaitez anticiper les transformations de vos métiers, accompagner vos collaborateurs, développer un projet territorial ou contribuer aux réflexions sur l&apos;avenir du travail ?</p>
            <p className="mt-4">{site.name} souhaite échanger avec les organisations qui partagent ces enjeux.</p>
          </div>
        </div>
      </section>
      <section className="wrap section-y">
        <div className="grid gap-16 lg:grid-cols-[1fr_340px]">
          <ContactForm />
          <aside className="space-y-8">
            {reperes.map((r) => (
              <div key={r.t} className="rule-top">
                <h2 className="text-lg font-semibold tracking-tight">{r.t}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{r.x}</p>
                <Link href={r.href} className="link mt-3 inline-block text-[14px]">En savoir plus</Link>
              </div>
            ))}
            {site.email && (
              <div className="rule-top">
                <h2 className="text-lg font-semibold tracking-tight">Par e-mail</h2>
                <p className="mt-2 text-[15px] text-ink-2">{site.email}</p>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
