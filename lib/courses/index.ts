import { premiersPas } from './premiers-pas';
import type { Course } from './types';

export * from './types';

export const courses: Course[] = [premiersPas];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const totalMinutes = (c: Course) => c.modules.reduce((s, m) => s + m.minutes, 0);
