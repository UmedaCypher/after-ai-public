import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createAdminClient } from '@/lib/supabase/server';
import { getFormation } from '@/lib/catalogue';

const PROFILES = ['salarie', 'reconversion', 'entreprise', 'autre'] as const;
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

function json(body: object, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Requête invalide.' }, 400);
  }

  // Champ piège : rempli uniquement par les robots.
  if (typeof data.website === 'string' && data.website.trim() !== '') return json({ ok: true });

  const email = String(data.email ?? '').trim().toLowerCase();
  const profile = String(data.profile ?? '');
  const source = String(data.source ?? 'lancement').slice(0, 100);

  if (!EMAIL.test(email) || email.length > 254) return json({ ok: false, field: 'email', error: 'Cette adresse e-mail ne semble pas valide.' }, 422);
  if (data.consent !== true) return json({ ok: false, field: 'consent', error: 'Merci de cocher la case pour recevoir nos e-mails.' }, 422);

  const prof = (PROFILES as readonly string[]).includes(profile) ? profile : null;

  // Supabase (base principale) et D1 (lu par le tableau de prospection) : succès si l'un des deux a réussi.
  const [sb, d1] = await Promise.allSettled([
    (async () => {
      const supabase = createAdminClient();
      if (!supabase) throw new Error('Supabase non configuré');
      // Inscription déjà présente : on ne remplace le profil que s'il est fourni.
      const row = { email, source, consent_at: new Date().toISOString(), ...(prof ? { profile: prof } : {}) };
      const { error } = await supabase.from('waitlist').upsert(row, { onConflict: 'email', ignoreDuplicates: !prof });
      if (error) throw error;
    })(),
    (async () => {
      const { env } = await getCloudflareContext({ async: true });
      await env.DB.prepare(
        `INSERT INTO waitlist (email, profile, source, consent_at) VALUES (?1, ?2, ?3, datetime('now'))
         ON CONFLICT(email) DO UPDATE SET profile = COALESCE(excluded.profile, waitlist.profile)`,
      )
        .bind(email, prof, source)
        .run();
    })(),
  ]);
  // « Me prévenir à l'ouverture » d'une formation (formulaire de la fiche, source `academie-<slug>`).
  const formation = source.startsWith('academie-') ? getFormation(source.slice('academie-'.length)) : undefined;
  const admin = createAdminClient();
  if (formation && admin) {
    const { error } = await admin.from('course_notifications').upsert(
      { email, course_slug: formation.slug, consent_at: new Date().toISOString() },
      { onConflict: 'email,course_slug', ignoreDuplicates: true },
    );
    if (error) console.error('waitlist: alerte formation non enregistrée', error.code);
  }

  if (sb.status === 'rejected' && createAdminClient()) console.error('waitlist: échec Supabase', sb.reason);
  if (d1.status === 'rejected') console.error('waitlist: échec D1', d1.reason);
  if (sb.status === 'rejected' && d1.status === 'rejected') {
    return json({ ok: false, error: 'L’inscription n’a pas pu être enregistrée. Réessayez dans un instant.' }, 500);
  }

  return json({ ok: true });
}
