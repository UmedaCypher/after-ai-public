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
      <section className="relative overflow-hidden bg-ground-dark text-white">
        <div aria-hidden="true" className="absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-blue/25 blur-[140px]" />
        <div className="wrap enter relative grid gap-14 py-24 sm:py-32 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="font-mono text-[12.5px] text-steel-500">Espace entreprises</p>
            <h1 className="mt-5 t-h1 text-white">L&apos;IA dans votre entreprise, sans équipe data.</h1>
            <p className="t-lead mt-7 max-w-xl text-steel-300">Pour les dirigeants de TPE et PME, managers et RH : savoir quoi faire avec l&apos;IA, former l&apos;équipe et éviter les erreurs.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact/?sujet=entreprise" className="btn-inverse">Réserver un appel de 20 min</Link>
              <a href="#offres" className="btn border border-white/20 text-white hover:border-white">Voir les offres</a>
            </div>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-steel-50/15">
            {chemin.map(([t, x], i) => (
              <li key={t} className="flex items-baseline gap-4 bg-ink px-6 py-4">
                <span className=" text-blue">0{i + 1}</span>
                <span><strong className="text-white">{t}</strong> <span className="text-steel-500">· {x}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="offres" className="wrap scroll-mt-24 py-20">
        <p className="label-mono">Nos offres</p>
        <h2 className="mt-4 t-h2">Chaque étape se commande seule.</h2>
        <p className="mt-3 max-w-2xl text-ink-2">Commencez petit, mesurez, puis allez plus loin. Les prix sont indicatifs et ajustés à la taille de votre équipe.</p>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {offres.map((o, i) => (
            <article key={o.id} id={o.id} className={`card flex scroll-mt-24 flex-col ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
              <span className="font-mono text-[12.5px] text-blue">{o.step}</span>
              <h3 className="mt-3 text-xl">{o.t}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{o.x}</p>
              <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-4 text-sm">
                <span className="text-ink-2">{o.f}</span>
                <span className="text-right font-semibold">{o.p}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ground-alt">
        <div className="wrap grid gap-10 py-16 md:grid-cols-3">
          {atouts.map(([t, x]) => (
            <div key={t}>
              <h2 className="font-sans text-base font-semibold">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Parlons de votre entreprise." text="Un premier échange de 20 minutes, gratuit, pour identifier vos priorités."
        href="/contact/?sujet=entreprise" label="Réserver un appel" />
    </>
  );
}
