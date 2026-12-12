import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { EMAIL, clean, isBot, json, readJson } from '@/lib/supabase/http';

/** Inscription à un atelier, une conférence ou un webinaire publié. */
export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return json({ ok: false, error: 'Requête invalide.' }, 400);
  if (isBot(body)) return json({ ok: true });

  const eventId = clean(body.evenement, 40);
  const name = clean(body.nom, 120);
  const email = clean(body.email, 254).toLowerCase();
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.nom = 'Indiquez votre prénom et votre nom.';
  if (!EMAIL.test(email)) errors.email = 'Cette adresse e-mail ne semble pas valide.';
  if (body.consent !== true) errors.consent = 'Merci d’accepter l’utilisation de vos coordonnées pour cet événement.';
  if (Object.keys(errors).length) return json({ ok: false, errors, error: 'Certains champs sont à corriger.' }, 422);

  const admin = createAdminClient();
  if (!admin) return json({ ok: false, error: 'Service indisponible.' }, 503);
  const { data: ev } = await admin.from('events').select('id, capacity, status, is_public, starts_at').eq('id', eventId).maybeSingle();
  if (!ev || !ev.is_public || ev.status !== 'ouvert' || new Date(ev.starts_at) < new Date()) {
    return json({ ok: false, error: 'Les inscriptions à cet événement sont fermées.' }, 409);
  }
  if (ev.capacity) {
    const { count } = await admin.from('event_registrations').select('*', { count: 'exact', head: true }).eq('event_id', ev.id);
    if ((count ?? 0) >= ev.capacity) return json({ ok: false, error: 'Cet événement est complet.' }, 409);
  }

  const { user } = await currentUser();
  const { error } = await admin.from('event_registrations').upsert(
    { event_id: ev.id, user_id: user?.id ?? null, name, email, consent_at: new Date().toISOString() },
    { onConflict: 'event_id,email', ignoreDuplicates: true },
  );
  if (error) {
    console.error('événement: inscription impossible', error.code);
    return json({ ok: false, error: 'Inscription non enregistrée. Réessayez.' }, 500);
  }
  return json({ ok: true });
}
