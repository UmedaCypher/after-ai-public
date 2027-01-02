import type { Module } from '../types';
import { graphisteDeclinaisons } from './graphiste-declinaisons';
import { graphisteImageImprimable } from './graphiste-image-imprimable';
import { photographeTri } from './photographe-tri';
import { photographeProduit } from './photographe-produit';
import { uxEntretiens } from './ux-entretiens';
import { uxPrototype } from './ux-prototype';
import { monteurDerushage } from './monteur-derushage';
import { devCodeHerite } from './dev-code-herite';
import { devEvaluerIa } from './dev-evaluer-ia';
import { devIncident } from './dev-incident';
import { ingenieurExigences } from './ingenieur-exigences';
import { ingenieurEssais } from './ingenieur-essais';
import { ingenieurAmdec } from './ingenieur-amdec';
import { chercheurLitterature } from './chercheur-litterature';
import { chercheurAnalyse } from './chercheur-analyse';
import { chercheurPublier } from './chercheur-publier';
import { analysteVariation } from './analyste-variation';
import { analysteSql } from './analyste-sql';
import { architectePlu } from './architecte-plu';
import { travauxDevis } from './travaux-devis';
import { journalisteDocuments } from './journaliste-documents';
import { journalisteImage } from './journaliste-image';
import { traducteurPostEdition } from './traducteur-post-edition';
import { traducteurTerminologie } from './traducteur-terminologie';
import { formateurConcevoir } from './formateur-concevoir';
import { formateurEvaluer } from './formateur-evaluer';
import { monteurSousTitres } from './monteur-sous-titres';

/** Série A : cas avancés par métier. Un module = une situation de travail réelle, pas une présentation du métier. */
export const modulesMetiersAvances: Module[] = [
  graphisteDeclinaisons, graphisteImageImprimable, // A1, A2
  photographeTri, photographeProduit, // A3, A4
  uxEntretiens, uxPrototype, // A5, A6
  monteurDerushage, // A7
  devCodeHerite, devEvaluerIa, devIncident, // A8 à A10
  ingenieurExigences, ingenieurEssais, ingenieurAmdec, // A11 à A13
  chercheurLitterature, chercheurAnalyse, chercheurPublier, // A14 à A16
  analysteVariation, analysteSql, // A17, A18
  architectePlu, travauxDevis, // A19, A20
  journalisteDocuments, journalisteImage, // A21, A22
  traducteurPostEdition, traducteurTerminologie, // A23, A24
  formateurConcevoir, formateurEvaluer, // A25, A26
  monteurSousTitres, // A27
];
