/**
 * Génère lib/academie/acces-map.ts : pour chaque formation payante, les modules ouverts sans accès (le premier).
 * Le middleware lit ce petit fichier plutôt que tout le contenu des formations.
 * À relancer après chaque changement de formation : `npx tsx scripts/acces-map.ts`
 * (le build échoue avec ce message si le fichier n'est plus à jour).
 */
import { writeFileSync } from 'node:fs';
import { accessMap } from '../lib/academie/acces-rules';

const body = `// Généré par scripts/acces-map.ts. Ne pas modifier à la main.
/** Formations payantes → modules ouverts sans accès. Une formation absente est entièrement libre. */
export const paidCourses: Record<string, string[]> = ${JSON.stringify(accessMap(), null, 2)};
`;
writeFileSync(new URL('../lib/academie/acces-map.ts', import.meta.url), body);
console.log('lib/academie/acces-map.ts écrit');
