import type { Metadata } from 'next';
import Link from 'next/link';
import './aplats.css';
import { Recit } from '@/components/aplats/Recit';
import { Vu } from '@/components/aplats/Vu';
import { Chemin, Exposition, Motif } from '@/components/aplats/Motifs';
import { Cover } from '@/components/Cover';
import { formatDate, getArticles, getMetiers } from '@/lib/content';
import { lignes, programmeTerritoire } from '@/lib/offres';
import { getRubrique } from '@/lib/rubriques';
import { pillars } from '@/lib/site';

export const metadata: Metadata = { title: 'Accueil, piste Aplats' };

/**
 * Piste « Aplats » : principes relevés sur des sites japonais (un aplat par écran, la phrase comme image,
 * le vide, une seule forme tenue de bout en bout), appliqués aux contenus de l'accueil actuel.
 * La forme : le disque. Un disque = un emploi ; le jaune = celui du lecteur.
 */
export default function AplatsPage() {
  const articles = getArticles().slice(0, 3);
  const metiers = getMetiers();
  return (
    <div className="aplats">
      <Recit />

      {/* Quatre portes : des bandes verticales qui s'ouvrent */}
      <section className="ap-portes" aria-labelledby="ap-portes-t">
        <h2 id="ap-portes-t" className="ap-geant">
          <span>Comprendre,</span> <span className="ret-2">se préparer,</span> <span className="ret-1">agir.</span>
        </h2>
        <p className="ap-portes-sous">Quatre portes, selon qui vous êtes.</p>
        <ul className="portes">
          {lignes.map((l) => (
            <li key={l.slug} className={`porte porte-${l.slug}`}>
              <Link href={l.href}>
                <span className="porte-n" aria-hidden="true">{Number(pillars.find((p) => p.pillar!.slug === l.slug)!.pillar!.n)}</span>
                <span className="porte-nom">{l.name}</span>
                <span className="porte-corps">
                  <Motif slug={l.slug} />
                  <span className="porte-texte">
                    <span className="porte-claim">{l.claim}</span>
                    <span className="porte-public">{l.public}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Les chiffres : surfaces proportionnelles */}
      <section className="ap-chiffres" aria-labelledby="ap-chiffres-t">
        <h2 id="ap-chiffres-t" className="ap-grand">Des emplois disparaissent, d’autres apparaissent. Tout l’enjeu est de savoir de quel côté est le vôtre.</h2>
        <Vu className="balance">
          <p className="disque disque-moins"><span className="disque-n">92&nbsp;M</span><span>d’emplois supprimés dans le monde d’ici 2030.</span></p>
          <p className="disque disque-plus"><span className="disque-n">170&nbsp;M</span><span>d’emplois créés sur la même période.</span></p>
          <i aria-hidden="true" className="disque-moi" />
        </Vu>
        <p className="ap-source">Surface des disques proportionnelle aux emplois. Source&nbsp;: Forum économique mondial, 2025.</p>
      </section>

      {/* Deux chemins */}
      <section className="ap-chemins" aria-labelledby="ap-chemins-t">
        <h2 id="ap-chemins-t" className="sr-only">Votre métier va changer. Deux chemins s’offrent à vous.</h2>
        <Link href="/academie/" className="chemin chemin-a">
          <Chemin type="adapter" />
          <span className="chemin-mot">S’adapter</span>
          <span className="chemin-texte">Les tâches qui changent dans votre métier, les outils à maîtriser, et les modules en ligne pour y arriver.</span>
          <span className="chemin-lien">Voir l’Académie</span>
        </Link>
        <Link href="/carriere/reconversion/" className="chemin chemin-r">
          <Chemin type="reconvertir" />
          <span className="chemin-mot">Se reconvertir</span>
          <span className="chemin-texte">Les métiers moins exposés, les passerelles depuis le vôtre, et les financements possibles.</span>
          <span className="chemin-lien">Explorer les passerelles</span>
        </Link>
      </section>

      {/* Les fiches métier, en une seule phrase */}
      <section className="ap-metiers" aria-labelledby="ap-metiers-t">
        <div className="ap-metiers-tete">
          <h2 id="ap-metiers-t">Chaque métier change à sa façon.</h2>
          <p>Voyez quelles tâches bougent dans le vôtre, et lesquelles restent.</p>
          <ul className="legende" aria-label="Exposition à l’IA">
            {(['forte', 'moyenne', 'modérée'] as const).map((n) => <li key={n}><Exposition niveau={n} />Exposition {n}</li>)}
          </ul>
        </div>
        <ul className="phrase">
          {metiers.map((m) => (
            <li key={m.slug}><Link href={`/carriere/metiers/${m.slug}/`}><Exposition niveau={m.exposure} /><span>{m.title}</span><span className="sr-only">, exposition {m.exposure}</span></Link></li>
          ))}
        </ul>
      </section>

      {/* Programme territorial */}
      <section className="ap-territoire" aria-labelledby="ap-territoire-t">
        <h2 id="ap-territoire-t" className="ap-geant"><span>Territoire prêt</span> <span className="ret-2">pour l’IA</span></h2>
        <div className="ap-territoire-intro">
          <p>Un programme de {programmeTerritoire.duration} pour préparer un territoire&nbsp;: quels métiers sont concernés chez vous, quels habitants former en priorité, comment aider les entreprises locales.</p>
          <div className="recit-actions">
            <Link href="/territoires/" className="ap-btn ap-btn-blanc">Découvrir le programme</Link>
            <Link href="/contact/?sujet=territoire" className="ap-btn ap-btn-trait">Prendre rendez-vous</Link>
          </div>
        </div>
        <ol className="etapes">
          {programmeTerritoire.etapes.map((e, i) => (
            <li key={e.t}><span className="etape-n" aria-hidden="true">{i + 1}</span><h3>{e.t}</h3><p>{e.x}</p></li>
          ))}
        </ol>
      </section>

      {/* Actualités */}
      <section className="ap-actus" aria-labelledby="ap-actus-t">
        <div className="ap-actus-tete">
          <h2 id="ap-actus-t">Dernières actualités</h2>
          <Link href="/actualites/" className="ap-lien">Toutes les actualités</Link>
        </div>
        <ul>
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/actualites/${a.slug}/`} className="actu">
                <span className="actu-meta">{getRubrique(a.rubrique)?.short}<time dateTime={a.date}>{formatDate(a.date)}</time></span>
                <span className="actu-titre">{a.title}</span>
                <Cover slug={a.slug} rubrique={a.rubrique} className="actu-image" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Fin : le disque jaune devient le bouton */}
      <section className="ap-fin" aria-labelledby="ap-fin-t">
        <h2 id="ap-fin-t" className="ap-geant"><span>Où en est</span> <span className="ret-1">votre métier&nbsp;?</span></h2>
        <Link href="/carriere/diagnostic/#diagnostic" className="fin-disque"><span>Tester mon métier</span><small>Réponse en 3 minutes</small></Link>
        <p className="fin-pro">Vous dirigez une entreprise&nbsp;? <Link href="/business/" className="ap-lien">Auditer mon entreprise</Link></p>
      </section>
    </div>
  );
}
