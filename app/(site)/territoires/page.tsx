import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { CtaBand, PageHero, RuledList, SectionHead, TagList } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Territoires — Intelligence artificielle, emploi et développement local',
  description: `${site.name} propose aux collectivités et aux acteurs locaux d’anticiper ensemble les conséquences de l’intelligence artificielle sur l’emploi, les compétences et le tissu économique.`,
  alternates: { canonical: '/territoires/' },
};

const axes = [
  { t: 'Comprendre les mutations économiques locales', x: 'Lire la structure de l’emploi d’un territoire au regard des transformations liées à l’IA.' },
  { t: 'Identifier les secteurs et métiers susceptibles d’être transformés', x: 'Repérer les activités les plus concernées, à partir des données publiques disponibles.' },
  { t: 'Sensibiliser les populations', x: 'Rendre les enjeux compréhensibles par le plus grand nombre, sans alarmisme.' },
  { t: 'Accompagner les actifs', x: 'Orienter vers les ressources utiles : diagnostic, formation, pistes d’évolution.' },
  { t: 'Adapter les compétences', x: 'Éclairer les besoins de formation avec les acteurs de l’emploi et de la formation.' },
  { t: 'Soutenir les entreprises locales', x: 'Aider les TPE et PME à anticiper les transformations de leurs métiers.' },
  { t: 'Expérimenter des dispositifs territoriaux', x: 'Tester, à petite échelle, des réponses adaptées au territoire, puis en tirer les enseignements.' },
  { t: 'Contribuer aux politiques de l’emploi et de la formation', x: 'Partager analyses et retours d’expérience avec les décideurs publics.' },
];

const publics = [
  'Régions', 'Départements', 'Communes', 'Intercommunalités', 'Agences de développement économique',
  'Acteurs de l’emploi et de l’insertion', 'Missions locales', 'Chambres consulaires', 'Organismes de formation', 'OPCO et branches professionnelles',
];

export default function Territoires() {
  return (
    <>
      <PageHero label={`${site.name} — Territoires`} status="Ouvert aux collaborations"
        title={<>Préparer les territoires <span className="text-steel-500">aux mutations de l&apos;emploi et de l&apos;économie.</span></>}
        lead={<p>{site.name} souhaite accompagner les collectivités et les acteurs locaux dans l&apos;anticipation des conséquences de l&apos;intelligence artificielle sur l&apos;emploi, les compétences et le tissu économique.</p>}>
        <Link href="/contact/?sujet=territoire" className="btn-primary">Construire une collaboration <span aria-hidden="true">→</span></Link>
        <Link href="/diagnostic-transformations/#territorial" className="btn-secondary">Le diagnostic territorial</Link>
      </PageHero>

      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHead num="01" label="Une démarche ouverte" title="Une démarche à construire avec les acteurs locaux." />
          <div className="space-y-5 text-[17px] leading-relaxed text-ink-2 lg:pt-14">
            <p>Les effets de l&apos;intelligence artificielle sur le travail ne seront pas les mêmes partout. Ils dépendent des secteurs présents, de la taille des entreprises, des qualifications et des dynamiques locales.</p>
            <p>Le pôle Territoires est en phase de lancement. Plutôt qu&apos;un dispositif clé en main, nous proposons d&apos;expérimenter avec des territoires volontaires : définir ensemble les questions à éclairer, le périmètre et les modalités d&apos;un premier projet pilote.</p>
            <p className="text-ink">Aucune collaboration territoriale n&apos;est encore engagée : vous pouvez être parmi les premiers partenaires.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="02" label="Axes d’intervention" title="Huit axes, à ajuster à chaque territoire." />
          <div className="mt-14"><RuledList items={axes} /></div>
        </div>
      </section>

      <section className="wrap section-y">
        <SectionHead num="03" label="Publics concernés" title="Les acteurs publics et parapublics de l’emploi et du développement." />
        <div className="mt-12"><TagList items={publics} /></div>
        <div className="mt-16 grid gap-10 border-t border-ink pt-10 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">Le diagnostic territorial</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-2">Une exploration des enjeux de transformation professionnelle sur un territoire donné, conduite comme un projet pilote dont le périmètre est défini avec vous.</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end lg:justify-end">
            <Link href="/diagnostic-transformations/" className="btn-secondary">Voir la méthodologie en cinq étapes</Link>
          </div>
        </div>
      </section>

      <CtaBand label="Territoires" title="Votre territoire se pose ces questions ?" text="Un premier échange pour comprendre vos enjeux et définir ensemble un périmètre d’intervention adapté."
        href="/contact/?sujet=territoire" cta="Construire une collaboration" secondaryHref="/observatoire/" secondaryLabel="Découvrir l’Observatoire" />
    </>
  );
}
