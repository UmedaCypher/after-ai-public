import type { Module } from '../types';
import { expertDemandesArchitecture } from './expert-demandes-architecture';
import { expertDemandesFiabilite } from './expert-demandes-fiabilite';
import { expertDemandesMontage } from './expert-demandes-montage';
import { expertExploiter } from './expert-exploiter';
import { expertRapportCommentaire } from './expert-rapport-commentaire';
import { expertRapportDonnees } from './expert-rapport-donnees';
import { expertRapportLivraison } from './expert-rapport-livraison';
import { expertVisuelsBrief } from './expert-visuels-brief';
import { expertVisuelsControle } from './expert-visuels-controle';
import { expertVisuelsIndesign } from './expert-visuels-indesign';

/** Série E : automatisations construites de bout en bout. Les scripts et workflows cités sont dans expert-code/. */
export const modulesExperts: Module[] = [
  expertDemandesArchitecture, expertDemandesMontage, expertDemandesFiabilite, // E1 à E3
  expertRapportDonnees, expertRapportCommentaire, expertRapportLivraison, // E4 à E6
  expertVisuelsBrief, expertVisuelsIndesign, expertVisuelsControle, // E7 à E9
  expertExploiter, // E10
];
