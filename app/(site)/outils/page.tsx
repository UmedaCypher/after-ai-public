import { Planche } from '@/app/(site)/Planche';
import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumb, ldJson, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { outils, outilsAVenir } from '@/lib/outils';
import { CtaBand, PageHero } from '@/components/ui';
import { PillarGlyph } from '@/components/PillarMark';
import { DemoCalculateur, DemoDiagnostic, DemoFinancements } from '@/components/outils/Demos';

const demos: Record<string, () => React.JSX.Element> = {
  'diagnostic-metier': DemoDiagnostic,
  'calculateur-rentabilite-ia': DemoCalculateur,
  'estimateur-cpf': DemoFinancements,
};

export const metadata: Metadata = pageMeta({
  title: 'Outils gratuits pour se préparer à l’IA',
  description: 'Diagnostic métier, calculateur de rentabilité de l’IA, droits CPF : des outils gratuits et sans inscription pour décider sur des chiffres et non des impressions.',
  path: '/outils/',
});

const ld = {
  '@graph': [
    {
      '@type': 'CollectionPage', name: 'Outils gratuits', url: `${site.url}/outils/`, inLanguage: 'fr-FR',
      hasPart: outils.map((o) => ({ '@type': 'WebApplication', name: o.titre, url: `${site.url}${o.href}`, applicationCategory: 'BusinessApplication', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' } })),
    },
    breadcrumb([['Outils gratuits', '/outils/']]),
  ],
};

export default function Outils() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(ld) }} />
      <PageHero aside={<Planche sujet="outils" />}
        label="Outils gratuits"
        title={<>Décider sur des chiffres, <span className="text-steel-500">pas sur des impressions.</span></>}
        lead="Des outils gratuits, sans inscription, construits à partir de sources publiques. Chacun dit ce qu’il mesure, d’où viennent ses chiffres et où s’arrête sa précision."
      />

      <section className="wrap section-y">
        <ol className="space-y-24 sm:space-y-32">
          {outils.map((o, i) => {
            const Demo = demos[o.slug];
            return (
              <li key={o.slug} className={`pole-${o.pole} grid items-center gap-10 lg:grid-cols-2 lg:gap-20`}>
                <div className={i % 2 ? 'lg:order-2' : 'lg:order-1'}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[13px] text-[var(--pole-ink)]">0{i + 1}</span>
                    <PillarGlyph slug={o.pole} className="text-[var(--pole)]" />
                    <span className="label-mono">{o.pourQui} · {o.duree}</span>
                  </div>
                  <h2 className="t-h2 mt-6">{o.titre}</h2>
                  <p className="t-lead mt-5 max-w-xl text-ink-2">{o.resume}</p>
                  <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link href={o.href} className="btn-primary">{o.action}</Link>
                    <Link href={o.suite.href} className="text-[15px] font-medium text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink">{o.suite.label}</Link>
                  </div>
                </div>
                <Link href={o.href} tabIndex={-1} aria-hidden="true" className={`block transition-transform duration-300 hover:-translate-y-1 order-first ${i % 2 ? 'lg:order-1' : 'lg:order-2'}`}>
                  {Demo && <Demo />}
                </Link>
              </li>
            );
          })}
        </ol>

        <div className="mt-28 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="label-mono">En préparation</p>
            <p className="mt-4 max-w-md text-ink-2">D’autres outils suivront, au rythme des études de l’Observatoire.</p>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {outilsAVenir.map((o) => (
              <li key={o.titre} className="flex items-baseline justify-between gap-4 py-4">
                <span className="font-medium">{o.titre}</span>
                <span className="text-[14px] text-muted">{o.pourQui}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={<>Un outil donne un ordre de grandeur. <span className="text-steel-500">Un diagnostic donne vos chiffres.</span></>}
        text="Pour une entreprise, une branche ou un territoire : un premier échange de 20 minutes, gratuit."
        href="/contact/?sujet=diagnostic" label="Demander un appel" />
    </>
  );
}
