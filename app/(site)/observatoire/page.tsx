import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles, getMetiers } from '@/lib/content';
import { rubriques } from '@/lib/rubriques';
import { chiffres } from '@/lib/chiffres';
import { site } from '@/lib/site';
import { ArticleCard, CtaBand, PageHero, SectionHead, StatusTag, TagList } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Observatoire — Impact de l’intelligence artificielle sur les métiers et l’emploi',
  description: `L’Observatoire ${site.name} analyse les conséquences de l’intelligence artificielle sur les métiers, les compétences, l’emploi et les organisations : notes d’analyse, synthèses de publications, fiches métier.`,
  alternates: { canonical: '/observatoire/' },
};

const thematiques = [
  'Évolution des métiers', 'Transformation des tâches professionnelles', 'Exposition des activités à l’intelligence artificielle',
  'Compétences émergentes', 'Mutations sectorielles', 'Adoption de l’IA dans les entreprises',
  'Risques de déclassement professionnel', 'Évolution du marché du travail',
];

const formats = [
  { t: 'Notes d’analyse et synthèses de publications', s: 'Disponibles' },
  { t: 'Fiches métier', s: 'Disponibles' },
  { t: 'Dossiers thématiques', s: 'En préparation' },
  { t: 'Études sectorielles', s: 'En préparation' },
  { t: 'Cartographies des métiers', s: 'À venir' },
  { t: 'Baromètres', s: 'À venir' },
  { t: 'Rapports prospectifs', s: 'À venir' },
  { t: 'Études sur mesure', s: 'Sur demande, en projet pilote' },
];

const natures = [
  { t: 'Analyses éditoriales', x: 'Notes, guides et fiches rédigés par la rédaction. Elles expliquent et mettent en perspective ; elles ne constituent pas des études originales.', s: 'Publiées' },
  { t: 'Données issues de sources externes', x: 'Chiffres et résultats tirés de publications d’organismes de référence (OIT, OCDE, FMI, INSEE, DARES, France Stratégie…), toujours cités avec leur source et leur date.', s: 'Citées et datées' },
  { t: 'Travaux de recherche d’After AI', x: 'Enquêtes, baromètres et études menés par After AI avec des partenaires. Aucun n’est encore publié : ils seront présentés avec leur méthodologie complète.', s: 'À venir' },
];

export default function Observatoire() {
  const articles = getArticles();
  const metiers = getMetiers();
  return (
    <>
      <PageHero label={`${site.name} — Observatoire`} status="Premières publications"
        title={<>Observer et anticiper <span className="text-steel-500">les transformations du travail.</span></>}
        lead={<p>L&apos;Observatoire a vocation à analyser les conséquences de l&apos;intelligence artificielle sur les métiers, les compétences, l&apos;emploi et les organisations. {site.signatures.observatoire}</p>}>
        <Link href="/publications/" className="btn-primary">Découvrir nos analyses <span aria-hidden="true">→</span></Link>
        <Link href="/observatoire/metiers/" className="btn-secondary">Parcourir les fiches métier</Link>
      </PageHero>

      <section className="wrap section-y">
        <SectionHead num="01" label="Ce que nous observons" title="Huit thématiques de travail." />
        <div className="mt-12"><TagList items={thematiques} /></div>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="02" label="Distinguer les sources" title="Savoir d’où vient chaque information."
            lead="Chaque contenu indique sa nature, ses sources et ses limites. Nous distinguons clairement trois types de contenus." />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {natures.map((n) => (
              <div key={n.t} className="rule-top">
                <StatusTag>{n.s}</StatusTag>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{n.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{n.x}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[15px]"><Link href="/methodologie/" className="link">Lire notre méthodologie</Link></p>
        </div>
      </section>

      <section className="wrap section-y">
        <SectionHead num="03" label="Repères" title="Ce que disent les organismes de référence." />
        <dl className="mt-12 border-t border-ink">
          {chiffres.map((c) => (
            <div key={c.value} className="grid gap-3 border-b border-line py-7 md:grid-cols-[200px_1fr_1fr] md:gap-10">
              <dt className="text-4xl font-semibold tracking-[-0.04em]">{c.value}</dt>
              <dd className="text-[17px] leading-snug">{c.text}<span className="mt-2 block text-[15px] text-ink-2">{c.nuance}</span></dd>
              <dd className="source-note"><a href={c.url} target="_blank" rel="noopener noreferrer" className="underline decoration-steel-300 underline-offset-2 hover:text-ink">{c.source}</a>, {c.date}.</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-line">
        <div className="wrap section-y">
          <SectionHead num="04" label="Publications" title="Les dernières analyses."
            aside={<Link href="/publications/" className="btn-secondary shrink-0">Toutes les publications</Link>} />
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Catégories">
            {rubriques.map((r) => <li key={r.slug}><Link href={`/publications/categorie/${r.slug}/`} className="chip hover:border-ink hover:text-ink">{r.label}</Link></li>)}
          </ul>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ground-alt">
        <div className="wrap section-y grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead num="05" label="Formats" title="Des formats qui s’enrichiront progressivement." />
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ink-2">L&apos;Observatoire est en construction. Nous indiquons pour chaque format ce qui est disponible aujourd&apos;hui et ce qui est en préparation.</p>
            <p className="mt-8"><Link href="/observatoire/metiers/" className="link text-[15px]">{metiers.length} fiches métier disponibles</Link></p>
          </div>
          <ul className="border-t border-ink">
            {formats.map((f) => (
              <li key={f.t} className="flex items-center justify-between gap-6 border-b border-line py-4">
                <span className="text-[17px]">{f.t}</span>
                <span className={`shrink-0 font-mono text-[12.5px] ${f.s === 'Disponibles' ? 'text-blue-deep' : 'text-muted'}`}>{f.s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand label="Contribuer à l’Observatoire" title="Chercheurs, experts, professionnels : partagez vos observations."
        text="Le retour d’expérience des professionnels est au cœur de notre méthode. Proposez un sujet, une donnée, un témoignage ou une collaboration de recherche."
        href="/contact/?sujet=observatoire" cta="Proposer une contribution" secondaryHref="/methodologie/" secondaryLabel="Notre méthodologie" />
    </>
  );
}
