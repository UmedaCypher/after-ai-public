import type { Module } from '@/lib/courses';

const strip = (s: string) => s.replace(/\*\*|\*|`/g, '');

/** Texte lisible à voix haute d'un module : la partie « lecture », sans les exercices ni le quiz. */
export function plainText(m: Module): string {
  const out: string[] = [m.title + '.', m.summary];
  for (const b of m.blocks) {
    switch (b.t) {
      case 'p': case 'h': out.push(b.text); break;
      case 'situation': out.push(`${b.who}. ${b.text}`); break;
      case 'list': case 'keypoints': out.push(...b.items); break;
      case 'callout': out.push(`${b.title}. ${b.text}`); break;
      case 'flow': out.push(b.title, ...b.steps.map((x) => x.text), b.caption ?? ''); break;
      case 'predict': case 'build': out.push(b.title, b.caption); break;
      case 'views': out.push(b.title, ...b.notes, b.caption); break;
      case 'anatomy': out.push(b.title, ...b.segments.filter((x) => x.note).map((x) => `${x.label}. ${x.note}`), b.caption); break;
      case 'timeline': out.push(b.title, ...b.events.map((x) => `${x.when}, ${x.label}. ${x.text}`), b.caption); break;
      case 'matrix': out.push(b.title, ...b.points.map((x) => `${x.label}. ${x.text}`), b.caption); break;
      case 'levels': out.push(b.title, ...b.items.map((x) => `${x.label}. ${x.text}`), b.caption); break;
      case 'share': out.push(b.title, ...b.groups.map((x) => x.text), b.caption); break;
      case 'bars': out.push(b.title, ...b.items.map((x) => `${x.label}, ${x.display}. ${x.text}`), b.caption); break;
      case 'sheet': out.push(b.title, ...b.formulas.map((x) => `${x.label}. ${x.text}`), b.caption); break;
      case 'image': out.push(b.alt, b.caption); break;
      case 'cards': out.push(...b.items.map((c) => `${c.title}. ${c.text}`)); break;
      case 'table': out.push(`${b.title}.`, ...b.rows.map((r) => r.map((c, i) => (i ? `${b.head[i]} : ${c}` : c)).join(', '))); break;
    }
  }
  return out.map((s) => strip(s).trim()).filter(Boolean).map((s) => (/[.!?:]$/.test(s) ? s : s + '.')).join(' ');
}
