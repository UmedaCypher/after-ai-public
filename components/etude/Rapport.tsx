import type { ReactNode } from 'react';
import { Logo } from '@/components/Logo';
import { gabaritLabel, niveauLabel, type Chiffre, type Etude, type Niveau } from '@/lib/etudes/types';

/**
 * Rendu A4 d'une étude. Chaque <Page> fait 210 × 297 mm : à l'écran elles s'affichent comme des feuilles,
 * à l'impression (« Enregistrer en PDF ») chacune devient une page du PDF.
 */

const fmt = (n: number) => n.toLocaleString('fr-FR');
const dateLongue = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

export const niveauCouleur: Record<Niveau, string> = { transforme: '#1d4fd6', augmente: '#86a8ff', 'peu-expose': '#dce2ec' };

function Page({ etude, n, bloc, children, dark = false }: { etude: Etude; n: number; bloc?: string; children: ReactNode; dark?: boolean }) {
  return (
    <section className={`etude-page ${dark ? 'etude-page-dark' : ''}`}>
      {!dark && (
        <header className="flex items-center justify-between border-b border-line pb-[4mm] text-[8.5pt] text-muted">
          <span className="font-mono">{bloc}</span>
          <span className="font-mono">{gabaritLabel[etude.gabarit]} · {etude.perimetre.nom}</span>
        </header>
      )}
      <div className="flex-1 pt-[8mm]">{children}</div>
      <footer className={`flex items-center justify-between pt-[4mm] text-[8pt] ${dark ? 'text-steel-500' : 'border-t border-line text-muted'}`}>
        <span>Institut 1801 · institut1801.fr</span>
        {etude.exemple && <span className="etude-exemple">Maquette · données locales fictives</span>}
        <span className="font-mono tabular-nums">{n}</span>
      </footer>
    </section>
  );
}

function Titre({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-[7mm]">
      <p className="font-mono text-[9pt] font-medium text-pole-territoires-ink">{label}</p>
      <h2 className="mt-[2mm] text-[22pt] leading-[1.1]">{children}</h2>
    </div>
  );
}

function Cite({ ids, etude }: { ids: string[]; etude: Etude }) {
  const nums = ids.map((id) => etude.sources.findIndex((s) => s.id === id) + 1).filter((x) => x > 0);
  return nums.length ? <sup className="ml-[0.5mm] font-mono text-[6.5pt] text-blue-deep">[{nums.join(',')}]</sup> : null;
}

function ChiffreCard({ c, etude, grand = false }: { c: Chiffre; etude: Etude; grand?: boolean }) {
  return (
    <div className="border-t-2 border-ink pt-[3mm]">
      <p className={`${grand ? 'text-[26pt]' : 'text-[20pt]'} font-semibold leading-none tracking-[-0.03em] tabular-nums`}>{c.valeur}<Cite ids={c.source} etude={etude} /></p>
      <p className="mt-[2mm] text-[9pt] leading-snug text-ink-2">{c.libelle}</p>
    </div>
  );
}

function Barres({ data, max, couleur = '#2f6bff' }: { data: { nom: string; valeur: number }[]; max?: number; couleur?: string }) {
  const m = max ?? Math.max(...data.map((d) => d.valeur));
  return (
    <ul className="space-y-[2.2mm]">
      {data.map((d) => (
        <li key={d.nom} className="grid grid-cols-[48mm_1fr_16mm] items-center gap-[3mm] text-[9pt]">
          <span className="truncate text-ink-2">{d.nom}</span>
          <span className="h-[3.6mm] rounded-[1mm] bg-steel-100">
            <span className="block h-full rounded-[1mm]" style={{ width: `${(d.valeur / m) * 100}%`, background: couleur }} />
          </span>
          <span className="text-right font-mono tabular-nums">{fmt(d.valeur)}</span>
        </li>
      ))}
    </ul>
  );
}

function Repartition({ r }: { r: Record<Niveau, number> }) {
  const total = Object.values(r).reduce((a, b) => a + b, 0);
  const niveaux = Object.keys(r) as Niveau[];
  return (
    <div>
      <div className="flex h-[12mm] overflow-hidden rounded-[1.5mm]">
        {niveaux.map((n) => <span key={n} style={{ width: `${(r[n] / total) * 100}%`, background: niveauCouleur[n] }} />)}
      </div>
      <ul className="mt-[4mm] grid grid-cols-3 gap-[4mm]">
        {niveaux.map((n) => (
          <li key={n}>
            <span className="flex items-center gap-[2mm] text-[9pt] text-ink-2"><span className="inline-block size-[3mm] rounded-full" style={{ background: niveauCouleur[n] }} />{niveauLabel[n]}</span>
            <p className="mt-[1mm] text-[18pt] font-semibold tabular-nums">{fmt(r[n])}</p>
            <p className="font-mono text-[8.5pt] text-muted">{((r[n] / total) * 100).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} % des emplois</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Pastille({ niveau }: { niveau: Niveau }) {
  return (
    <span className="inline-flex items-center gap-[1.5mm] whitespace-nowrap text-[8.5pt]">
      <span className="inline-block size-[2.6mm] rounded-full" style={{ background: niveauCouleur[niveau] }} />{niveauLabel[niveau]}
    </span>
  );
}

export function Rapport({ etude }: { etude: Etude }) {
  const e = etude;
  let n = 0;
  const p = () => ++n;
  const maxScenario = Math.max(...e.scenarios.liste.map((s) => s.transformes2030 + s.augmentes2030));

  return (
    <div className="etude">
      {/* 0. Couverture */}
      <Page etude={e} n={p()} dark>
        <div className="flex h-full flex-col">
          <Logo inverse />
          <div className="mt-auto">
            <p className="font-mono text-[10pt] text-pole-territoires">Territoires · {gabaritLabel[e.gabarit]}</p>
            <h1 className="mt-[5mm] max-w-[150mm] text-[36pt] leading-[1.02] text-white">{e.titre}</h1>
            <p className="mt-[6mm] max-w-[140mm] text-[13pt] leading-snug text-steel-300">{e.sousTitre}</p>
          </div>
          <dl className="mt-[22mm] grid grid-cols-3 gap-[6mm] border-t border-white/15 pt-[5mm] text-[9pt]">
            <div><dt className="text-steel-500">Commanditaire</dt><dd className="mt-[1mm] text-white">{e.commanditaire}</dd></div>
            <div><dt className="text-steel-500">Périmètre</dt><dd className="mt-[1mm] text-white">{e.perimetre.type}, {fmt(e.perimetre.population)} habitants</dd></div>
            <div><dt className="text-steel-500">Édition</dt><dd className="mt-[1mm] text-white">{dateLongue(e.date)} · {e.version}</dd></div>
          </dl>
        </div>
      </Page>

      {/* 1. Synthèse */}
      <Page etude={e} n={p()} bloc="01 · Synthèse pour les décideurs">
        <Titre label="L’essentiel en une page">Ce qu’il faut retenir</Titre>
        <div className="grid grid-cols-5 gap-[4mm]">{e.synthese.chiffres.map((c) => <ChiffreCard key={c.libelle} c={c} etude={e} />)}</div>
        <h3 className="mt-[10mm] text-[12pt]">Trois constats</h3>
        <ol className="mt-[3mm] space-y-[3mm]">
          {e.synthese.messages.map((m, i) => (
            <li key={m} className="grid grid-cols-[8mm_1fr] text-[10.5pt] leading-snug"><span className="font-mono text-blue">0{i + 1}</span><span>{m}</span></li>
          ))}
        </ol>
        <div className="mt-[9mm] rounded-[2mm] bg-ground-alt p-[6mm]">
          <h3 className="text-[12pt]">Cinq recommandations</h3>
          <ol className="mt-[3mm] space-y-[2.5mm]">
            {e.synthese.recommandations.map((r, i) => (
              <li key={r} className="grid grid-cols-[8mm_1fr] text-[10pt] leading-snug text-ink-2"><span className="font-mono text-pole-territoires-ink">{i + 1}.</span><span>{r}</span></li>
            ))}
          </ol>
        </div>
      </Page>

      {/* 2. Contexte */}
      <Page etude={e} n={p()} bloc="02 · Ce que l’IA change dans le travail">
        <Titre label="Contexte">L’IA transforme des tâches avant de transformer des métiers</Titre>
        <div className="grid grid-cols-[1fr_52mm] gap-[10mm]">
          <div className="space-y-[4mm] text-[10.5pt] leading-relaxed text-ink-2">{e.contexte.paragraphes.map((t) => <p key={t}>{t}</p>)}</div>
          <div className="space-y-[8mm]">{e.contexte.chiffres.map((c) => <ChiffreCard key={c.libelle} c={c} etude={e} grand />)}</div>
        </div>
      </Page>

      {/* 3. Portrait */}
      <Page etude={e} n={p()} bloc="03 · Portrait du territoire">
        <Titre label="Le territoire">{fmt(e.perimetre.emplois)} emplois, un tissu tourné vers les services</Titre>
        <p className="max-w-[160mm] text-[10.5pt] leading-relaxed text-ink-2">{e.portrait.texte}</p>
        <h3 className="mt-[9mm] text-[11pt]">Emplois par secteur<Cite ids={e.portrait.source} etude={e} /></h3>
        <div className="mt-[4mm]"><Barres data={e.portrait.secteurs.map((s) => ({ nom: s.nom, valeur: s.emplois }))} /></div>
        <div className="mt-[10mm] grid grid-cols-3 gap-[6mm]">{e.portrait.indicateurs.map((c) => <ChiffreCard key={c.libelle} c={c} etude={e} />)}</div>
      </Page>

      {/* 4. Exposition */}
      <Page etude={e} n={p()} bloc="04 · Exposition des emplois à l’IA">
        <Titre label="Exposition">Un emploi sur sept fortement transformé d’ici 2030</Titre>
        <p className="max-w-[165mm] text-[10.5pt] leading-relaxed text-ink-2">{e.exposition.texte}<Cite ids={e.exposition.source} etude={e} /></p>
        <div className="mt-[8mm]"><Repartition r={e.exposition.repartition} /></div>
        <table className="mt-[9mm] w-full text-left text-[9pt]">
          <thead className="border-b border-ink font-mono text-[8pt] text-muted">
            <tr><th className="py-[2mm] font-medium">Métier</th><th className="pr-[3mm] font-medium">Emplois</th><th className="pr-[3mm] font-medium">Niveau</th><th className="font-medium">Ce qui change</th></tr>
          </thead>
          <tbody>
            {e.exposition.metiers.map((m) => (
              <tr key={m.metier} className="border-b border-line align-top">
                <td className="py-[2mm] pr-[3mm] font-medium">{m.metier}</td>
                <td className="py-[2mm] pr-[3mm] font-mono tabular-nums">{fmt(m.emplois)}</td>
                <td className="py-[2mm] pr-[3mm]"><Pastille niveau={m.niveau} /></td>
                <td className="py-[2mm] text-ink-2">{m.tendance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Page>

      {/* 5. Zooms */}
      {e.zooms.map((z, i) => (
        <Page key={z.titre} etude={e} n={p()} bloc={`05 · Zoom ${i + 1} sur ${e.zooms.length}`}>
          <Titre label={`${fmt(z.emplois)} emplois`}>{z.titre}</Titre>
          <Pastille niveau={z.niveau} />
          <p className="mt-[5mm] max-w-[165mm] text-[11pt] leading-relaxed text-ink-2">{z.constat}</p>
          <div className="mt-[9mm] grid grid-cols-2 gap-[6mm]">
            <div className="rounded-[2mm] border border-line p-[5mm]">
              <h3 className="text-[11pt]">Les tâches qui changent</h3>
              <ul className="mt-[3mm] space-y-[2mm] text-[10pt] text-ink-2">{z.taches.change.map((t) => <li key={t}>· {t}</li>)}</ul>
            </div>
            <div className="rounded-[2mm] border border-line p-[5mm]">
              <h3 className="text-[11pt]">Ce qui reste humain</h3>
              <ul className="mt-[3mm] space-y-[2mm] text-[10pt] text-ink-2">{z.taches.reste.map((t) => <li key={t}>· {t}</li>)}</ul>
            </div>
            <div className="rounded-[2mm] bg-blue-soft p-[5mm]">
              <h3 className="text-[11pt]">Compétences à acquérir</h3>
              <ul className="mt-[3mm] space-y-[2mm] text-[10pt] text-ink-2">{z.competences.map((t) => <li key={t}>· {t}</li>)}</ul>
            </div>
            <div className="rounded-[2mm] bg-ground-alt p-[5mm]">
              <h3 className="text-[11pt]">Passerelles possibles</h3>
              <ul className="mt-[3mm] space-y-[2mm] text-[10pt] text-ink-2">{z.passerelles.map((t) => <li key={t}>· {t}</li>)}</ul>
            </div>
          </div>
        </Page>
      ))}

      {/* 6. Capacité d'adaptation */}
      <Page etude={e} n={p()} bloc="06 · Capacité d’adaptation">
        <Titre label="Publics et acteurs">Qui aura besoin d’être accompagné, et par qui</Titre>
        <p className="max-w-[165mm] text-[10.5pt] leading-relaxed text-ink-2">{e.adaptation.texte}</p>
        <ul className="mt-[8mm] grid grid-cols-2 gap-[5mm]">
          {e.adaptation.publics.map((pub) => (
            <li key={pub.nom} className="border-t-2 border-ink pt-[3mm]">
              <h3 className="text-[11pt]">{pub.nom}</h3>
              <p className="mt-[1.5mm] text-[9.5pt] leading-snug text-ink-2">{pub.constat}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-[10mm] text-[11pt]">Acteurs mobilisables</h3>
        <ul className="mt-[3mm] flex flex-wrap gap-[2mm]">
          {e.adaptation.acteurs.map((a) => <li key={a} className="rounded-full border border-line-strong px-[3mm] py-[1mm] text-[9pt]">{a}</li>)}
        </ul>
      </Page>

      {/* 7. Scénarios */}
      <Page etude={e} n={p()} bloc="07 · Scénarios 2030">
        <Titre label="Horizon 2030">Trois scénarios pour dimensionner l’action</Titre>
        <p className="max-w-[165mm] text-[10.5pt] leading-relaxed text-ink-2">{e.scenarios.texte}</p>
        <div className="mt-[10mm] space-y-[7mm]">
          {e.scenarios.liste.map((s) => (
            <div key={s.nom}>
              <div className="flex items-baseline justify-between">
                <h3 className="text-[12pt]">{s.nom}</h3>
                <span className="text-[9pt] text-muted">{s.hypothese}</span>
              </div>
              <div className="mt-[2mm] flex h-[8mm] overflow-hidden rounded-[1mm] bg-steel-50">
                <span style={{ width: `${(s.transformes2030 / maxScenario) * 100}%`, background: niveauCouleur.transforme }} />
                <span style={{ width: `${(s.augmentes2030 / maxScenario) * 100}%`, background: niveauCouleur.augmente }} />
              </div>
              <p className="mt-[1.5mm] font-mono text-[8.5pt] text-ink-2">{fmt(s.transformes2030)} transformés · {fmt(s.augmentes2030)} augmentés</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 8. Plan d'action */}
      <Page etude={e} n={p()} bloc="08 · Plan d’action">
        <Titre label="Recommandations">Cinq actions pour préparer le territoire</Titre>
        <p className="max-w-[165mm] text-[10.5pt] leading-relaxed text-ink-2">{e.plan.texte}</p>
        <ol className="mt-[7mm] border-t border-ink">
          {e.plan.actions.map((a, i) => (
            <li key={a.titre} className="grid grid-cols-[9mm_1fr_44mm] gap-[4mm] border-b border-line py-[4mm]">
              <span className="font-mono text-[10pt] text-blue">0{i + 1}</span>
              <div>
                <h3 className="text-[11.5pt]">{a.titre} <span className="ml-[2mm] rounded-full bg-steel-100 px-[2mm] py-[0.5mm] align-middle font-mono text-[7.5pt] font-medium text-ink-2">Priorité {a.priorite}</span></h3>
                <p className="mt-[1.5mm] text-[9.5pt] leading-snug text-ink-2">{a.detail}</p>
              </div>
              <dl className="space-y-[1mm] text-[8.5pt]">
                <div><dt className="inline text-muted">Pilote : </dt><dd className="inline">{a.pilote}</dd></div>
                <div><dt className="inline text-muted">Délai : </dt><dd className="inline">{a.delai}</dd></div>
                <div><dt className="inline text-muted">Coût : </dt><dd className="inline">{a.cout}</dd></div>
              </dl>
            </li>
          ))}
        </ol>
      </Page>

      {/* Annexes */}
      <Page etude={e} n={p()} bloc="Annexes · Méthode et sources">
        <Titre label="Annexes">Méthode, limites et sources</Titre>
        <h3 className="text-[11pt]">Méthode</h3>
        <ul className="mt-[3mm] space-y-[2mm] text-[9.5pt] leading-snug text-ink-2">{e.methode.map((t) => <li key={t}>· {t}</li>)}</ul>
        <h3 className="mt-[7mm] text-[11pt]">Limites</h3>
        <ul className="mt-[3mm] space-y-[2mm] text-[9.5pt] leading-snug text-ink-2">{e.limites.map((t) => <li key={t}>· {t}</li>)}</ul>
        <h3 className="mt-[7mm] text-[11pt]">Sources</h3>
        <ol className="mt-[3mm] space-y-[2mm] text-[9pt] leading-snug">
          {e.sources.map((s, i) => (
            <li key={s.id} className="grid grid-cols-[8mm_1fr]">
              <span className="font-mono text-blue-deep">[{i + 1}]</span>
              <span>{s.editeur}, <em>{s.titre}</em>, {s.annee}.{s.url && <> <a href={s.url} className="break-all text-blue-deep underline">{s.url}</a></>}</span>
            </li>
          ))}
        </ol>
      </Page>
    </div>
  );
}
