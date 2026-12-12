import { createAdminClient, currentUser } from '@/lib/supabase/server';
import { clean, json, readJson } from '@/lib/supabase/http';

/**
 * Utilisation d'un code d'accès (licence d'une entreprise ou d'un territoire).
 * Code lié à une formation → inscription à cette formation ; sinon → 1801+ jusqu'à `access_until`.
 */
export async function POST(request: Request) {
  const body = await readJson(request);
  const code = clean(body?.code, 32).toUpperCase().replace(/\s+/g, '');
  if (!/^[A-Z0-9-]{6,32}$/.test(code)) return json({ ok: false, error: 'Ce code n’est pas valide.' }, 422);

  const { user } = await currentUser();
  const admin = createAdminClient();
  if (!admin) return json({ ok: false, error: 'Service indisponible.' }, 503);
  if (!user) return json({ ok: false, error: 'Connectez-vous pour utiliser un code.' }, 401);

  const { data: c } = await admin.from('access_codes').select('*').eq('code', code).maybeSingle();
  const now = new Date();
  if (!c || (c.expires_at && new Date(c.expires_at) < now)) return json({ ok: false, error: 'Ce code n’existe pas ou a expiré.' }, 404);

  const { count } = await admin.from('access_code_redemptions').select('*', { count: 'exact', head: true }).eq('code_id', c.id);
  const { data: mine } = await admin.from('access_code_redemptions').select('code_id').eq('code_id', c.id).eq('user_id', user.id).maybeSingle();
  if (!mine && (count ?? 0) >= c.max_uses) return json({ ok: false, error: 'Toutes les places de ce code ont été utilisées.' }, 409);

  if (!mine) {
    const { error } = await admin.from('access_code_redemptions').insert({ code_id: c.id, user_id: user.id });
    if (error && error.code !== '23505') return json({ ok: false, error: 'Code non enregistré. Réessayez.' }, 500);
  }

  if (c.course_slug) {
    await admin.from('enrollments').upsert(
      { user_id: user.id, course_slug: c.course_slug, source: 'organization', organization_id: c.organization_id },
      { onConflict: 'user_id,course_slug', ignoreDuplicates: true },
    );
  } else if (c.access_until) {
    const ref = `code:${c.id}:${user.id}`;
    await admin.from('subscriptions').upsert(
      { user_id: user.id, plan: 'plus', status: 'active', current_period_end: c.access_until, provider: 'code', provider_ref: ref },
      { onConflict: 'provider_ref' },
    );
  }
  return json({ ok: true, course: c.course_slug, until: c.access_until });
}
