import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mentions légales' };

export default function MentionsLegales() {
  return (
    <section className="container-page max-w-3xl py-16">
      <h1 className="text-4xl">Mentions légales</h1>
      <div className="prose-aa mt-8">
        <p>Site en cours de construction. Les mentions légales complètes (éditeur, hébergeur, directeur de la publication, données personnelles) seront publiées avant l&apos;ouverture au public.</p>
        <p><strong>Hébergement :</strong> Cloudflare, Inc.</p>
        <p><strong>Données personnelles :</strong> le diagnostic métier fonctionne dans votre navigateur ; aucune réponse n&apos;est enregistrée.</p>
      </div>
    </section>
  );
}
