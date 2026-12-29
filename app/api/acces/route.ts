import { getCloudflareContext } from '@opennextjs/cloudflare';
import { getCourse } from '@/lib/courses';
import { formations } from '@/lib/catalogue';
import { createAdminClient } from '@/lib/supabase/server';

/**
 * Demande d'accès à une formation payante, enregistrée dans Supabase (`access_requests`, avec une référence de
 * virement et un jeton d'accès créé d'avance) et recopiée dans `contact_requests` (Supabase et D1).
 * L'accès n'est ouvert qu'après passage au statut `paye` : voir supabase/README.md, « Accès aux formations ».
 */
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const clean = (v: unknown, max: number) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max);
const json = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/** Référence lisible au téléphone et sur un libellé de virement : sans 0/O ni 1/I. */
function reference() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const b = crypto.getRandomValues(new Uint8Array(6));
  return `I1801-${Array.from(b, (x) => abc[x % abc.length]).join('')}`;
}

function token() {
  return Array.from(crypto.getRandomValues(new Uint8Array(18)), (x) => x.toString(16).padStart(2, '0')).join('');
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Requête invalide.' }, 400);
  }
  if (typeof data.website === 'string' && data.website.trim() !== '') return json({ ok: true, reference: reference() });

  const course = getCourse(clean(data.course, 120));
  const fiche = course && formations.find((f) => (f.course ?? f.slug) === course.slug);
  const name = clean(data.name, 120);
  const email = clean(data.email, 254).toLowerCase();
  const buyer = data.buyer === 'organisation' ? 'organisation' : 'particulier';
  const organisation = clean(data.organisation, 160);
  const places = buyer === 'organisation' ? Math.min(Math.max(parseInt(String(data.places ?? '1'), 10) || 1, 1), 1000) : 1;
  const message = clean(data.message, 2000);

  const errors: Record<string, string> = {};
  if (!course || course.free) errors.course = 'Formation inconnue.';
  if (name.length < 2) errors.name = 'Indiquez votre prénom et votre nom.';
  if (!EMAIL.test(email)) errors.email = 'Cette adresse e-mail ne semble pas valide.';
  if (buyer === 'organisation' && organisation.length < 2) errors.organisation = 'Indiquez le nom de votre organisation.';
  if (data.consent !== true) errors.consent = 'Merci de confirmer avoir pris connaissance de l’information sur vos données.';
  if (Object.keys(errors).length || !course) return json({ ok: false, errors, error: 'Certains champs sont à corriger.' }, 422);

  const price = fiche?.price ?? 'Sur devis';
  const ref = reference();
  const summary = `Demande d'accès ${ref} · ${course.title} · ${price}${buyer === 'organisation' ? ` · ${places} place(s)` : ''}${message ? `\n\n${message}` : ''}`;

  const supabase = createAdminClient();
  if (!supabase) return json({ ok: false, error: 'Votre demande n’a pas pu être enregistrée. Réessayez dans quelques minutes.' }, 500);
  const { error } = await supabase.from('access_requests').insert({
    reference: ref, course_slug: course.slug, course_title: course.title, price_label: price, name, email, buyer,
    organisation: organisation || null, places, message: message || null, token: token(),
    max_devices: buyer === 'organisation' ? places + 2 : 3, consent_at: new Date().toISOString(),
  });
  if (error) {
    console.error('acces: échec Supabase', error);
    return json({ ok: false, error: 'Votre demande n’a pas pu être enregistrée. Réessayez dans quelques minutes.' }, 500);
  }

  // Copies pour le suivi commercial : Supabase et D1 (lu par le tableau de prospection). Sans effet sur la réponse.
  const orgType = buyer === 'organisation' ? 'autre' : 'particulier';
  await Promise.allSettled([
    supabase.from('contact_requests').insert({
      name, email, organisation: organisation || null, role: null, org_type: orgType, subject: 'acces', message: summary,
      consent_at: new Date().toISOString(),
    }),
    (async () => {
      const { env } = await getCloudflareContext({ async: true });
      await env.DB.prepare(
        `INSERT INTO contact_requests (name, email, organisation, role, org_type, subject, message, consent_at)
         VALUES (?1, ?2, ?3, NULL, ?4, 'acces', ?5, datetime('now'))`,
      ).bind(name, email, organisation || null, orgType, summary).run();
    })(),
  ]);

  return json({ ok: true, reference: ref });
}
