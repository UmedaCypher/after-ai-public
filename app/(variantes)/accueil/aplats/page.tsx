import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource-variable/stack-sans-notch';
import '@fontsource-variable/stack-sans-text';
import './aplats.css';
import { Barre } from '@/components/aplats/Barre';
import { Fils } from '@/components/aplats/Fils';
import { Heros } from '@/components/aplats/Heros';
import { Motif } from '@/components/aplats/Motif';
import { Passage } from '@/components/aplats/Passage';
import { Vu } from '@/components/aplats/Vu';
import { Cover } from '@/components/Cover';
import { formatDate, getArticles, getMetiers } from '@/lib/content';
import { lignes, programmeTerritoire } from '@/lib/offres';
import { getRubrique } from '@/lib/rubriques';

export const metadata: Metadata = { title: 'Accueil, piste Aplats' };

/** Six métiers en vitrine, deux par niveau d'exposition ; les autres sont dans les fiches. */
const vitrine = ['comptable', 'developpeur', 'juriste', 'monteur-video', 'agent-immobilier', 'commercial'];
const degre = { forte: 3, moyenne: 2, 'modérée': 1 } as const;

/**
 * Piste « Aplats », deuxième version : le titre, le portrait, les textes et l'ordre de l'accueil actuel,
 * remis en page avec des aplats tramés, des filets et des formes qui pivotent par crans.
 * Le motif commun est le fil : cent fils pour cent emplois (Jacquard, 1801, sans l'écrire).
 */
export default function AplatsPage() {
  const articles = getArticles().slice(0, 3);
  const metiers = getMetiers();
  const choisis = vitrine.flatMap((s) => metiers.find((m) => m.slug === s) ?? []);
  return (
    <div className="aplats">
      <Barre />
      <Heros niveaux={Object.fromEntries(metiers.map((m) => [m.slug, m.exposure]))} />

      <section className="portes" aria-labelledby="ap-portes-t">
        <h2 id="ap-portes-t">Comprendre, se préparer, agir. <span>Quatre portes, selon qui vous êtes.</span></h2>
        <ul>
          {lignes.map((l) => (
            <li key={l.slug}>
              <Link href={l.href} className={`porte porte-${l.slug}`}>
                <Motif nom={l.slug} />
                <span className="porte-texte">
                  <span className="porte-nom">{l.name}</span>
                  <span className="porte-claim">{l.claim}</span>
                  <span className="porte-public">{l.public}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Passage de="lavande" vers="marine" type="lames" />
      <Fils />
      <Passage de="marine" vers="lavande" type="points" />

      <section className="chemins" aria-labelledby="ap-chemins-t">
        <h2 id="ap-chemins-t">Votre métier va changer. <span>Deux chemins s’offrent à vous.</span></h2>
        <div>
          <Link href="/academie/" className="chemin chemin-a">
            <Motif nom="adapter" />
            <span className="chemin-texte"><b>S’adapter</b><span>Les tâches qui changent dans votre métier, les outils à maîtriser, et les modules en ligne pour y arriver.</span><i>Voir l’Académie</i></span>
          </Link>
          <Link href="/carriere/reconversion/" className="chemin chemin-r">
            <Motif nom="reconvertir" />
            <span className="chemin-texte"><b>Se reconvertir</b><span>Les métiers moins exposés, les passerelles depuis le vôtre, et les financements possibles.</span><i>Explorer les passerelles</i></span>
          </Link>
        </div>
      </section>

      <section className="metiers-ap" aria-labelledby="ap-metiers-t">
        <div>
          <h2 id="ap-metiers-t">Chaque métier change à sa façon.</h2>
          <p>Voyez quelles tâches bougent dans le vôtre, et lesquelles restent.</p>
          <Link href="/carriere/diagnostic/#fiches" className="bt bt-trait">Voir les {metiers.length} fiches métier</Link>
        </div>
        <Vu className="jauges">
          <ul>
            {choisis.map((m, i) => (
              <li key={m.slug} style={{ '--i': i } as React.CSSProperties}>
                <Link href={`/carriere/metiers/${m.slug}/`}>
                  <span>{m.title}</span>
                  <span className={`jauge j${degre[m.exposure]}`} aria-hidden="true"><i /><i /><i /></span>
                  <small>Exposition {m.exposure}</small>
                </Link>
              </li>
            ))}
          </ul>
        </Vu>
      </section>

      <Passage de="lavande" vers="glacier" type="tuiles" />
      <section className="territoire-ap" aria-labelledby="ap-territoire-t">
        <div>
          <h2 id="ap-territoire-t">{programmeTerritoire.name}. <span>Un programme de {programmeTerritoire.duration} pour préparer un territoire.</span></h2>
          <p>Quels métiers sont concernés chez vous, quels habitants former en priorité, comment aider les entreprises locales.</p>
          <div className="actions">
            <Link href="/territoires/" className="bt bt-plein">Découvrir le programme</Link>
            <Link href="/contact/?sujet=territoire" className="bt bt-trait">Prendre rendez-vous</Link>
          </div>
        </div>
        <ol>
          {programmeTerritoire.etapes.map((e) => <li key={e.t}><h3>{e.t}</h3><p>{e.x}</p></li>)}
        </ol>
      </section>
      <Passage de="glacier" vers="lavande" type="points" />

      <section className="actus-ap" aria-labelledby="ap-actus-t">
        <div className="actus-tete"><h2 id="ap-actus-t">Dernières actualités</h2><Link href="/actualites/" className="lien">Toutes les actualités</Link></div>
        <ul>
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/actualites/${a.slug}/`} className="actu">
                <span className="actu-cadre"><Cover slug={a.slug} rubrique={a.rubrique} className="actu-image" /></span>
                <span className="actu-meta">{getRubrique(a.rubrique)?.short}<time dateTime={a.date}>{formatDate(a.date)}</time></span>
                <span className="actu-titre">{a.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Passage de="lavande" vers="bleu" type="tuiles" />
      <section className="fin-ap" data-nuit aria-labelledby="ap-fin-t">
        <Motif nom="bouquet" />
        <div>
          <h2 id="ap-fin-t">Où en est votre métier&nbsp;? <span>Réponse en 3 minutes.</span></h2>
          <p>Un diagnostic gratuit&nbsp;: ce qui va changer, ce qui restera, et vers quoi vous tourner si besoin.</p>
          <div className="actions">
            <Link href="/carriere/diagnostic/#diagnostic" className="bt bt-clair">Tester mon métier</Link>
            <Link href="/business/" className="bt bt-trait">Auditer mon entreprise</Link>
          </div>
        </div>
      </section>
      <Passage de="bleu" vers="marine" type="lames" />
    </div>
  );
}
