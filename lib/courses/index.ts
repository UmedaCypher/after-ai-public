import { premiersPas } from './premiers-pas';
import { accompagnerPublics, agentsPublics, catalogueComplet, chercherUnEmploi, comptesRendus, utiliserAuTravail } from './formations';
import { formationsExpertes } from './formations-expertes';
import { formationsMetiers } from './formations-metiers';
import type { Course } from './types';

export * from './types';
export { library } from './library';

export const courses: Course[] = [premiersPas, utiliserAuTravail, agentsPublics, accompagnerPublics, chercherUnEmploi, comptesRendus, ...catalogueComplet, ...formationsMetiers, ...formationsExpertes];

/** Formations publiées (hors brouillons), pour le catalogue et le plan du site. */
export const publishedCourses = courses.filter((c) => !c.draft);

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const totalMinutes = (c: Course) => c.modules.reduce((s, m) => s + m.minutes, 0);

/** Codes des formations qui utilisent un module (pour afficher « aussi dans… »). */
export const coursesWithModule = (slug: string) => courses.filter((c) => c.modules.some((m) => m.slug === slug));
