import type { Metadata } from 'next';
import { PageHero } from '@/components/ui';
import { ContactForm } from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Contact', description: 'Contactez After ai : entreprises, reconversion, partenariats.' };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Parlons-en." lead="Une question, un projet d'entreprise, une envie de vous reconvertir ? Nous répondons sous 48 heures ouvrées." />
      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <ContactForm />
          <aside className="space-y-5 text-sm">
            <div className="card">
              <h2 className="font-sans text-base font-semibold">Entreprises</h2>
              <p className="mt-2 text-ink-soft">Premier échange de 20 minutes offert pour identifier vos priorités.</p>
            </div>
            <div className="card">
              <h2 className="font-sans text-base font-semibold">Par e-mail</h2>
              <p className="mt-2 text-ink-soft">{site.email}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
