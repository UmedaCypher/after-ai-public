import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: `Quelles données ${site.name} collecte, pourquoi, combien de temps et comment exercer vos droits.`,
  alternates: { canonical: '/politique-de-confidentialite/' },
};

function Todo({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-blue-soft px-1.5 py-0.5 font-mono text-[13px] text-blue-deep">À compléter : {children}</span>;
}

export default function Confidentialite() {
  return (
    <section className="wrap max-w-3xl py-16 sm:py-24">
      <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />Informations</p>
      <h1 className="mt-6 text-4xl sm:text-5xl">Politique de confidentialité</h1>
      <p className="mt-6 border-l-2 border-blue pl-5 text-[15px] leading-relaxed text-ink-2">
        {site.name} est en phase de lancement et sa structure juridique n&apos;est pas encore arrêtée. Les mentions signalées « À compléter » seront renseignées avant l&apos;ouverture au public.
      </p>
      <div className="prose-aa mt-10">
        <h2>Responsable du traitement</h2>
        <p><Todo>identité du responsable du traitement (personne physique ou morale), adresse et moyen de contact dédié aux données personnelles</Todo></p>

        <h2>Données collectées et finalités</h2>
        <h3>Formulaire de contact</h3>
        <p>Prénom et nom, adresse e-mail, organisation, fonction, type d&apos;organisation, sujet et message. Ces données servent uniquement à répondre à votre demande et à en assurer le suivi.</p>
        <p>Base légale : l&apos;intérêt légitime d&apos;{site.name} à répondre aux personnes qui le sollicitent, et, le cas échéant, des mesures précontractuelles prises à votre demande.</p>
        <h3>Inscription aux publications</h3>
        <p>Adresse e-mail et, sur certaines pages, votre profil (salarié, entreprise…). Elle sert à vous informer des nouvelles publications et de l&apos;ouverture de nouveaux services. Base légale : votre consentement, que vous pouvez retirer à tout moment.</p>
        <h3>Diagnostic individuel</h3>
        <p>Le diagnostic « Évaluer mon métier » fonctionne entièrement dans votre navigateur. Vos réponses ne sont ni transmises ni enregistrées par {site.name}.</p>
        <h3>Parcours de l&apos;Académie</h3>
        <p>Votre progression et le nom saisi sur l&apos;attestation sont conservés uniquement dans votre navigateur (stockage local). Ils ne sont pas transmis à {site.name}. Vous pouvez les effacer en vidant les données du site dans votre navigateur.</p>
        <h3>Mesure d&apos;audience et cookies</h3>
        <p>Le site n&apos;utilise à ce jour ni cookie publicitaire, ni outil de mesure d&apos;audience.</p>

        <h2>Destinataires et hébergement</h2>
        <p>Les données ne sont ni vendues ni cédées. Elles sont accessibles uniquement à la personne chargée de répondre aux demandes. Elles sont hébergées par Cloudflare (base de données Cloudflare D1), qui agit en qualité de sous-traitant. Cloudflare étant une société américaine, des transferts hors de l&apos;Union européenne peuvent avoir lieu ; ils sont encadrés par les garanties prévues par Cloudflare. <Todo>vérifier et préciser la localisation des données et les garanties applicables</Todo></p>

        <h2>Durée de conservation</h2>
        <p>Demandes de contact : <Todo>durée à arrêter (la CNIL retient en général trois ans après le dernier contact pour un prospect)</Todo>. Inscriptions aux publications : jusqu&apos;à votre désinscription.</p>

        <h2>Vos droits</h2>
        <p>Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation et d&apos;opposition, ainsi que du droit de retirer votre consentement à tout moment. Pour les exercer : <Todo>adresse de contact dédiée</Todo>. En attendant, vous pouvez utiliser le <Link href="/contact/">formulaire de contact</Link>.</p>
        <p>Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr).</p>
      </div>
    </section>
  );
}
