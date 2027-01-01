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
      case 'cards': out.push(...b.items.map((c) => `${c.title}. ${c.text}`)); break;
      case 'table': out.push(`${b.title}.`, ...b.rows.map((r) => r.map((c, i) => (i ? `${b.head[i]} : ${c}` : c)).join(', '))); break;
    }
  }
  return out.map((s) => strip(s).trim()).map((s) => (/[.!?:]$/.test(s) ? s : s + '.')).join(' ');
}
