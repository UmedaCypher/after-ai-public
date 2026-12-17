import type { Etude, Niveau } from './types';
import { gabaritLabel, niveauLabel } from './types';

/**
 * Diaporama de restitution (PPTX), construit dans le navigateur à partir des mêmes données que le rapport.
 * Graphiques natifs PowerPoint (modifiables par le client), police Arial pour s'afficher partout.
 */

const C = { ink: '0B0E14', ink2: '3D4658', muted: '646D80', line: 'E3E7EE', alt: 'F4F6F9', blue: '2F6BFF', blueDeep: '1D4FD6', green: '0C7A4C', dark: '0A0C10', steel: '7D889C' };
const couleur: Record<Niveau, string> = { transforme: '1D4FD6', augmente: '86A8FF', 'peu-expose': 'DCE2EC' };
const F = 'Arial';
const fmt = (n: number) => n.toLocaleString('fr-FR');

export async function telechargerPptx(e: Etude) {
  const { default: PptxGenJS } = await import('pptxgenjs');
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13,33 × 7,5 pouces
  pptx.title = e.titre;
  pptx.company = 'Institut 1801';
  pptx.author = 'Institut 1801';

  const W = 13.33;
  const pied = e.exemple ? 'Institut 1801 · Maquette, données locales fictives' : 'Institut 1801 · institut1801.fr';
  let n = 0;

  const page = (bloc: string, titre: string) => {
    const s = pptx.addSlide();
    n += 1;
    s.background = { color: 'FFFFFF' };
    s.addText(bloc, { x: 0.6, y: 0.35, w: 8, h: 0.3, fontFace: F, fontSize: 10, color: C.green });
    s.addText(titre, { x: 0.6, y: 0.65, w: W - 1.2, h: 0.9, fontFace: F, fontSize: 28, bold: true, color: C.ink, valign: 'top' });
    s.addShape('line', { x: 0.6, y: 7.0, w: W - 1.2, h: 0, line: { color: C.line, width: 0.75 } });
    s.addText(pied, { x: 0.6, y: 7.05, w: 8, h: 0.3, fontFace: F, fontSize: 9, color: C.muted });
    s.addText(String(n), { x: W - 1.6, y: 7.05, w: 1, h: 0.3, fontFace: F, fontSize: 9, color: C.muted, align: 'right' });
    return s;
  };

  // Couverture
  {
    const s = pptx.addSlide();
    n += 1;
    s.background = { color: C.dark };
    s.addText('Institut 1801', { x: 0.6, y: 0.5, w: 5, h: 0.4, fontFace: F, fontSize: 16, bold: true, color: 'FFFFFF' });
    s.addText(`Territoires · ${gabaritLabel[e.gabarit]}`, { x: 0.6, y: 3.0, w: 10, h: 0.4, fontFace: F, fontSize: 14, color: '1FAE6E' });
    s.addText(e.titre, { x: 0.6, y: 3.4, w: 11, h: 1.4, fontFace: F, fontSize: 40, bold: true, color: 'FFFFFF', valign: 'top' });
    s.addText(e.sousTitre, { x: 0.6, y: 4.9, w: 10, h: 0.8, fontFace: F, fontSize: 18, color: 'C2CBD9', valign: 'top' });
    s.addText(`${e.commanditaire} · ${new Date(`${e.date}T12:00:00`).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}`, { x: 0.6, y: 6.7, w: 11, h: 0.4, fontFace: F, fontSize: 11, color: C.steel });
  }

  // Synthèse : chiffres clés
  {
    const s = page('01 · Synthèse', 'Ce qu’il faut retenir');
    const cs = e.synthese.chiffres;
    const w = (W - 1.2 - 0.3 * (cs.length - 1)) / cs.length;
    cs.forEach((c, i) => {
      const x = 0.6 + i * (w + 0.3);
      s.addShape('rect', { x, y: 2.0, w, h: 0.04, fill: { color: C.ink } });
      s.addText(c.valeur, { x, y: 2.15, w, h: 0.8, fontFace: F, fontSize: 32, bold: true, color: C.ink });
      s.addText(c.libelle, { x, y: 2.95, w, h: 1.0, fontFace: F, fontSize: 12, color: C.ink2, valign: 'top' });
    });
    s.addText(e.synthese.messages.map((m) => ({ text: m, options: { bullet: { type: 'number' }, paraSpaceAfter: 8 } })), { x: 0.6, y: 4.3, w: W - 1.2, h: 2.5, fontFace: F, fontSize: 14, color: C.ink, valign: 'top' });
  }

  // Recommandations
  {
    const s = page('01 · Synthèse', 'Cinq recommandations');
    s.addText(e.synthese.recommandations.map((r) => ({ text: r, options: { bullet: { type: 'number' }, paraSpaceAfter: 12 } })), { x: 0.6, y: 1.8, w: W - 1.2, h: 4.8, fontFace: F, fontSize: 18, color: C.ink, valign: 'top' });
  }

  // Portrait : graphique en barres natif
  {
    const s = page('03 · Portrait du territoire', `${fmt(e.perimetre.emplois)} emplois sur le territoire`);
    s.addText(e.portrait.texte, { x: 0.6, y: 1.7, w: 4.6, h: 4.8, fontFace: F, fontSize: 14, color: C.ink2, valign: 'top' });
    const sect = [...e.portrait.secteurs].reverse();
    s.addChart('bar', [{ name: 'Emplois', labels: sect.map((x) => x.nom), values: sect.map((x) => x.emplois) }], {
      x: 5.6, y: 1.6, w: 7.1, h: 5.2, barDir: 'bar', chartColors: [C.blue], showValue: true, dataLabelFontSize: 10, dataLabelFormatCode: '# ##0',
      catAxisLabelFontSize: 11, catAxisLabelFontFace: F, valAxisHidden: true, valGridLine: { style: 'none' }, catAxisLineShow: false, dataLabelFontFace: F,
    });
  }

  // Exposition : répartition + métiers
  {
    const s = page('04 · Exposition à l’IA', 'Combien d’emplois sont concernés');
    const r = e.exposition.repartition;
    const niv = Object.keys(r) as Niveau[];
    s.addChart('doughnut', [{ name: 'Emplois', labels: niv.map((k) => niveauLabel[k]), values: niv.map((k) => r[k]) }], {
      x: 0.4, y: 1.6, w: 5.2, h: 5.2, chartColors: niv.map((k) => couleur[k]), holeSize: 58, showLegend: true, legendPos: 'b', legendFontSize: 11, legendFontFace: F,
      showPercent: true, showValue: false, dataLabelColor: C.ink, dataLabelFontSize: 11,
    });
    const rows = [
      ['Métier', 'Emplois', 'Niveau'].map((t) => ({ text: t, options: { bold: true, color: C.muted, fontSize: 10 } })),
      ...e.exposition.metiers.map((m) => [{ text: m.metier }, { text: fmt(m.emplois), options: { align: 'right' as const } }, { text: niveauLabel[m.niveau], options: { color: m.niveau === 'transforme' ? C.blueDeep : C.ink2 } }]),
    ];
    s.addTable(rows, { x: 6.0, y: 1.7, w: 6.7, colW: [3.6, 1.1, 2.0], fontFace: F, fontSize: 11, color: C.ink, border: { type: 'solid', color: C.line, pt: 0.5 }, rowH: 0.42 });
  }

  // Zooms
  e.zooms.forEach((z, i) => {
    const s = page(`05 · Zoom ${i + 1}`, z.titre);
    s.addText(`${fmt(z.emplois)} emplois · ${niveauLabel[z.niveau]}`, { x: 0.6, y: 1.55, w: 8, h: 0.35, fontFace: F, fontSize: 12, color: C.blueDeep });
    s.addText(z.constat, { x: 0.6, y: 2.0, w: W - 1.2, h: 0.9, fontFace: F, fontSize: 15, color: C.ink2, valign: 'top' });
    const cols: [string, string[], string][] = [['Ce qui change', z.taches.change, C.alt], ['Ce qui reste humain', z.taches.reste, C.alt], ['Compétences', z.competences, 'EAF0FF'], ['Passerelles', z.passerelles, C.alt]];
    const w = (W - 1.2 - 0.3 * 3) / 4;
    cols.forEach(([t, items, bg], j) => {
      const x = 0.6 + j * (w + 0.3);
      s.addShape('rect', { x, y: 3.2, w, h: 3.5, fill: { color: bg } });
      s.addText(t, { x: x + 0.2, y: 3.35, w: w - 0.4, h: 0.4, fontFace: F, fontSize: 13, bold: true, color: C.ink });
      s.addText(items.map((it) => ({ text: it, options: { bullet: true, paraSpaceAfter: 6 } })), { x: x + 0.2, y: 3.8, w: w - 0.4, h: 2.7, fontFace: F, fontSize: 12, color: C.ink2, valign: 'top' });
    });
  });

  // Scénarios : barres empilées natives
  {
    const s = page('07 · Scénarios 2030', 'Trois scénarios pour dimensionner l’action');
    const l = e.scenarios.liste;
    s.addChart('bar', [
      { name: niveauLabel.transforme, labels: l.map((x) => x.nom), values: l.map((x) => x.transformes2030) },
      { name: niveauLabel.augmente, labels: l.map((x) => x.nom), values: l.map((x) => x.augmentes2030) },
    ], {
      x: 0.6, y: 1.7, w: 7.5, h: 5.0, barDir: 'col', barGrouping: 'stacked', chartColors: [couleur.transforme, couleur.augmente], showLegend: true, legendPos: 'b', legendFontFace: F,
      showValue: true, dataLabelFontSize: 10, dataLabelFormatCode: '# ##0', valGridLine: { color: C.line, size: 0.5 }, catAxisLabelFontFace: F, valAxisLabelFontFace: F,
    });
    s.addText(l.map((x) => ({ text: `${x.nom} : ${x.hypothese}`, options: { bullet: true, paraSpaceAfter: 10 } })), { x: 8.5, y: 2.0, w: 4.2, h: 4.5, fontFace: F, fontSize: 13, color: C.ink2, valign: 'top' });
  }

  // Plan d'action
  {
    const s = page('08 · Plan d’action', 'Cinq actions pour préparer le territoire');
    const rows = [
      ['Action', 'Pilote', 'Délai', 'Coût', 'Priorité'].map((t) => ({ text: t, options: { bold: true, color: C.muted, fontSize: 10 } })),
      ...e.plan.actions.map((a) => [{ text: a.titre, options: { bold: true } }, { text: a.pilote }, { text: a.delai }, { text: a.cout }, { text: String(a.priorite), options: { align: 'center' as const } }]),
    ];
    s.addTable(rows, { x: 0.6, y: 1.8, w: W - 1.2, colW: [3.8, 3.3, 1.7, 2.3, 1.03], fontFace: F, fontSize: 12, color: C.ink, border: { type: 'solid', color: C.line, pt: 0.5 }, rowH: 0.7, valign: 'middle' });
  }

  // Sources
  {
    const s = page('Annexes', 'Méthode et sources');
    s.addText(e.methode.map((m) => ({ text: m, options: { bullet: true, paraSpaceAfter: 6 } })), { x: 0.6, y: 1.7, w: W - 1.2, h: 2.6, fontFace: F, fontSize: 12, color: C.ink2, valign: 'top' });
    s.addText(e.sources.map((x, i) => ({ text: `[${i + 1}] ${x.editeur}, ${x.titre}, ${x.annee}`, options: { breakLine: true, paraSpaceAfter: 4 } })), { x: 0.6, y: 4.5, w: W - 1.2, h: 2.2, fontFace: F, fontSize: 11, color: C.ink, valign: 'top' });
  }

  await pptx.writeFile({ fileName: `Institut-1801-${e.slug}.pptx` });
}
