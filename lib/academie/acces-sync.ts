import 'server-only';
import { cookies } from 'next/headers';
import { ACCESS_COOKIE, readAccess, setAccessCookies } from './acces-cookie';
import type { createClient } from '@/lib/supabase/server';

type Client = NonNullable<Awaited<ReturnType<typeof createClient>>>;

/**
 * Ouvre sur cet appareil les formations du compte connecté (cookie signé lu par le middleware).
 * Appelé après une connexion par mot de passe (action serveur). Le retour d'un lien e-mail fait de même dans auth/callback.
 */
export async function syncAccessFromAccount(supabase: Client, userId: string, secure = true) {
  const { data: rows } = await supabase.from('enrollments').select('course_slug').eq('user_id', userId);
  if (!rows?.length) return;
  const jar = await cookies();
  const current = await readAccess(jar.get(ACCESS_COOKIE)?.value);
  await setAccessCookies({ cookies: { set: (n, v, o) => jar.set(n, v, o) } }, [...current, ...rows.map((r) => r.course_slug)], secure);
}
