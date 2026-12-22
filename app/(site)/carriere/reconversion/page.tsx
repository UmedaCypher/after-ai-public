import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { getMetiers } from '@/lib/content';
import { chiffres } from '@/lib/chiffres';
import { CtaBand, PageHero, SectionHead } from '@/components/ui';
import { Passerelles } from '@/components/live/Passerelles';
import { Parcours, type Etape } from '@/components/reconversion/Parcours';
import { Financements } from '@/components/reconversion/Financements';

export const metadata: Metadata = pageMeta({
  title: 'Se reconvertir à l’ère de l’IA',
  description: 'Reconversion et IA : ce que vous emportez de votre métier, les passerelles réalistes, un parcours en quatre étapes et les financements (CPF, etc.).',
  path: '/carriere/reconversion/',
});

const etapes: Etape[] = [
  {
    t: 'Faire le point',
    x: 'Avant de changer, savoir ce qui change vraiment. Votre semaine, tâche par tâche : ce que l’IA peut prendre, et ce qui reste à vous.',
    bon: 'Beaucoup de métiers exposés se transforment sans disparaître. Le diagnostic aide à distinguer s’adapter et changer de voie.',
    href: '/carriere/diagnostic/#diagnostic', cta: 'Faire le diagnostic, sans inscription',
  },
  {
    t: 'Explorer les pistes',
    x: 'Partir de ce que vous savez faire, pas d’une page blanche. Chaque fiche métier indique les compétences qui gardent leur valeur et les métiers proches.',
    bon: 'Une passerelle réaliste réutilise une grande partie de votre expérience : relation client, rigueur, connaissance d’un secteur.',
    href: '/carriere/diagnostic/#fiches', cta: 'Parcourir les fiches métier',
  },
  {
    t: 'Construire le plan',
    x: 'Choisir une formation utile, la financer et fixer un calendrier tenable avec votre vie actuelle.',
    bon: 'Des dispositifs permettent de se former en gardant son salaire, et le CPF ne demande aucune participation aux demandeurs d’emploi.',
    href: '#financements', cta: 'Voir les financements',
  },
  {
    t: 'Passer à l’action',
    x: 'Faire valider le projet, déposer les demandes de financement, suivre la formation, puis chercher le nouveau poste.',
    bon: 'Le conseil en évolution professionnelle est gratuit et confidentiel, ouvert à tous les actifs, sans en parler à son employeur.',
    href: 'https://mon-cep.org/', cta: 'Trouver un conseiller près de chez vous',
  },
];

const faq = [
  { q: 'Est-il trop tard pour changer de métier ?', a: 'Les principaux dispositifs de reconversion (CPF, projet de transition professionnelle, période de reconversion) ne fixent pas de limite d’âge. Une période de reconversion, par exemple, repose sur une formation de 150 à 450 heures : un changement de métier ne suppose pas de reprendre des études longues.' },
  { q: 'Faut-il quitter son emploi pour se former ?', a: 'Non. Le projet de transition professionnelle et la période de reconversion permettent de se former en restant salarié, avec maintien de la rémunération sous conditions. Le CPF finance aussi des formations hors temps de travail.' },
  { q: 'Mon expérience compte-t-elle ?', a: 'Oui. La validation des acquis de l’expérience (VAE) permet d’obtenir tout ou partie d’une certification à partir de ce que vous avez déjà fait. Elle est finançable par le CPF.' },
  { q: 'Mon employeur sera-t-il prévenu ?', a: 'Pas pour un conseil en évolution professionnelle, ni pour une formation suivie hors temps de travail avec votre CPF. Il l’est en revanche pour un projet de transition professionnelle ou une période de reconversion, qui se déroulent sur le temps de travail.' },
];

const sources = [
  { l: 'Service-public.fr, participation forfaitaire au CPF (mise à jour avril 2026)', u: 'https://www.service-public.gouv.fr/particuliers/actualites/A17364' },
  { l: 'Service-public.fr, Pro-A et période de reconversion (vérifié février 2026)', u: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F16108' },
  { l: 'Service-public.fr, conseil en évolution professionnelle', u: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F32457' },
  { l: 'Justice.fr, projet de transition professionnelle (janvier 2026)', u: 'https://www.justice.fr/fiche/projet-transition-professionnelle-ptp' },
];

/** Métiers montrés en premier par l'aperçu : ceux dont on parle le plus. */
const ordre = ['comptable', 'assistant-administratif', 'conseiller-relation-client', 'charge-marketing'];

export default function Reconversion() {
  const all = getMetiers();
  const metiers = [...ordre.map((s) => all.find((m) => m.slug === s)!).filter(Boolean), ...all.filter((m) => !ordre.includes(m.slug))]
    .map(({ slug, title, preserved, bridges }) => ({ slug, title, preserved, bridges }));
  const [oit, fmi, wef] = [chiffres[1], chiffres[0], chiffres[2]];

  return (
    <>
      <PageHero
        label="Carrière · Reconversion"
        title="Vous partez avec plus que vous ne pensez."
        lead="Changer de métier se prépare. Ce que vous savez déjà faire, les métiers proches où cela compte, et un chemin en quatre étapes, financé, à votre rythme."
        aside={<div className="lg:rotate-[1.2deg]"><Passerelles metiers={metiers} /></div>}
      >
        <a href="#parcours" className="btn-primary">Voir le parcours</a>
        <a href="#financements" className="btn-secondary">Mes financements</a>
      </PageHero>

      <section className="wrap section-y !pb-0" aria-labelledby="sait-t">
        <p className="label-mono">Ce que disent les études</p>
        <h2 id="sait-t" className="t-h2 mt-5 max-w-3xl">Le doute est légitime. Il n’est pas une fatalité.</h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          <li className="border-t border-ink pt-6">
            <svg className="pl-symbol" viewBox="0 0 86 40" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 32C24 32 22 7 44 7H83M3 22C24 22 22 17 44 17H83M3 12C24 12 22 27 44 27H83" /></svg>
            <p className="text-xl font-semibold leading-snug tracking-tight">La plupart des emplois seront transformés, plutôt que rendus superflus.</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">L’intervention humaine reste nécessaire dans la grande majorité des métiers exposés.</p>
            <a href={oit.url} target="_blank" rel="noopener noreferrer" className="mt-4 block text-[13px] text-muted hover:text-ink">{oit.source}, {oit.date}</a>
          </li>
          <li className="border-t border-line-strong pt-6">
            <svg className="pl-symbol" viewBox="0 0 86 40" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M23 3A17 17 0 1 0 23 37ZM30 3A17 17 0 1 1 30 37Z" /></svg>
            <p className="text-xl font-semibold leading-snug tracking-tight">Environ la moitié des emplois exposés pourraient y gagner.</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">L’IA y prend des tâches et augmente la productivité de ceux qui savent s’en servir.</p>
            <a href={fmi.url} target="_blank" rel="noopener noreferrer" className="mt-4 block text-[13px] text-muted hover:text-ink">{fmi.source}, {fmi.date}</a>
          </li>
          <li className="border-t border-line-strong pt-6">
            <svg className="pl-symbol" viewBox="0 0 86 40" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 20H26C44 20 41 5 64 5H80M26 20C44 20 41 35 64 35H80M26 20H80" /></svg>
            <p className="text-xl font-semibold leading-snug tracking-tight">Près de 40 % des compétences évolueront d’ici 2030.</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">Se former n’est pas un aveu de retard : c’est ce que la plupart des actifs auront à faire.</p>
            <a href={wef.url} target="_blank" rel="noopener noreferrer" className="mt-4 block text-[13px] text-muted hover:text-ink">{wef.source}, {wef.date}</a>
          </li>
        </ul>
      </section>

      <section id="parcours" className="wrap section-y scroll-mt-24">
        <SectionHead label="Le parcours" title="Quatre étapes, une à la fois" />
        <Parcours etapes={etapes} />
      </section>

      <section id="financements" className="scroll-mt-24 border-y border-line bg-ground-alt">
        <div className="wrap section-y">
          <SectionHead label="Financer sa reconversion" title="Ce à quoi vous avez droit"
            aside={<Link href="/actualites/financer-sa-formation-ia/" className="link text-[15px]">Notre guide du financement</Link>} />
          <Financements />
          <div className="mt-12 border-t border-line pt-6 text-[13px] text-muted">
            <p>Règles vérifiées le 13 décembre 2026. Les conditions évoluent : vérifiez votre éligibilité auprès de l’organisme concerné.</p>
            <ul className="mt-2 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {sources.map((s) => <li key={s.u}><a href={s.u} target="_blank" rel="noopener noreferrer" className="underline decoration-steel-300 underline-offset-4 hover:text-ink">{s.l}</a></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="faq-t">
        <div>
          <p className="label-mono">Questions fréquentes</p>
          <h2 id="faq-t" className="t-h2 mt-5">Ce que l’on se demande avant de se lancer</h2>
        </div>
        <div className="border-t border-line">
          {faq.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium tracking-tight [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="relative h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45">
                  <span className="absolute left-0 top-1/2 h-px w-4 bg-current" /><span className="absolute left-1/2 top-0 h-4 w-px bg-current" />
                </span>
              </summary>
              <p className="measure pb-6 text-base leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap pb-24 lg:pb-32">
        <div className="card grid gap-8 !p-8 sm:!p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="chip">1801+</span>
            <h2 className="mt-4 text-3xl">Votre plan de reconversion, personnalisé</h2>
            <p className="mt-3 max-w-2xl text-ink-2">Pour votre métier : les passerelles détaillées, les formations utiles et les financements auxquels vous avez droit, réunis dans un plan à suivre.</p>
          </div>
          <div className="lg:text-right">
            <p className="text-sm text-ink-2">Bientôt dans l&apos;Académie</p>
            <Link href="/academie/#lancement" className="btn-primary mt-4">Être prévenu du lancement</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Pas encore sûr de vouloir changer ?" text="Commencez par comprendre ce que l'IA change vraiment dans votre métier actuel. Deux minutes, sans inscription."
        href="/carriere/diagnostic/#diagnostic" label="Faire le diagnostic" />
    </>
  );
}
