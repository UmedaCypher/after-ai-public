import { getCloudflareContext } from '@opennextjs/cloudflare';
import { LIMITS, orgTypes, subjects } from '@/lib/contact';

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const ORG = orgTypes.map(([v]) => v) as string[];
const SUBJ = subjects.map(([v]) => v) as string[];

function json(body: object, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

const clean = (v: unknown, max: number) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max);

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Requête invalide.' }, 400);
  }

  // Champ piège : rempli uniquement par les robots. Réponse neutre, rien n'est enregistré.
  if (typeof data.website === 'string' && data.website.trim() !== '') return json({ ok: true });

  const name = clean(data.name, LIMITS.name);
  const email = clean(data.email, LIMITS.email).toLowerCase();
  const organisation = clean(data.organisation, LIMITS.organisation);
  const role = clean(data.role, LIMITS.role);
  const orgType = clean(data.orgType, 40);
  const subject = clean(data.subject, 40);
  const message = clean(data.message, LIMITS.message);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = 'Indiquez votre prénom et votre nom.';
  if (!EMAIL.test(email)) errors.email = 'Cette adresse e-mail ne semble pas valide.';
  if (!ORG.includes(orgType)) errors.orgType = 'Choisissez un type d’organisation.';
  if (orgType && orgType !== 'particulier' && orgType !== 'recherche' && organisation.length < 2) errors.organisation = 'Indiquez le nom de votre organisation.';
  if (!SUBJ.includes(subject)) errors.subject = 'Choisissez le sujet de votre demande.';
  if (message.length < 10) errors.message = 'Votre message est trop court (10 caractères minimum).';
  if (data.consent !== true) errors.consent = 'Merci de confirmer avoir pris connaissance de l’information sur vos données.';
  if (Object.keys(errors).length) return json({ ok: false, errors, error: 'Certains champs sont à corriger.' }, 422);

  try {
    const { env } = await getCloudflareContext({ async: true });
    await env.DB.prepare(
      `INSERT INTO contact_requests (name, email, organisation, role, org_type, subject, message, consent_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, datetime('now'))`,
    )
      .bind(name, email, organisation || null, role || null, orgType, subject, message)
      .run();
  } catch (e) {
    console.error('contact: échec de l’enregistrement', e);
    return json({ ok: false, error: 'Votre demande n’a pas pu être enregistrée. Réessayez dans quelques minutes.' }, 500);
  }

  return json({ ok: true });
}
