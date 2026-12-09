/**
 * Diagnostic « Votre semaine, vue par l'IA ».
 *
 * Méthode : la personne répartit ses heures entre des familles de tâches. Chaque famille porte une
 * fourchette de part « accélérable » par l'IA générative, ajustée par quelques réponses (répétition,
 * travail sur écran, modèles, enjeu d'erreur). Le résultat est une fourchette d'heures par semaine.
 *
 * Les taux ci-dessous sont des HYPOTHÈSES DE TRAVAIL internes, pas des chiffres sourcés.
 * Ils ne sont jamais affichés en pourcentage : le site présente un niveau (élevé, moyen, faible)
 * et un ordre de grandeur en heures, avec la mention « outil indicatif » (voir lib/site.ts).
 */

export type TaskId = 'redaction' | 'donnees' | 'questions' | 'synthese' | 'recherche' | 'creation' | 'code' | 'reunions' | 'relation' | 'terrain';

export type Task = {
  id: TaskId;
  label: string;
  verb: string; // « Quand vous … »
  rate: [number, number]; // part du temps accélérable, basse et haute
  tip: string; // ce que l'IA peut prendre en premier
  human?: string; // ce qui reste humain
  skill: string; // compétence à renforcer
};

export type Level = 'élevé' | 'moyen' | 'faible';
/** Niveau d'exposition affiché à la place du taux. */
export const level = (t: Task): Level => (t.rate[1] >= 0.4 ? 'élevé' : t.rate[1] >= 0.15 ? 'moyen' : 'faible');
/** Nature de l'effet possible de l'IA sur la tâche. */
export const effect = (t: Task) => (t.rate[1] >= 0.4 ? 'Automatisation partielle possible' : t.rate[1] >= 0.15 ? 'Assistance par l’IA' : 'Surtout humaine, l’IA en appui');

export const tasks: Task[] = [
  { id: 'redaction', label: 'Rédiger', verb: 'rédigez vos e-mails et documents', rate: [0.3, 0.5],
    tip: 'Premiers jets d’e-mails, de courriers et de comptes rendus, que vous relisez.', skill: 'Relire, corriger et adapter un texte produit par une IA' },
  { id: 'donnees', label: 'Saisir et trier des données', verb: 'saisissez ou triez des données', rate: [0.35, 0.6],
    tip: 'Extraction des informations d’un document, saisie et classement.', skill: 'Contrôler la qualité des données et des extractions automatiques' },
  { id: 'questions', label: 'Répondre aux mêmes questions', verb: 'répondez aux questions qui reviennent', rate: [0.25, 0.45],
    tip: 'Réponses types aux questions fréquentes, prêtes à envoyer après relecture.', skill: 'Repérer les demandes qui exigent une réponse personnalisée' },
  { id: 'synthese', label: 'Synthèses et présentations', verb: 'préparez une synthèse ou une présentation', rate: [0.3, 0.5],
    tip: 'Résumés de documents longs et trames de présentation.', skill: 'Hiérarchiser l’information et construire une argumentation' },
  { id: 'recherche', label: 'Chercher de l’information', verb: 'cherchez une information', rate: [0.2, 0.4],
    tip: 'Recherche et comparaison de sources, à vérifier avant usage.', skill: 'Vérifier et recouper les sources' },
  { id: 'creation', label: 'Créer des visuels, vidéos ou maquettes', verb: 'créez des visuels ou des montages', rate: [0.15, 0.35],
    tip: 'Déclinaisons de formats, retouches, détourage, dérushage et sous-titres.', human: 'L’idée, le regard et la direction artistique', skill: 'Diriger les outils de génération et garder une signature' },
  { id: 'code', label: 'Écrire ou corriger du code', verb: 'écrivez ou corrigez du code', rate: [0.25, 0.45],
    tip: 'Code courant, tests et corrections simples, que vous relisez.', skill: 'Relire, tester et sécuriser du code généré' },
  { id: 'reunions', label: 'Réunions et coordination', verb: 'êtes en réunion', rate: [0.05, 0.15],
    tip: 'Notes de réunion et liste des actions, rédigées automatiquement.', human: 'Arbitrer et faire avancer un collectif', skill: 'Animer, arbitrer et faire décider un collectif' },
  { id: 'relation', label: 'Conseiller, négocier, accompagner', verb: 'conseillez ou négociez', rate: [0, 0.08],
    tip: 'Préparation des rendez-vous : historique, points à aborder.', human: 'La relation, la confiance et la négociation', skill: 'Écoute, négociation et conseil' },
  { id: 'terrain', label: 'Travail manuel ou sur le terrain', verb: 'travaillez sur le terrain', rate: [0, 0.04],
    tip: 'Comptes rendus d’intervention dictés plutôt que tapés.', human: 'Le geste, la présence et l’adaptation sur place', skill: 'Expertise technique et adaptation aux situations imprévues' },
];

export const taskById = Object.fromEntries(tasks.map((t) => [t.id, t])) as Record<TaskId, Task>;

/** Répartitions de départ (en parts de la semaine) pour les métiers qui ont une fiche. */
export const presets: Record<string, Partial<Record<TaskId, number>>> = {
  comptable: { donnees: 0.35, synthese: 0.15, redaction: 0.1, questions: 0.1, reunions: 0.1, relation: 0.15, recherche: 0.05 },
  'assistant-administratif': { redaction: 0.25, donnees: 0.2, questions: 0.15, reunions: 0.15, synthese: 0.1, relation: 0.1, recherche: 0.05 },
  'conseiller-relation-client': { questions: 0.4, donnees: 0.15, redaction: 0.1, relation: 0.25, reunions: 0.05, recherche: 0.05 },
  'redacteur-web': { redaction: 0.5, recherche: 0.2, synthese: 0.1, reunions: 0.1, donnees: 0.05, relation: 0.05 },
  'charge-marketing': { redaction: 0.25, synthese: 0.15, donnees: 0.15, reunions: 0.2, recherche: 0.1, relation: 0.15 },
  traducteur: { redaction: 0.55, recherche: 0.2, questions: 0.05, relation: 0.1, reunions: 0.05, synthese: 0.05 },
  'chef-de-projet': { reunions: 0.35, synthese: 0.15, redaction: 0.15, donnees: 0.1, relation: 0.15, recherche: 0.05, questions: 0.05 },
  'designer-graphique': { creation: 0.55, reunions: 0.1, relation: 0.1, recherche: 0.1, redaction: 0.05, synthese: 0.05 },
  'designer-ux-ui': { creation: 0.4, reunions: 0.2, synthese: 0.1, recherche: 0.1, relation: 0.1, redaction: 0.05 },
  'monteur-video': { creation: 0.65, reunions: 0.1, relation: 0.1, donnees: 0.05, recherche: 0.05 },
  'social-media-manager': { redaction: 0.25, creation: 0.25, questions: 0.1, donnees: 0.1, reunions: 0.1, relation: 0.1, recherche: 0.05 },
  photographe: { terrain: 0.35, creation: 0.3, relation: 0.15, donnees: 0.05, redaction: 0.05, questions: 0.05 },
  developpeur: { code: 0.55, reunions: 0.15, recherche: 0.1, redaction: 0.05, synthese: 0.05, questions: 0.05 },
  commercial: { relation: 0.4, terrain: 0.15, redaction: 0.1, donnees: 0.1, reunions: 0.1, recherche: 0.05, synthese: 0.05 },
  'charge-de-recrutement': { relation: 0.3, donnees: 0.2, redaction: 0.15, questions: 0.1, reunions: 0.1, recherche: 0.05, synthese: 0.05 },
  'gestionnaire-de-paie': { donnees: 0.45, questions: 0.2, redaction: 0.1, recherche: 0.1, reunions: 0.05, relation: 0.05 },
  juriste: { redaction: 0.3, recherche: 0.25, synthese: 0.15, relation: 0.15, reunions: 0.1 },
  'analyste-de-donnees': { donnees: 0.4, synthese: 0.2, code: 0.15, reunions: 0.15, redaction: 0.05 },
  formateur: { relation: 0.45, synthese: 0.2, redaction: 0.1, creation: 0.05, reunions: 0.05, questions: 0.05 },
  'agent-immobilier': { terrain: 0.3, relation: 0.3, redaction: 0.1, donnees: 0.1, questions: 0.1, recherche: 0.05 },
  'secretaire-medicale': { questions: 0.3, donnees: 0.25, redaction: 0.15, relation: 0.25 },
  'charge-de-communication': { redaction: 0.35, creation: 0.15, reunions: 0.15, relation: 0.15, synthese: 0.1, recherche: 0.05 },
};

export type Choice = { label: string; hint?: string; value: number };
export type Question = { id: string; q: (top: Task | undefined) => string; help: string; choices: Choice[]; illus: Illus };
export type Illus = 'repeat' | 'screen' | 'template' | 'risk' | 'chat' | 'fork';

/** Questions de détail, une par écran. `value` est un multiplicateur appliqué aux tâches de bureau. */
export const questions: Question[] = [
  { id: 'repetition', illus: 'repeat',
    q: (t) => (t ? `Quand vous ${t.verb}, est-ce que ça se ressemble d’une fois à l’autre ?` : 'Vos tâches se ressemblent-elles d’un jour à l’autre ?'),
    help: 'Plus une tâche se répète, plus elle se délègue facilement.',
    choices: [{ label: 'Oui, presque toujours', value: 1.15 }, { label: 'Assez souvent', value: 1 }, { label: 'Non, c’est chaque fois différent', value: 0.75 }] },
  { id: 'ecran', illus: 'screen',
    q: () => 'Quelle part de votre travail se fait sur un écran ?',
    help: 'Ordinateur, tablette ou téléphone : là où l’IA peut intervenir.',
    choices: [{ label: 'Presque tout', value: 1.1 }, { label: 'À peu près la moitié', value: 0.9 }, { label: 'Une petite partie', value: 0.6 }] },
  { id: 'modeles', illus: 'template',
    q: () => 'Vos documents suivent-ils des modèles ou des règles précises ?',
    help: 'Courriers types, formulaires, procédures, chartes.',
    choices: [{ label: 'Oui, souvent', value: 1.1 }, { label: 'Parfois', value: 1 }, { label: 'Rarement', value: 0.9 }] },
  { id: 'enjeu', illus: 'risk',
    q: () => 'Une erreur dans votre travail peut-elle coûter cher ?',
    help: 'Argent, santé, droit, réputation. Plus l’enjeu est fort, plus il faut relire ce que produit l’IA.',
    choices: [{ label: 'Rarement', value: 1.05 }, { label: 'Parfois', value: 0.95 }, { label: 'Oui, souvent', value: 0.85 }] },
  { id: 'usage', illus: 'chat',
    q: () => 'Utilisez-vous déjà une IA comme ChatGPT, Mistral ou Copilot au travail ?',
    help: 'Il n’y a pas de mauvaise réponse.',
    choices: [{ label: 'Jamais', value: 0 }, { label: 'De temps en temps', value: 1 }, { label: 'Tous les jours', value: 2 }] },
  { id: 'objectif', illus: 'fork',
    q: () => 'Et vous, que souhaitez-vous explorer ?',
    help: 'Pour vous proposer des pistes adaptées.',
    choices: [{ label: 'Évoluer dans mon métier actuel', value: 0 }, { label: 'Explorer une reconversion', value: 1 }, { label: 'Je ne sais pas encore', value: 2 }] },
];

export type Answers = { hours: number; alloc: Partial<Record<TaskId, number>>; picks: Record<string, number> };

export type Result = {
  low: number; high: number; mid: number; share: number; daysPerYear: number;
  perTask: { task: Task; hours: number; saved: number }[];
  other: number;
};

const OFFICE: TaskId[] = ['redaction', 'donnees', 'questions', 'synthese', 'recherche', 'creation', 'code'];

export function compute(a: Answers): Result {
  const pick = (id: string) => questions.find((q) => q.id === id)!.choices[a.picks[id] ?? 1]?.value ?? 1;
  const mod = pick('repetition') * pick('ecran') * pick('modeles') * pick('enjeu');
  let low = 0, high = 0;
  const perTask = tasks.map((task) => {
    const h = a.alloc[task.id] ?? 0;
    const m = OFFICE.includes(task.id) ? mod : 1;
    const l = h * Math.min(0.8, task.rate[0] * m);
    const hi = h * Math.min(0.8, task.rate[1] * m);
    low += l; high += hi;
    return { task, hours: h, saved: (l + hi) / 2 };
  });
  const allocated = perTask.reduce((s, t) => s + t.hours, 0);
  const other = Math.max(0, a.hours - allocated);
  low += other * 0.05; high += other * 0.15; // tâches non décrites : hypothèse prudente
  const lo = Math.round(low), hi = Math.max(lo + 1, Math.round(high));
  const mid = (low + high) / 2;
  const daysPerYear = Math.round((mid * 45) / Math.max(1, a.hours / 5)); // 45 semaines travaillées
  return { low: lo, high: hi, mid, share: a.hours ? mid / a.hours : 0, daysPerYear, perTask: perTask.filter((t) => t.hours > 0).sort((x, y) => y.saved - x.saved), other };
}

export function profile(share: number) {
  if (share >= 0.28) return { name: 'Activités largement concernées', text: 'Une part importante de votre semaine porte sur des tâches que l’IA générative peut déjà prendre en charge en partie. Cela ne signifie pas que votre métier disparaît : son contenu est susceptible d’évoluer, et il est utile d’anticiper ces changements.' };
  if (share >= 0.14) return { name: 'Activités en partie concernées', text: 'L’IA peut assister une partie de vos tâches sans toucher au cœur de votre métier. Apprendre à s’en servir avec discernement peut libérer du temps pour ce qui fait la valeur de votre travail.' };
  return { name: 'Activités surtout humaines', text: 'L’essentiel de votre travail repose sur la présence, la relation ou le geste. L’IA peut surtout intervenir sur les tâches administratives qui l’entourent.' };
}
