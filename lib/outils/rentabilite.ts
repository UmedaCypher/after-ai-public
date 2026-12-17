/**
 * Calculateur de rentabilité de l'IA (outil gratuit, /outils/calculateur-rentabilite-ia/).
 * Logique pure, sans React : testable et réutilisable (article, prospection, diagnostic Business).
 *
 * Principe : on compare le coût des licences (et d'un démarrage ponctuel) à la valeur du temps
 * réellement libéré, c'est-à-dire le temps gagné brut moins le temps passé à relire et corriger,
 * pour la part des licences effectivement utilisées, avec une montée en charge sur deux mois.
 * Le résultat est une valeur de temps, pas une économie de trésorerie : elle ne se matérialise
 * que si le temps libéré est réaffecté à un travail utile.
 */

export interface Hypotheses {
  /** Nombre de licences achetées. */
  utilisateurs: number;
  /** Prix d'une licence, en € HT par utilisateur et par mois. */
  prixLicence: number;
  /** Temps gagné brut, en minutes par utilisateur actif et par jour travaillé. */
  minutesBrutes: number;
  /** Part de ce temps reperdue à relire, vérifier et corriger, en % (0 à 90). */
  relecture: number;
  /** Part des licences réellement utilisées chaque semaine, en % (10 à 100). */
  adoption: number;
  /** Coût horaire chargé d'un salarié concerné, en € (salaire + cotisations patronales). */
  coutHoraire: number;
  /** Coût ponctuel de démarrage (formation, paramétrage, charte), en € HT par utilisateur. */
  demarrage: number;
}

/** Jours travaillés par mois : 1 607 h légales par an ÷ 7 h ÷ 12 ≈ 19 ; on retient 18 pour tenir compte des absences. */
export const JOURS_PAR_MOIS = 18;

/** Montée en charge : part de l'efficacité finale atteinte les premiers mois (prise en main). */
export const RAMPE = [0.5, 0.75];

/** Valeurs par défaut, chacune reliée à une source (voir `reperes`). */
export const defauts: Hypotheses = {
  utilisateurs: 10,
  prixLicence: 18.2,
  minutesBrutes: 20,
  relecture: 25,
  adoption: 80,
  coutHoraire: 44,
  demarrage: 150,
};

/** Bornes des curseurs. */
export const bornes: Record<keyof Hypotheses, { min: number; max: number; pas: number }> = {
  utilisateurs: { min: 1, max: 250, pas: 1 },
  prixLicence: { min: 0, max: 100, pas: 0.1 },
  minutesBrutes: { min: 0, max: 120, pas: 1 },
  relecture: { min: 0, max: 90, pas: 5 },
  adoption: { min: 10, max: 100, pas: 5 },
  coutHoraire: { min: 15, max: 150, pas: 1 },
  demarrage: { min: 0, max: 2000, pas: 10 },
};

/** D'où viennent les valeurs par défaut (affiché sous le calculateur). */
export const reperes = [
  {
    k: 'Licence',
    t: '18,20 € HT par utilisateur et par mois : prix public de Microsoft 365 Copilot Business (engagement annuel, hors promotion), consulté le 17 décembre 2026.',
    url: 'https://www.microsoft.com/fr-fr/microsoft-365-copilot/pricing-new',
  },
  {
    k: 'Temps gagné',
    t: '19 minutes par jour mesurées au ministère britannique du Travail (DWP, 3 549 agents, comparaison avec 2 535 non-utilisateurs, janvier 2026) ; 26 minutes déclarées dans l’essai interministériel britannique (20 000 agents, juin 2025).',
    url: 'https://www.gov.uk/government/publications/an-evaluation-of-dwps-microsoft-copilot-365-trial/an-evaluation-of-dwps-microsoft-365-copilot-trial',
  },
  {
    k: 'Relecture',
    t: '25 % est une hypothèse de l’Institut : l’évaluation du DWP note que la vérification des réponses « annulait dans certains cas le temps gagné », sans la chiffrer.',
    url: 'https://www.gov.uk/government/publications/an-evaluation-of-dwps-microsoft-copilot-365-trial/an-evaluation-of-dwps-microsoft-365-copilot-trial',
  },
  {
    k: 'Adoption',
    t: 'Environ 80 % des licences utilisées au moins une fois par mois dans l’essai interministériel britannique (octobre à décembre 2024).',
    url: 'https://www.gov.uk/government/publications/microsoft-365-copilot-experiment-cross-government-findings-report/microsoft-365-copilot-experiment-cross-government-findings-report-html',
  },
  {
    k: 'Coût horaire',
    t: '44,2 € : coût horaire moyen du travail dans le tertiaire marchand en France en 2025 (Insee, juillet 2026). 47,7 € dans l’industrie.',
    url: 'https://www.insee.fr/fr/statistiques/8733109',
  },
  {
    k: 'Démarrage',
    t: '150 € par utilisateur est une hypothèse de l’Institut (une demi-journée de formation et un peu de paramétrage).',
  },
] as const;

export interface Mois { mois: number; licences: number; valeur: number; cumulNet: number }

export interface Resultat {
  coutLicencesMois: number;
  coutDemarrage: number;
  /** Minutes nettes gagnées par utilisateur actif et par jour, après relecture. */
  minutesNettes: number;
  /** Heures nettes libérées par mois pour toute l'équipe, en régime de croisière. */
  heuresMois: number;
  /** Valeur de ces heures, par mois, en régime de croisière. */
  valeurMois: number;
  /** Gain net mensuel en régime de croisière (valeur − licences). */
  gainNetMois: number;
  /** Minutes brutes par jour et par utilisateur actif à partir desquelles les licences sont couvertes. */
  seuilMinutesBrutes: number;
  /** Rendement cumulé (gain net ÷ dépenses), en %, à 3 et 12 mois. */
  roi3: number;
  roi12: number;
  /** Mois où le cumul net devient positif (null : pas dans les 24 premiers mois). */
  retourMois: number | null;
  /** Suivi mois par mois sur 12 mois. */
  serie: Mois[];
}

const clamp = (v: number, { min, max }: { min: number; max: number }) => Math.min(max, Math.max(min, Number.isFinite(v) ? v : min));

/** Ramène des hypothèses quelconques (URL, saisie) dans les bornes. */
export function normaliser(h: Partial<Hypotheses>): Hypotheses {
  const out = { ...defauts };
  for (const k of Object.keys(defauts) as (keyof Hypotheses)[]) {
    if (h[k] !== undefined) out[k] = clamp(Number(h[k]), bornes[k]);
  }
  out.utilisateurs = Math.round(out.utilisateurs);
  return out;
}

export function calculer(input: Hypotheses): Resultat {
  const h = normaliser(input);
  const actifs = h.utilisateurs * (h.adoption / 100);
  const minutesNettes = h.minutesBrutes * (1 - h.relecture / 100);
  const coutLicencesMois = h.utilisateurs * h.prixLicence;
  const coutDemarrage = h.utilisateurs * h.demarrage;
  const heuresMois = (actifs * minutesNettes * JOURS_PAR_MOIS) / 60;
  const valeurMois = heuresMois * h.coutHoraire;

  // Licences couvertes quand : utilisateurs × prix = actifs × minutes nettes × jours / 60 × coût horaire.
  const valeurMinuteBruteParLicence = (h.adoption / 100) * (1 - h.relecture / 100) * JOURS_PAR_MOIS * (h.coutHoraire / 60);
  const seuilMinutesBrutes = valeurMinuteBruteParLicence > 0 ? h.prixLicence / valeurMinuteBruteParLicence : Infinity;

  const serie: Mois[] = [];
  let depenses = coutDemarrage;
  let valeurs = 0;
  let retourMois: number | null = null;
  let roi3 = 0;
  for (let m = 1; m <= 24; m++) {
    const rampe = RAMPE[m - 1] ?? 1;
    const valeur = valeurMois * rampe;
    depenses += coutLicencesMois;
    valeurs += valeur;
    const cumulNet = valeurs - depenses;
    if (retourMois === null && cumulNet >= 0 && depenses > 0) retourMois = m;
    if (m === 3) roi3 = depenses > 0 ? (cumulNet / depenses) * 100 : 0;
    if (m <= 12) serie.push({ mois: m, licences: coutLicencesMois, valeur, cumulNet });
  }
  const d12 = coutDemarrage + 12 * coutLicencesMois;
  const roi12 = d12 > 0 ? (serie[11].cumulNet / d12) * 100 : 0;

  return {
    coutLicencesMois, coutDemarrage, minutesNettes, heuresMois, valeurMois,
    gainNetMois: valeurMois - coutLicencesMois,
    seuilMinutesBrutes, roi3, roi12, retourMois, serie,
  };
}

/** Clés courtes pour partager un calcul par lien (?u=10&p=18.2…). */
export const clesUrl: Record<keyof Hypotheses, string> = {
  utilisateurs: 'u', prixLicence: 'p', minutesBrutes: 'm', relecture: 'r', adoption: 'a', coutHoraire: 'h', demarrage: 'd',
};

export function versUrl(h: Hypotheses): string {
  const q = new URLSearchParams();
  for (const k of Object.keys(clesUrl) as (keyof Hypotheses)[]) q.set(clesUrl[k], String(h[k]));
  return q.toString();
}

export function depuisUrl(search: string): Partial<Hypotheses> {
  const q = new URLSearchParams(search);
  const out: Partial<Hypotheses> = {};
  for (const k of Object.keys(clesUrl) as (keyof Hypotheses)[]) {
    const v = q.get(clesUrl[k]);
    if (v !== null && v !== '' && !Number.isNaN(Number(v))) out[k] = Number(v);
  }
  return out;
}
