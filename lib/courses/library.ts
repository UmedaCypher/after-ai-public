import type { Module } from './types';
import { premiersPas } from './premiers-pas';
import { verifier } from './modules/verifier';
import { choisirSonOutil } from './modules/choisir-son-outil';
import { ethique } from './modules/ethique';
import { ecrire } from './modules/ecrire';
import { resumer } from './modules/resumer';
import { bibliotheque } from './modules/bibliotheque';
import { reunions } from './modules/reunions';
import { repondreUsagers } from './modules/repondre-usagers';
import { servicesPublics } from './modules/services-publics';
import { agentPublic } from './modules/agent-public';
import { metierEnTaches } from './modules/metier-en-taches';
import { chercherEmploi } from './modules/chercher-emploi';
import { entretien } from './modules/entretien';
import { conseillerEmploi } from './modules/conseiller-emploi';

/**
 * Bibliothèque de modules : chaque module est écrit une fois et peut servir dans plusieurs formations.
 * Codes de la feuille de route : S socle, T tâches, M métiers, C carrière, P piloter.
 */
const all: Module[] = [
  ...premiersPas.modules, // S1 à S5
  verifier, choisirSonOutil, ethique, // S6, S7, S9
  ecrire, resumer, reunions, repondreUsagers, bibliotheque, // T1, T2, T3, T9, T13
  servicesPublics, agentPublic, conseillerEmploi, // P8, M10, M11
  metierEnTaches, chercherEmploi, entretien, // C1, C3, C4
];

export const library = new Map(all.map((m) => [m.slug, m]));

/** Retrouve des modules par slug ; une faute de frappe casse le build plutôt que d'afficher une formation incomplète. */
export function pick(...slugs: string[]): Module[] {
  return slugs.map((s) => {
    const m = library.get(s);
    if (!m) throw new Error(`Module inconnu dans la bibliothèque : ${s}`);
    return m;
  });
}
