import type { Metadata } from 'next';
import Link from 'next/link';
import { getArticles } from '@/lib/content';
import { rubriques } from '@/lib/rubriques';
import { chiffres } from '@/lib/chiffres';
import { diagnosticNotice, poles, site } from '@/lib/site';
import { ArticleCard, CtaBand, SectionHead, StatusTag } from '@/components/ui';
import { Glow } from '@/components/Glow';
import { TaskFigure } from '@/components/live/TaskFigure';
import { WeekBoard } from '@/components/diagnostic/Illus';

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.title}` },
  description: site.description,
  alternates: { canonical: '/' },
};

const engagements = [
  { t: 'Anticiper', x: 'Comprendre les transformations des métiers et des compétences avant qu’elles ne deviennent des difficultés subies.' },
  { t: 'Préparer', x: 'Donner aux individus et aux organisations les connaissances et les outils nécessaires pour s’adapter.' },
  { t: 'Accompagner', x: 'Favoriser des transitions professionnelles et économiques durables, accessibles et responsables.' },
];

const publics = [
  { t: 'Entreprises et fédérations professionnelles', x: 'Comprendre ce qui change dans les métiers et préparer les équipes.', href: '/entreprises/' },
  { t: 'Acteurs de l’emploi et de la formation', x: 'Anticiper les besoins en compétences et adapter les parcours.', href: '/contact/?sujet=formation' },
  { t: 'Collectivités et territoires', x: 'Mesurer les enjeux locaux et expérimenter des réponses.', href: '/territoires/' },
  { t: 'Institutions et organismes d’étude', x: 'Croiser les analyses et contribuer aux réflexions sur l’avenir du travail.', href: '/contact/?sujet=observatoire' },
];

export default function Home() {
  const articles = getArticles().slice(0, 3);
  return (
    <>
      {/* 01 — Hero */}
      <section className="relative overflow-x-clip border-b border-line">
        <Glow />
        <div className="wrap relative grid items-center gap-16 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div className="enter">
            <p className="kicker"><span className="h-px w-6 bg-blue" aria-hidden="true" />Prospective · Emploi · Compétences</p>
            <h1 className="t-display mt-8">
              Le travail change.<br /><span className="text-steel-500">Préparons l&apos;avenir.</span>
            </h1>
            <p className="t-lead measure mt-8 text-ink-2">
              L&apos;intelligence artificielle transforme les métiers, les compétences et les organisations. {site.name} accompagne les individus, les entreprises et les territoires pour comprendre ces mutations, anticiper leurs conséquences et construire des réponses concrètes.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/a-propos/" className="btn-primary">Découvrir notre mission <span aria-hidden="true">→</span></Link>
              <Link href="/evaluer-mon-metier/#diagnostic" className="btn-secondary">Évaluer mon métier</Link>
            </div>
          </div>
          <div className="enter relative [animation-delay:200ms]">
            <TaskFigure />
          </div>
        </div>
      </section>

      {/* 02 — Le constat */}
      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHead num="01" label="Comprendre les mutations" title="Une transformation du travail sans précédent pour notre génération." />
          <div className="space-y-5 text-lg leading-relaxed text-ink-2 lg:pt-14">
            <p>L&apos;intelligence artificielle modifie progressivement les activités professionnelles, les besoins en compétences et les modes d&apos;organisation. Si certaines tâches peuvent être automatisées, d&apos;autres évoluent et de nouvelles opportunités émergent.</p>
            <p>Face à ces transformations, la capacité d&apos;adaptation devient un enjeu majeur pour les individus, les entreprises et les territoires.</p>
          </div>
        </div>
        <dl className="mt-20 grid border-t border-ink md:grid-cols-3">
          {chiffres.map((c) => (
            <div key={c.value} className="flex flex-col border-b border-line py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <dt className="text-[clamp(2.75rem,2rem+3vw,4.25rem)] font-semibold leading-none tracking-[-0.04em]">{c.value}</dt>
              <dd className="mt-5 text-lg leading-snug text-ink">{c.text}</dd>
              <dd className="mt-3 text-[15px] leading-relaxed text-ink-2">{c.nuance}</dd>
              <dd className="source-note mt-auto pt-6">
                Source : <a href={c.url} className="underline decoration-steel-300 underline-offset-2 hover:text-ink" target="_blank" rel="noopener noreferrer">{c.source}</a>, {c.date}.
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-3xl border-l-2 border-blue pl-5 text-[15px] leading-relaxed text-ink-2">
          Être exposé à l&apos;IA ne signifie pas disparaître. Ces indicateurs mesurent ce que l&apos;IA pourrait faire dans les tâches d&apos;un métier, pas les emplois qui seront supprimés. <Link href="/methodologie/" className="link">Notre méthodologie</Link>
        </p>
      </section>

      {/* 03 — Notre mission */}
      <section className="border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="02" label="Notre raison d’être" title={site.signatures.mission}
            lead={<>
              <p>{site.name} est né d&apos;une conviction : les transformations technologiques ne doivent pas devenir un facteur d&apos;exclusion professionnelle.</p>
              <p className="mt-4">Nous souhaitons permettre à chacun de mieux comprendre les évolutions de son environnement professionnel, d&apos;anticiper les compétences de demain et de disposer des moyens nécessaires pour s&apos;adapter. Notre démarche associe observation, prospective, sensibilisation et accompagnement.</p>
            </>} />
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {engagements.map((e, i) => (
              <div key={e.t} className="rule-top">
                <p className="font-mono text-[12.5px] text-blue">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{e.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{e.x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Quatre domaines d'action */}
      <section className="wrap section-y">
        <SectionHead num="03" label="Nos quatre domaines d’action" title="Observer, comprendre et accompagner les transformations." />
        <div className="mt-16 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {poles.map((p, i) => (
            <Link key={p.slug} href={p.href} className="group flex flex-col border-b border-line py-8 pr-6 lg:border-b-0 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
              <span className="font-mono text-[12.5px] text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span className="mt-6 text-[13px] font-medium uppercase tracking-[0.08em] text-ink">{site.name} — {p.name}</span>
              <span className="mt-3 text-xl font-semibold leading-snug tracking-tight">{p.claim}</span>
              <span className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-2">{p.text}</span>
              <span className="mt-6"><StatusTag>{p.status}</StatusTag></span>
              <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium group-hover:text-blue">
                {p.cta}<span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 05 — Diagnostic individuel */}
      <section className="relative overflow-hidden bg-ground-dark text-white">
        <div className="wrap section-y grid items-center gap-14 lg:grid-cols-[1fr_440px]">
          <div>
            <SectionHead dark num="04" label="Comprendre son avenir professionnel" title="Comment votre métier pourrait-il évoluer avec l’intelligence artificielle ?"
              lead="Identifiez les activités de votre métier susceptibles d’être transformées par l’intelligence artificielle, découvrez les compétences à développer et explorez des pistes pour préparer votre avenir professionnel." />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/evaluer-mon-metier/#diagnostic" className="btn-inverse">Évaluer gratuitement mon métier <span aria-hidden="true">→</span></Link>
            </div>
            <p className="mt-6 max-w-xl text-[13px] leading-relaxed text-steel-500">Environ 3 minutes · anonyme, aucune réponse enregistrée. {diagnosticNotice}</p>
          </div>
          <div className="text-ink">
            <WeekBoard hours={35} alloc={{ redaction: 9, donnees: 6, questions: 5, reunions: 7, relation: 5, synthese: 3 }} ai={{ redaction: 0.4, donnees: 0.5, questions: 0.35, synthese: 0.4, reunions: 0.1 }}
              caption="Exemple fictif : une semaine de travail décrite tâche par tâche. En bleu, les activités que l’IA pourrait transformer." />
          </div>
        </div>
      </section>

      {/* 06 — Organisations et partenaires */}
      <section className="wrap section-y">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead num="05" label="Agir collectivement" title="Préparer les organisations aux transformations de demain." />
            <div className="mt-8 space-y-4 text-[17px] leading-relaxed text-ink-2">
              <p>L&apos;adaptation aux mutations du travail ne peut pas reposer uniquement sur les individus. Les entreprises, les branches professionnelles, les acteurs de l&apos;emploi et les collectivités ont également un rôle essentiel à jouer.</p>
              <p>{site.name} développe des approches permettant de mieux comprendre ces transformations et d&apos;expérimenter des réponses adaptées aux réalités professionnelles et territoriales.</p>
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact/" className="btn-primary">Échanger avec {site.name}</Link>
              <Link href="/diagnostic-transformations/" className="btn-secondary">Notre offre pilote</Link>
            </div>
          </div>
          <ul className="border-t border-ink lg:mt-14">
            {publics.map((p) => (
              <li key={p.t}>
                <Link href={p.href} className="group flex items-start justify-between gap-6 border-b border-line py-6">
                  <span>
                    <span className="block text-xl font-semibold tracking-tight group-hover:text-blue">{p.t}</span>
                    <span className="mt-1.5 block text-[15px] text-ink-2">{p.x}</span>
                  </span>
                  <span className="mt-1 text-steel-300 transition-transform group-hover:translate-x-1 group-hover:text-blue" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07 — Observatoire et publications */}
      <section className="border-t border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="06" label="Observer pour anticiper" title="Comprendre les transformations en cours."
            aside={<Link href="/publications/" className="btn-secondary shrink-0">Consulter toutes les publications</Link>} />
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Catégories de publications">
            {rubriques.map((r) => (
              <li key={r.slug}><Link href={`/publications/categorie/${r.slug}/`} className="chip hover:border-ink hover:text-ink">{r.label}</Link></li>
            ))}
          </ul>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </section>

      {/* 08 — Appel à collaboration */}
      <CtaBand
        label="Construisons l’avenir du travail"
        title="Les transformations de demain se préparent aujourd’hui."
        text={<>
          <p>Vous représentez une entreprise, une branche professionnelle, un organisme de formation, une collectivité ou un acteur de l&apos;emploi ?</p>
          <p className="mt-4">Échangeons sur vos enjeux et explorons ensemble les réponses qui peuvent être apportées aux transformations du travail liées à l&apos;intelligence artificielle.</p>
        </>}
        href="/contact/?sujet=partenariat"
        cta="Construire une collaboration"
        secondaryHref="/a-propos/#demarche"
        secondaryLabel="Découvrir notre démarche"
      />
    </>
  );
}
