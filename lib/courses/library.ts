import type { Module } from './types';
import { premiersPas } from './premiers-pas';
import { verifier } from './modules/verifier';

/**
 * Bibliothèque de modules : chaque module est écrit une fois et peut servir dans plusieurs formations.
 * Codes de la feuille de route : S socle, T tâches, M métiers, C carrière, P piloter.
 */
const all: Module[] = [...premiersPas.modules, verifier];

export const library = new Map(all.map((m) => [m.slug, m]));

/** Retrouve des modules par slug ; une faute de frappe casse le build plutôt que d'afficher une formation incomplète. */
export function pick(...slugs: string[]): Module[] {
  return slugs.map((s) => {
    const m = library.get(s);
    if (!m) throw new Error(`Module inconnu dans la bibliothèque : ${s}`);
    return m;
  });
}
