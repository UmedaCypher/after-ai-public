import type { Metadata } from 'next';
import Link from 'next/link';
import { poles, site } from '@/lib/site';
import { CtaBand, PageHero, SectionHead, StatusTag } from '@/components/ui';

export const metadata: Metadata = {
  title: 'À propos — Notre mission face aux transformations du travail',
  description: `${site.name} est une initiative indépendante consacrée aux transformations du travail liées à l’intelligence artificielle : vision, mission, démarche et valeurs.`,
  alternates: { canonical: '/a-propos/' },
};

const valeurs = [
  { t: 'Indépendance', x: 'Favoriser une lecture autonome et documentée des mutations du travail.' },
  { t: 'Responsabilité', x: 'Prendre en compte les conséquences humaines, économiques et sociales des transformations technologiques.' },
  { t: 'Accessibilité', x: 'Rendre les enjeux de l’intelligence artificielle compréhensibles par le plus grand nombre.' },
  { t: 'Anticipation', x: 'Encourager la préparation plutôt que les réponses tardives aux transformations professionnelles.' },
  { t: 'Coopération', x: 'Travailler avec les acteurs économiques, institutionnels et territoriaux.' },
];

const demarche = [
  { t: 'Observer', x: 'Suivre les publications de référence et les usages réels de l’IA dans les organisations.' },
  { t: 'Analyser', x: 'Raisonner à l’échelle des tâches et des activités, en explicitant les sources et les incertitudes.' },
  { t: 'Sensibiliser', x: 'Rendre ces analyses accessibles aux actifs, aux dirigeants et aux décideurs.' },
  { t: 'Accompagner', x: 'Aider individus, organisations et territoires à construire leurs réponses.' },
];

function Block({ id, num, label, title, children }: { id: string; num: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHead num={num} label={label} title={title} />
        <div className="space-y-5 text-[17px] leading-relaxed text-ink-2 lg:pt-14">{children}</div>
      </div>
    </section>
  );
}

export default function APropos() {
  return (
    <>
      <PageHero label={`À propos de ${site.name}`}
        title={<>Comprendre les mutations. <span className="text-steel-500">Préserver les opportunités.</span></>}
        lead={<>
          <p>{site.name} est une initiative indépendante consacrée aux transformations du travail liées à l&apos;intelligence artificielle.</p>
          <p className="mt-4">Face à l&apos;évolution des métiers, des compétences et des organisations, notre ambition est de contribuer à une transition professionnelle mieux anticipée, plus accessible et plus responsable.</p>
          <p className="mt-4">Notre démarche repose sur une conviction : le progrès technologique doit s&apos;accompagner d&apos;un effort collectif de compréhension, de préparation et d&apos;adaptation.</p>
        </>} />

      <Block id="vision" num="01" label="Notre vision" title="Des transformations à anticiper, pas à subir.">
        <p>L&apos;intelligence artificielle transforme progressivement les métiers, les compétences, les organisations et les équilibres économiques. Ces mutations représentent des opportunités, mais également des risques pour les individus, les entreprises et les territoires insuffisamment préparés.</p>
        <p>{site.name} défend une vision dans laquelle les transformations technologiques doivent être anticipées et accompagnées afin de préserver les opportunités professionnelles et de permettre au plus grand nombre de s&apos;adapter.</p>
      </Block>

      <Block id="mission" num="02" label="Notre mission" title="Permettre à chacun de trouver sa place dans une économie en mutation.">
        <p>{site.name} accompagne les individus, les organisations et les territoires face aux mutations provoquées par l&apos;intelligence artificielle.</p>
        <p className="text-ink">Notre mission : anticiper les transformations des métiers, prévenir les risques de déclassement professionnel et permettre à chacun de trouver sa place dans une économie en mutation.</p>
      </Block>

      <Block id="raison-d-etre" num="03" label="Notre raison d’être" title={site.signatures.mission}>
        <p className="text-xl font-medium leading-snug tracking-tight text-ink">Faire de l&apos;anticipation des transformations du travail un levier d&apos;adaptation professionnelle, de résilience économique et d&apos;inclusion sociale.</p>
      </Block>

      <section id="domaines" className="scroll-mt-24 border-t border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="04" label="Nos domaines d’action" title="Quatre pôles complémentaires, à des stades de développement différents." />
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {poles.map((p) => (
              <Link key={p.slug} href={p.href} className="rule-top group">
                <StatusTag>{p.status}</StatusTag>
                <h3 className="mt-4 text-xl font-semibold tracking-tight group-hover:text-blue">{p.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.claim}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="demarche" className="scroll-mt-24 border-t border-line">
        <div className="wrap section-y">
          <SectionHead num="05" label="Notre démarche méthodologique" title="Observation, prospective, sensibilisation et accompagnement." />
          <div className="mt-14 grid gap-10 md:grid-cols-4">
            {demarche.map((d, i) => (
              <div key={d.t} className="rule-top">
                <p className="font-mono text-[12.5px] text-blue">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{d.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{d.x}</p>
              </div>
            ))}
          </div>
          <p className="mt-10"><Link href="/methodologie/" className="btn-secondary">Lire notre méthodologie</Link></p>
        </div>
      </section>

      <section id="valeurs" className="scroll-mt-24 border-t border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead num="06" label="Nos valeurs" title="Cinq principes qui guident notre travail." />
          <dl className="mt-14 border-t border-ink">
            {valeurs.map((v) => (
              <div key={v.t} className="grid gap-2 border-b border-line py-6 md:grid-cols-[280px_1fr] md:gap-10">
                <dt className="text-2xl font-semibold tracking-tight">{v.t}</dt>
                <dd className="text-[17px] leading-relaxed text-ink-2 md:pt-1">{v.x}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Block id="ambition" num="07" label="Notre ambition à long terme" title="Devenir un acteur de référence sur les transformations du travail liées à l’IA.">
        <p>À long terme, {site.name} ambitionne de devenir un acteur de référence en France sur les transformations du travail liées à l&apos;intelligence artificielle : par la qualité de ses analyses, l&apos;utilité de ses outils et la confiance de ses partenaires.</p>
        <p>Nous sommes aujourd&apos;hui en phase de lancement. Le site présente ce qui existe déjà (premières publications, diagnostic individuel, premier parcours de l&apos;Académie) et ce qui est en construction. Nous préférons le dire clairement.</p>
      </Block>

      <div id="collaborer" className="scroll-mt-16">
      <CtaBand label={`Collaborer avec ${site.name}`} title="Construisons ensemble les réponses aux transformations du travail."
        text="Entreprises, branches, organismes de formation, collectivités, chercheurs : nous cherchons des partenaires pour des projets pilotes, des études et des actions de sensibilisation."
        href="/contact/?sujet=partenariat" cta="Construire une collaboration" secondaryHref="/methodologie/" secondaryLabel="Notre méthodologie" />
      </div>
    </>
  );
}
