import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { EMAIL, clean, isBot, json, readJson } from '@/lib/supabase/http';

const KINDS = ['temoignage', 'donnees', 'usage', 'autre'] as const;

/** Contribution de terrain à l'Observatoire (témoignage, données, usage observé de l'IA). */
export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return json({ ok: false, error: 'Requête invalide.' }, 400);
  if (isBot(body)) return json({ ok: true });

  const kind = clean(body.type, 20) as (typeof KINDS)[number];
  const message = clean(body.message, 5000);
  const email = clean(body.email, 254).toLowerCase();
  const errors: Record<string, string> = {};
  if (!KINDS.includes(kind)) errors.type = 'Choisissez le type de contribution.';
  if (message.length < 10) errors.message = 'Votre message est trop court (10 caractères minimum).';
  if (email && !EMAIL.test(email)) errors.email = 'Cette adresse e-mail ne semble pas valide.';
  if (body.consent !== true) errors.consent = 'Merci de confirmer avoir pris connaissance de l’information sur vos données.';
  if (Object.keys(errors).length) return json({ ok: false, errors, error: 'Certains champs sont à corriger.' }, 422);

  const admin = createAdminClient();
  if (!admin) return json({ ok: false, error: 'Service indisponible.' }, 503);
  const { user } = await currentUser();
  const { error } = await admin.from('observatory_contributions').insert({
    user_id: user?.id ?? null,
    name: clean(body.nom, 120) || null,
    email: email || null,
    metier: clean(body.metier, 120) || null,
    sector: clean(body.secteur, 120) || null,
    kind,
    message,
    may_publish: body.publication === true,
    consent_at: new Date().toISOString(),
  });
  if (error) {
    console.error('observatoire: contribution non enregistrée', error.code);
    return json({ ok: false, error: 'Contribution non enregistrée. Réessayez.' }, 500);
  }
  return json({ ok: true });
}
