import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumb, ldJson, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { outils, outilsAVenir } from '@/lib/outils';
import { CtaBand, PageHero } from '@/components/ui';
import { PillarGlyph } from '@/components/PillarMark';

export const metadata: Metadata = pageMeta({
  title: 'Outils gratuits pour se préparer à l’IA',
  description: 'Diagnostic métier, calculateur de rentabilité de l’IA, droits CPF : des outils gratuits et sans inscription pour décider sur des chiffres, pas sur des impressions.',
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
      <PageHero
        label="Outils gratuits"
        title={<>Décider sur des chiffres, <span className="text-steel-500">pas sur des impressions.</span></>}
        lead="Des outils gratuits, sans inscription, construits à partir de sources publiques. Chacun dit ce qu’il mesure, d’où viennent ses chiffres et où s’arrête sa précision."
      />

      <section className="wrap section-y">
        <ul className="grid gap-5 md:grid-cols-3">
          {outils.map((o, i) => (
            <li key={o.slug} className={`pole-${o.pole}`}>
              <Link href={o.href} className="card-link group flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12.5px] text-[var(--pole-ink)]">0{i + 1}</span>
                  <PillarGlyph slug={o.pole} className="text-[var(--pole)]" />
                </div>
                <h2 className="mt-8 text-2xl font-semibold leading-tight tracking-tight">{o.titre}</h2>
                <p className="mt-2 text-[14px] text-muted">{o.pourQui} · {o.duree}</p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-2">{o.resume}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium">
                  Ouvrir l’outil <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.9fr_1.1fr]">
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
