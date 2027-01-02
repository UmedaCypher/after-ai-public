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
import { emploiEtudes } from './modules/emploi-etudes';
import { competencesValeur } from './modules/competences-valeur';
import { projetReconversion } from './modules/projet-reconversion';
import { premierEmploi } from './modules/premier-emploi';
import { valeurOrganisation } from './modules/valeur-organisation';
import { casUsage } from './modules/cas-usage';
import { charteIa } from './modules/charte-ia';
import { aiActRgpd } from './modules/ai-act-rgpd';
import { embarquerEquipes } from './modules/embarquer-equipes';
import { acheterOutil } from './modules/acheter-outil-ia';
import { territoireDonnees } from './modules/territoire-donnees';
import { tableurs } from './modules/tableurs';
import { veilleSources } from './modules/veille-sources';
import { presentation } from './modules/presentation';
import { visuels } from './modules/visuels';
import { traduire } from './modules/traduire';
import { assistantPerso } from './modules/assistant-perso';
import { automatiser } from './modules/automatiser';
import { agentsIa } from './modules/agents-ia';
import { connecteurs } from './modules/connecteurs';
import { combinerOutils } from './modules/combiner-outils';
import { formerIa } from './modules/former-ia';
import { metierAdministratif } from './modules/metier-administratif';
import { metierRelationClient } from './modules/metier-relation-client';
import { metierComptabilite } from './modules/metier-comptabilite';
import { metierRh } from './modules/metier-rh';
import { metierCommunication } from './modules/metier-communication';
import { metierCommercial } from './modules/metier-commercial';
import { metierDroit } from './modules/metier-droit';
import { managerIa } from './modules/manager-ia';
import { developperIa } from './modules/developper-ia';
import { modulesMetiersAvances } from './modules/metiers-avances';
import { modulesExperts } from './modules/experts';

/**
 * Bibliothèque de modules : chaque module est écrit une fois et peut servir dans plusieurs formations.
 * Codes de la feuille de route : S socle, T tâches, M métiers, C carrière, P piloter, A cas avancés par métier, E automatisations expertes.
 */
const all: Module[] = [
  ...premiersPas.modules, // S1 à S5
  verifier, choisirSonOutil, ethique, // S6, S7, S9
  ecrire, resumer, reunions, repondreUsagers, bibliotheque, // T1, T2, T3, T9, T13
  servicesPublics, agentPublic, conseillerEmploi, // P8, M10, M11
  metierEnTaches, chercherEmploi, entretien, // C1, C3, C4
  emploiEtudes, // S8
  tableurs, veilleSources, presentation, visuels, traduire, assistantPerso, automatiser, agentsIa, // T4 à T12
  connecteurs, combinerOutils, formerIa, // T14 à T16
  competencesValeur, projetReconversion, premierEmploi, // C2, C5, C6
  valeurOrganisation, casUsage, charteIa, aiActRgpd, embarquerEquipes, acheterOutil, territoireDonnees, // P1 à P7
  metierAdministratif, metierRelationClient, metierComptabilite, metierRh, metierCommunication, metierCommercial,
  metierDroit, managerIa, developperIa, // M1 à M9
  ...modulesMetiersAvances, // A1 et suivants
  ...modulesExperts, // E1 à E10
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
