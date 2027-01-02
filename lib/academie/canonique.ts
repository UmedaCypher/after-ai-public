import { courses, publishedCourses, type Course } from '@/lib/courses';
import { formations } from '@/lib/catalogue';

/**
 * Adresse de référence des pages de l'Académie pour Google.
 *
 * Une formation payante a deux pages : sa fiche (/academie/formations/<fiche>/), qui présente l'offre, et son
 * parcours (/academie/<formation>/), où l'élève travaille. Un module partagé existe sous chaque formation qui
 * l'utilise. Toutes ces pages restent ouvertes, mais une seule est déclarée canonique et figure au plan du site.
 */

/** La fiche pour une formation qui en a une ; sinon le parcours (formation gratuite). */
export function coursePath(c: Course): string {
  const fiche = formations.find((f) => !f.href && (f.course ?? f.slug) === c.slug);
  return fiche ? `/academie/formations/${fiche.slug}/` : `/academie/${c.slug}/`;
}

/** Modules lisibles sans accès : tous ceux d'une formation gratuite, le premier d'une formation payante. */
const openModules = (c: Course) => (c.free ? c.modules : c.modules.slice(0, 1));

/** Module → formation de référence : la formation gratuite d'abord, sinon la première où il est en accès libre. */
const home = new Map<string, string>();
for (const c of [...publishedCourses].sort((a, b) => Number(b.free) - Number(a.free))) {
  for (const m of openModules(c)) if (!home.has(m.slug)) home.set(m.slug, c.slug);
}
// Module jamais en accès libre : la première formation qui le contient (Google est renvoyé vers le parcours).
const fallback = new Map<string, string>();
for (const c of courses) for (const m of c.modules) if (!fallback.has(m.slug)) fallback.set(m.slug, c.slug);

export const modulePath = (slug: string) => `/academie/${home.get(slug) ?? fallback.get(slug)}/${slug}/`;

/** Adresses des modules à référencer, une par module en accès libre. */
export const openModulePaths = () => [...home.keys()].map(modulePath);
