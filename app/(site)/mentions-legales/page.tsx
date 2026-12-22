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

function Todo({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-blue-soft px-1.5 py-0.5 font-mono text-[13px] text-blue-deep">À compléter : {children}</span>;
}

export default function MentionsLegales() {
  return (
    <section className="wrap pl-legal py-16 sm:py-24"><div>
      <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />Informations</p>
      <h1 className="mt-6 text-4xl sm:text-5xl">Mentions légales</h1>
      <p className="mt-6 border-l-2 border-blue pl-5 text-[15px] leading-relaxed text-ink-2">
        {site.name} est une initiative en phase de lancement. Sa structure juridique n&apos;est pas encore arrêtée : les informations ci-dessous marquées « À compléter » seront renseignées avant l&apos;ouverture du site au public.
      </p>
      <div className="prose-aa mt-10">
        <h2>Éditeur du site</h2>
        <p><Todo>nom de la personne ou dénomination de la structure, forme juridique, adresse, numéro SIREN ou RNA le cas échéant, capital social le cas échéant</Todo></p>
        <p><Todo>adresse e-mail et, le cas échéant, numéro de téléphone de contact</Todo></p>
        <h2>Directeur de la publication</h2>
        <p><Todo>nom du directeur ou de la directrice de la publication</Todo></p>
        <h2>Hébergement</h2>
        <p>Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis. <Todo>vérifier les coordonnées de l&apos;hébergeur au moment de la mise en ligne</Todo></p>
        <h2>Propriété intellectuelle</h2>
        <p>Les textes, illustrations et éléments graphiques du site sont la propriété de leur éditeur, sauf mention contraire. Les publications citées appartiennent à leurs auteurs respectifs.</p>
        <h2>Données personnelles</h2>
        <p>Voir la <Link href="/politique-de-confidentialite/">politique de confidentialité</Link>.</p>
      </div>
    </div><Planche sujet="dossier" />
    </section>
  );
}
