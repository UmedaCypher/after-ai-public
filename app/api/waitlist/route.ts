import { getCloudflareContext } from '@opennextjs/cloudflare';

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
  const source = String(data.source ?? 'lancement').slice(0, 40);

  if (!EMAIL.test(email) || email.length > 254) return json({ ok: false, field: 'email', error: 'Cette adresse e-mail ne semble pas valide.' }, 422);
  if (data.consent !== true) return json({ ok: false, field: 'consent', error: 'Merci de cocher la case pour recevoir nos e-mails.' }, 422);

  const { env } = await getCloudflareContext({ async: true });
  await env.DB.prepare(
    `INSERT INTO waitlist (email, profile, source, consent_at) VALUES (?1, ?2, ?3, datetime('now'))
     ON CONFLICT(email) DO UPDATE SET profile = COALESCE(excluded.profile, waitlist.profile)`,
  )
    .bind(email, (PROFILES as readonly string[]).includes(profile) ? profile : null, source)
    .run();

  return json({ ok: true });
}
