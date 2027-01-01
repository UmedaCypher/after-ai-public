import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { PageHero } from '@/components/ui';
import { ContactForm } from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Contact',
  description: 'Contactez l’Institut 1801 : diagnostic d’entreprise, étude sur mesure, programme territorial, formation, partenariat ou presse.',
  path: '/contact/',
});

export default function Contact() {
  return (
    <>
      <PageHero aside={<Planche sujet="contact" />} label="Contact" title="Parlons-en." lead="Un projet d'entreprise, une étude, un programme pour votre territoire ou une simple question : écrivez-nous, nous revenons vers vous rapidement." />
      <section className="wrap section-y">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <ContactForm />
          <aside className="space-y-5 text-sm">
            <div className="card">
              <h2 className="font-sans text-base font-semibold">Entreprises</h2>
              <p className="mt-2 text-ink-2">Un premier échange de 20 minutes, sans engagement, pour cerner vos priorités.</p>
            </div>
            <div className="card">
              <h2 className="font-sans text-base font-semibold">Collectivités et institutions</h2>
              <p className="mt-2 text-ink-2">Un rendez-vous exploratoire pour imaginer un programme adapté à votre territoire.</p>
            </div>
            {site.email && (
              <div className="card">
                <h2 className="font-sans text-base font-semibold">Par e-mail</h2>
                <p className="mt-2 text-ink-2"><a href={`mailto:${site.email}`} className="link">{site.email}</a></p>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
