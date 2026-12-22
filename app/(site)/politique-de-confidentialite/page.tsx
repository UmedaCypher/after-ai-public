import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Politique de confidentialité',
  description: 'Les données que l’Institut 1801 collecte, pourquoi, combien de temps elles sont gardées et comment exercer vos droits (RGPD).',
  path: '/politique-de-confidentialite/',
});

function Todo({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-blue-soft px-1.5 py-0.5 font-mono text-[13px] text-blue-deep">À compléter : {children}</span>;
}

export default function Confidentialite() {
  return (
    <section className="wrap pl-legal py-16 sm:py-24"><div>
      <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />Informations</p>
      <h1 className="mt-6 text-4xl sm:text-5xl">Politique de confidentialité</h1>
      <p className="mt-6 border-l-2 border-blue pl-5 text-[15px] leading-relaxed text-ink-2">
        {site.name} est en phase de lancement et sa structure juridique n&apos;est pas encore arrêtée. Les mentions signalées « À compléter » seront renseignées avant l&apos;ouverture au public.
      </p>
      <div className="prose-aa mt-10">
        <h2>Responsable du traitement</h2>
        <p><Todo>identité du responsable du traitement (personne physique ou morale), adresse et moyen de contact dédié aux données personnelles</Todo></p>

        <h2>Données collectées et finalités</h2>
        <h3>Formulaire de contact et demandes d&apos;étude</h3>
        <p>Prénom et nom, adresse e-mail, organisation, fonction, type d&apos;organisation, sujet et message. Pour une demande d&apos;étude, s&apos;y ajoutent le périmètre, le sujet, le territoire, l&apos;échéance et le budget indiqués. Ces données servent uniquement à répondre à votre demande et à en assurer le suivi.</p>
        <p>Base légale : l&apos;intérêt légitime d&apos;{site.name} à répondre aux personnes qui le sollicitent, et, le cas échéant, des mesures précontractuelles prises à votre demande.</p>
        <h3>Inscription aux publications</h3>
        <p>Adresse e-mail et, sur certaines pages, votre profil (salarié, entreprise…). Elle sert à vous informer des nouvelles publications et de l&apos;ouverture de nouveaux services. Base légale : votre consentement, que vous pouvez retirer à tout moment.</p>
        <h3>Diagnostic individuel</h3>
        <p>Les réponses au diagnostic (heures par semaine, répartition des tâches, réponses aux questions, métier choisi) et le résultat calculé sont enregistrés. Sans compte, ils sont anonymes : aucune adresse, aucun nom, aucun identifiant ne leur est associé. Ils servent à produire des statistiques par métier pour l&apos;Observatoire, publiées uniquement à partir de dix réponses par métier. Avec un compte, le diagnostic est aussi rattaché à votre compte pour que vous le retrouviez ; vous pouvez le supprimer.</p>
        <h3>Compte personnel</h3>
        <p>Adresse e-mail, et si vous les indiquez : nom, organisation, fonction. Le compte sert à vous connecter (lien envoyé par e-mail, sans mot de passe), à retrouver vos formations, votre progression, vos attestations et vos diagnostics. Base légale : l&apos;exécution du service que vous demandez.</p>
        <h3>Parcours de l&apos;Académie</h3>
        <p>Sans compte, votre progression et le nom saisi sur l&apos;attestation restent dans votre navigateur (stockage local). Avec un compte, la progression, les scores aux quiz et les attestations sont enregistrés dans votre compte. Une attestation rendue « vérifiable » peut être consultée par toute personne qui en connaît le code : elle affiche votre nom, le parcours et la date.</p>
        <h3>Espace organisation</h3>
        <p>Si vous rejoignez l&apos;espace d&apos;une organisation (employeur, collectivité), ses responsables voient votre nom, votre fonction et votre progression dans les formations, mais pas vos diagnostics. Vous en êtes informé au moment d&apos;accepter l&apos;invitation.</p>
        <h3>Inscriptions aux événements et contributions à l&apos;Observatoire</h3>
        <p>Nom, adresse e-mail et, pour une contribution, votre message et les informations que vous choisissez de donner. Elles servent à organiser l&apos;événement ou à traiter votre contribution, qui n&apos;est publiée qu&apos;avec votre accord.</p>
        <h3>Mesure d&apos;audience et cookies</h3>
        <p>Le site n&apos;utilise à ce jour ni cookie publicitaire, ni outil de mesure d&apos;audience.</p>

        <h2>Destinataires et hébergement</h2>
        <p>Les données ne sont ni vendues ni cédées. Elles sont accessibles uniquement à la personne chargée de répondre aux demandes. Elles sont hébergées par Cloudflare (base de données Cloudflare D1) et par Supabase (base de données et comptes), qui agissent en qualité de sous-traitants. <Todo>préciser la région d&apos;hébergement retenue pour Supabase</Todo> Cloudflare et Supabase étant des sociétés américaines, des transferts hors de l&apos;Union européenne peuvent avoir lieu ; ils sont encadrés par les garanties prévues par ces prestataires. <Todo>vérifier et préciser la localisation des données et les garanties applicables</Todo></p>

        <h2>Durée de conservation</h2>
        <p>Demandes de contact : <Todo>durée à arrêter (la CNIL retient en général trois ans après le dernier contact pour un prospect)</Todo>. Inscriptions aux publications : jusqu&apos;à votre désinscription. Compte : jusqu&apos;à sa suppression <Todo>durée d&apos;inactivité au-delà de laquelle un compte est supprimé</Todo>.</p>

        <h2>Vos droits</h2>
        <p>Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation et d&apos;opposition, ainsi que du droit de retirer votre consentement à tout moment. Pour les exercer : <Todo>adresse de contact dédiée</Todo>. En attendant, vous pouvez utiliser le <Link href="/contact/">formulaire de contact</Link>.</p>
        <p>Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr).</p>
      </div>
    </div><Planche sujet="prive" />
    </section>
  );
}
