import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Mentions légales',
  description: 'Mentions légales du site institut1801.fr : éditeur, hébergement, propriété intellectuelle et crédits.',
  path: '/mentions-legales/',
});

export default function MentionsLegales() {
  return (
    <section className="wrap pl-legal py-16 sm:py-24"><div>
      <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />Informations</p>
      <h1 className="mt-6 text-4xl sm:text-5xl">Mentions légales</h1>
      <div className="prose-aa mt-10">
        <h2>Éditeur du site</h2>
        <p>Ce site est édité par Quentin Mahé, sous le nom {site.name}.</p>
        <p>E-mail : <a href={`mailto:${site.email}`}>{site.email}</a><br />Téléphone : <a href={`tel:+33${site.telephone.replace(/\s/g, '').slice(1)}`}>{site.telephone}</a></p>
        <h2>Directeur de la publication</h2>
        <p>Quentin Mahé.</p>
        <h2>Hébergement</h2>
        <p>Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.</p>
        <h2>Propriété intellectuelle</h2>
        <p>Les textes, illustrations et éléments graphiques du site sont la propriété de leur éditeur, sauf mention contraire. Les publications citées appartiennent à leurs auteurs respectifs.</p>
        <h2>Données personnelles</h2>
        <p>Voir la <Link href="/politique-de-confidentialite/">politique de confidentialité</Link>.</p>
      </div>
    </div><Planche sujet="dossier" />
    </section>
  );
}
