import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Espace entreprises',
  description: 'Diagnostic IA, formation des équipes et accompagnement au déploiement pour les TPE, PME et ETI.',
};

const offres = [
  { id: 'diagnostic', step: 'Diagnostiquer', t: 'Diagnostic IA express', x: "Questionnaire et entretien d'une heure avec le dirigeant, cartographie de vos 5 cas d'usage prioritaires, risques à maîtriser (RGPD, AI Act, confidentialité).", f: 'À distance, 1 semaine', p: 'dès 490 €' },
  { id: 'atelier', step: 'Former', t: "Atelier d'acculturation", x: "Une demi-journée ou une journée pour toute l'équipe : comprendre l'IA, usages concrets du métier, bonnes pratiques.", f: 'Sur site ou en visio', p: 'dès 1 200 € par groupe' },
  { id: 'licences', step: 'Former', t: 'Licences Académie', x: 'Accès aux parcours en ligne pour vos salariés, avec suivi de progression pour le manager.', f: 'Abonnement', p: 'dès 8 € par salarié et par mois' },
  { id: 'deploiement', step: 'Déployer', t: 'Accompagnement au déploiement', x: "Choix des outils, charte d'usage, prompts métier, formation d'un référent IA interne et trois mois de suivi.", f: 'Mission', p: 'sur devis' },
  { id: 'postes', step: 'Suivre', t: 'Accompagnement des postes touchés', x: 'Bilans et parcours de reconversion interne pour les salariés dont le poste évolue.', f: 'Par salarié', p: 'sur devis' },
];
const chemin = [
  ['Diagnostiquer', 'Où l’IA vous fait gagner du temps'],
  ['Former', 'Toute l’équipe, pas seulement un référent'],
  ['Déployer', 'Outils, règles et usages au quotidien'],
  ['Suivre', 'Mesurer et accompagner les postes'],
];
const atouts = [
  ['Pensé pour les TPE et PME', 'Des formats courts et des prix adaptés aux entreprises de 5 à 250 salariés, mal servies par les grands cabinets.'],
  ['Orienté métier', 'Nous partons de vos tâches réelles, pas des outils à la mode.'],
  ['Humain et responsable', "Nous accompagnons aussi les salariés dont le poste évolue. C'est notre mission."],
];

export default function Entreprises() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sun">Espace entreprises</p>
            <h1 className="mt-5 text-4xl leading-[1.05] text-paper sm:text-6xl">L&apos;IA dans votre entreprise, sans équipe data.</h1>
            <p className="mt-6 max-w-xl text-lg text-paper/75">Pour les dirigeants de TPE et PME, managers et RH : savoir quoi faire avec l&apos;IA, former l&apos;équipe et éviter les erreurs.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact/?sujet=entreprise" className="btn-accent">Réserver un appel de 20 min</Link>
              <a href="#offres" className="btn border border-paper/30 text-paper hover:border-paper">Voir les offres</a>
            </div>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-paper/15">
            {chemin.map(([t, x], i) => (
              <li key={t} className="flex items-baseline gap-4 bg-ink px-6 py-4">
                <span className="font-display text-sun">0{i + 1}</span>
                <span><strong className="text-paper">{t}</strong> <span className="text-paper/60">· {x}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="offres" className="container-page scroll-mt-24 py-20">
        <p className="eyebrow">Nos offres</p>
        <h2 className="mt-4 text-3xl sm:text-4xl">Chaque étape se commande seule.</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">Commencez petit, mesurez, puis allez plus loin. Les prix sont indicatifs et ajustés à la taille de votre équipe.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {offres.map((o) => (
            <article key={o.id} id={o.id} className="card flex scroll-mt-24 flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-sun">{o.step}</span>
              <h3 className="mt-3 text-xl">{o.t}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{o.x}</p>
              <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-4 text-sm">
                <span className="text-ink-soft">{o.f}</span>
                <span className="text-right font-semibold">{o.p}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line/70 bg-white/50">
        <div className="container-page grid gap-10 py-16 md:grid-cols-3">
          {atouts.map(([t, x]) => (
            <div key={t}>
              <h2 className="font-sans text-base font-semibold">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Parlons de votre entreprise." text="Un premier échange de 20 minutes, gratuit, pour identifier vos priorités."
        href="/contact/?sujet=entreprise" label="Réserver un appel" />
    </>
  );
}
