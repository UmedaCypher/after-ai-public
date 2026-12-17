import { notFound } from 'next/navigation';
import { etude, getTerritoire, pct } from '@/lib/etudes-idf';
import { site } from '@/lib/site';
import { Entete, Feuille, FicheCorps, NotionsCompactes } from '@/components/etude-idf/Rapport';
import { recommandations } from '@/components/etude-idf/Blocs';

export const dynamicParams = false;
export function generateStaticParams() {
  return etude.territoires.map((t) => ({ territoire: t.slug }));
}

/** Fiche territoire imprimable (2 pages A4), source des PDF envoyés aux collectivités. */
export default async function FicheImprimable({ params }: { params: Promise<{ territoire: string }> }) {
  const t = getTerritoire((await params).territoire);
  if (!t) notFound();
  const titre = `Fiche ${t.nom}`;
  return (
    <main>
      <Feuille n={1} titre={titre}>
        <p className="mb-6 font-mono text-[8.5pt] text-muted">{site.name} · Observatoire · {etude.titre} · {etude.millesime}</p>
        <FicheCorps t={t} />
      </Feuille>
      <Feuille n={2} titre={titre}>
        <Entete kicker="Lire ce chiffre" titre="Exposé ne veut pas dire menacé." />
        <div className="mt-6"><NotionsCompactes /></div>
        <h3 className="mt-9">Trois pistes d’action</h3>
        <div className="mt-3 space-y-4">
          {recommandations.slice(0, 3).map(([r, x]) => (
            <div key={r}><p className="text-[10pt] font-semibold">{r}</p><p className="mt-1 text-[9.5pt] leading-relaxed text-ink-2">{x}</p></div>
          ))}
        </div>
        <h3 className="mt-9">Méthode en bref</h3>
        <p className="mt-2 text-[9pt] leading-relaxed text-ink-2">« Fortement exposé »&nbsp;: métier classé aux niveaux 3 ou 4 de l’indice d’exposition à l’IA générative de l’OIT (2025), rapporté aux métiers français par la table de correspondance de l’INSEE, puis aux actifs occupés résidents du recensement 2022. {t.mesure === 'estimation'
          ? `Pour ${t.nom}, le métier détaillé n’étant pas diffusé, le profil est estimé à partir de la composition des actifs par catégorie sociale et secteur d’activité, commune par commune (couverture ${pct(t.couverture, 0)} de la population)\u00a0; testée sur les départements, l’estimation s’écarte de ${(etude.validation.ecart_max * 100).toLocaleString('fr-FR')} point au plus de la mesure directe.`
          : 'Pour Paris, la mesure est directe.'} Méthode complète, sources et limites&nbsp;: {site.url.replace('https://', '')}/observatoire/ia-emploi-ile-de-france/</p>
        <div className="mt-auto rounded-xl bg-ground-dark p-6 text-white">
          <p className="text-[13pt] font-semibold">Un diagnostic complet pour {t.nom}&nbsp;?</p>
          <p className="mt-2 text-[9.5pt] leading-relaxed text-steel-300">Emplois implantés sur le territoire, besoins de recrutement des entreprises, compétences à développer, plan d’action. Livré en rapport écrit. {site.url.replace('https://', '')}/contact</p>
        </div>
        <p className="mt-4 text-[7.5pt] leading-relaxed text-muted">Adaptation de travaux de l’OIT (CC BY 4.0), non revue ni approuvée par l’OIT. Données INSEE et IGN, Licence ouverte.</p>
      </Feuille>
    </main>
  );
}
