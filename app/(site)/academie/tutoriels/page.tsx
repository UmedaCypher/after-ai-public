import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { breadcrumb, ldJson, orgId, pageMeta } from '@/lib/seo';
import { famillesTuto, getTutoriel, tutoPath, tutoriels } from '@/lib/tutoriels';
import { PageHero, SectionHead } from '@/components/ui';
import { TutoList } from '@/components/tutoriels/TutoList';

const path = '/academie/tutoriels/';
const description = 'Dix tutoriels gratuits et sans inscription pour prendre en main Claude, ChatGPT, Mistral, n8n, Codex, Hermes Agent, DeepSeek ou Ollama, étape par étape.';

export const metadata: Metadata = pageMeta({ title: 'Tutoriels IA gratuits : Claude, ChatGPT, n8n', description, path });

const questions = [
  { q: 'Par quel outil commencer\u00a0?', a: 'Par un assistant dans le navigateur : Claude, ChatGPT ou Mistral. Il n’y a rien à installer et le premier résultat arrive en moins d’une demi-heure. Gardez n8n et les agents pour le moment où vous savez décrire une tâche et vérifier un résultat.' },
  { q: 'Faut-il payer les outils\u00a0?', a: 'Nos tutoriels ne demandent ni paiement ni inscription. Les outils, eux, ont leurs propres conditions : certains ont une offre gratuite limitée, d’autres demandent un abonnement ou une clé API payée à l’usage. Chaque tutoriel l’indique avant la première étape.' },
  { q: 'Puis-je suivre ces tutoriels avec mes documents de travail\u00a0?', a: 'Commencez avec les fichiers d’entraînement fournis : ils sont fictifs et la bonne réponse est connue, ce qui permet de contrôler l’outil. Avant d’utiliser de vrais documents, lisez la partie « Vos données » du tutoriel et les règles de votre organisation.' },
  { q: 'Quelle différence avec les formations de l’Académie\u00a0?', a: 'Un tutoriel apprend un outil, avec un seul résultat à la clé. Une formation part d’un métier ou d’une tâche, entraîne sur plusieurs situations et se termine par une attestation de réussite.' },
];

export default function Tutoriels() {
  const v = getTutoriel('n8n')!;
  const ld = ldJson({ '@graph': [
    {
      '@type': 'CollectionPage', '@id': `${site.url}${path}#page`, url: `${site.url}${path}`, name: 'Tutoriels IA gratuits', description, inLanguage: 'fr-FR', isAccessibleForFree: true,
      publisher: { '@id': orgId },
      mainEntity: { '@type': 'ItemList', itemListElement: tutoriels.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.titre, url: `${site.url}${tutoPath(t.slug)}` })) },
    },
    { '@type': 'FAQPage', '@id': `${site.url}${path}#questions`, mainEntity: questions.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
    breadcrumb([['Académie', '/academie/'], ['Tutoriels', path]]),
  ] });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      <PageHero pillar="academie" label="Tutoriels" title={<>Un outil, un résultat, <span className="text-steel-500">à refaire chez vous.</span></>}
        lead="Chaque tutoriel part de l’installation et s’arrête quand l’outil vous rend un vrai service. Tous sont gratuits et sans inscription.">
        <Link href={tutoPath('claude')} className="btn-primary">Commencer avec Claude</Link>
        <a href="#tutoriels" className="btn-secondary">Voir les {tutoriels.length} tutoriels</a>
      </PageHero>

      <section id="tutoriels" className="wrap scroll-mt-24 pt-16 sm:pt-20">
        <div className="tu-vedette bg-night">
          <div>
            <p className="text-[15px] font-semibold text-[#adc9ff]">{v.outil}</p>
            <h2 className="mt-4 text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.1] text-white">{v.titre}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-steel-300">{v.resume}</p>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-steel-300"><span>{v.minutes} min</span><span>{v.acces}</span></p>
            <Link href={tutoPath(v.slug)} className="btn-inverse mt-8">Construire l’automatisation</Link>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/tutoriels/n8n-editeur.webp" width={1440} height={874} alt="L’automatisation du tutoriel dans l’éditeur n8n : formulaire, tri par l’IA, vérification, enregistrement" />
          </figure>
        </div>

        {famillesTuto.map((f) => {
          const items = tutoriels.filter((t) => t.famille === f.slug && t !== v);
          return items.length > 0 && (
            <div key={f.slug} id={f.slug} className="mt-16 grid scroll-mt-24 gap-4 lg:mt-24 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:self-start lg:pt-6">
                <h2 className="text-2xl">{f.titre}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{f.text}</p>
              </div>
              <TutoList items={items} />
            </div>
          );
        })}
      </section>

      <section className="wrap section-y">
        <SectionHead title="Avant de commencer" />
        <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
          {questions.map((x) => (
            <div key={x.q} className="border-t border-line py-7">
              <dt className="text-xl font-semibold tracking-tight">{x.q}</dt>
              <dd className="mt-3 text-base leading-relaxed text-ink-2">{x.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[17px] text-ink-2">Pour enchaîner plusieurs outils sur une tâche de votre métier : <Link href="/academie/#formations" className="link">voir les formations</Link>.</p>
      </section>
    </>
  );
}
