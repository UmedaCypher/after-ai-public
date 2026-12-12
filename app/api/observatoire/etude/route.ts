import { getCloudflareContext } from '@opennextjs/cloudflare';
import { orgTypes } from '@/lib/contact';
import { LIMITS, budgets, deadlines, scopes } from '@/lib/etude';
import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { EMAIL, clean, isBot, json, readJson } from '@/lib/supabase/http';
import type { StudyRequest } from '@/lib/supabase/types';

type List = readonly (readonly [string, string])[];
const has = (list: List, v: string) => list.some(([k]) => k === v);
const labelOf = (list: List, v: string) => list.find(([k]) => k === v)?.[1] ?? v;

/**
 * Demande d'étude personnalisée (Observatoire).
 * Enregistrée dans Supabase (table study_requests) et recopiée dans D1 (contact_requests, sujet « etude »)
 * pour apparaître dans le tableau de prospection. Acceptée si l'un des deux enregistrements réussit.
 */
export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return json({ ok: false, error: 'Requête invalide.' }, 400);
  if (isBot(body)) return json({ ok: true });

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email).toLowerCase();
  const organisation = clean(body.organisation, LIMITS.organisation);
  const role = clean(body.role, LIMITS.role);
  const orgType = clean(body.orgType, 40);
  const scope = clean(body.scope, 20);
  const subject = clean(body.subject, LIMITS.subject);
  const territory = clean(body.territory, LIMITS.territory);
  const objective = clean(body.objective, LIMITS.objective);
  const deadline = clean(body.deadline, 20);
  const budget = clean(body.budget, 20);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = 'Indiquez votre prénom et votre nom.';
  if (!EMAIL.test(email)) errors.email = 'Cette adresse e-mail ne semble pas valide.';
  if (!orgTypes.some(([v]) => v === orgType)) errors.orgType = 'Choisissez un type d’organisation.';
  if (organisation.length < 2) errors.organisation = 'Indiquez le nom de votre organisation.';
  if (!has(scopes, scope)) errors.scope = 'Choisissez le périmètre de l’étude.';
  if (subject.length < 3) errors.subject = 'Précisez le sujet (secteur, métiers…).';
  if (objective.length < 10) errors.objective = 'Décrivez votre besoin en quelques phrases (10 caractères minimum).';
  if (deadline && !has(deadlines, deadline)) errors.deadline = 'Échéance invalide.';
  if (budget && !has(budgets, budget)) errors.budget = 'Budget invalide.';
  if (body.consent !== true) errors.consent = 'Merci de confirmer avoir pris connaissance de l’information sur vos données.';
  if (Object.keys(errors).length) return json({ ok: false, errors, error: 'Certains champs sont à corriger.' }, 422);

  const admin = createAdminClient();
  const [sb, d1] = await Promise.allSettled([
    (async () => {
      if (!admin) throw new Error('Supabase non configuré');
      const { user } = await currentUser();
      const { error } = await admin.from('study_requests').insert({
        user_id: user?.id ?? null, name, email, organisation, role: role || null, org_type: orgType,
        scope: scope as StudyRequest['scope'], subject, territory: territory || null, objective,
        deadline: (deadline || null) as StudyRequest['deadline'], budget: (budget || null) as StudyRequest['budget'],
        consent_at: new Date().toISOString(),
      });
      if (error) throw error;
    })(),
    (async () => {
      const message = [
        `Demande d’étude : ${labelOf(scopes, scope)}, ${subject}`,
        territory ? `Territoire : ${territory}` : '',
        deadline ? `Échéance : ${labelOf(deadlines, deadline)}` : '',
        budget ? `Budget : ${labelOf(budgets, budget)}` : '',
      ].filter(Boolean).join('\n') + `\n\n${objective}`;
      const { env } = await getCloudflareContext({ async: true });
      await env.DB.prepare(
        `INSERT INTO contact_requests (name, email, organisation, role, org_type, subject, message, consent_at)
         VALUES (?1, ?2, ?3, ?4, ?5, 'etude', ?6, datetime('now'))`,
      ).bind(name, email, organisation, role || null, orgType, message).run();
    })(),
  ]);
  if (sb.status === 'rejected' && admin) console.error('étude: échec Supabase', sb.reason);
  if (d1.status === 'rejected') console.error('étude: échec D1', d1.reason);
  if (sb.status === 'rejected' && d1.status === 'rejected') {
    return json({ ok: false, error: 'Votre demande n’a pas pu être enregistrée. Réessayez dans quelques minutes.' }, 500);
  }
  return json({ ok: true });
}
