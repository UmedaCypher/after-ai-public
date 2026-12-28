import { courses } from '../courses';
import { paidCourses } from './acces-map';

/** Règle d'accès : une formation payante laisse son premier module en essai libre. */
export function accessMap(): Record<string, string[]> {
  return Object.fromEntries(courses.filter((c) => !c.free).map((c) => [c.slug, [c.modules[0].slug]]));
}

/** Appelé au build : échoue si lib/academie/acces-map.ts ne correspond plus aux formations. */
export function assertAccessMap() {
  if (JSON.stringify(accessMap()) !== JSON.stringify(paidCourses)) {
    throw new Error('lib/academie/acces-map.ts n’est plus à jour : lancez `npx tsx scripts/acces-map.ts`.');
  }
}
