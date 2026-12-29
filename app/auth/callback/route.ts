import { NextResponse, type NextRequest } from 'next/server';
import type { EmailOtpType } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { safeNext } from '@/lib/supabase/redirect';
import { ACCESS_COOKIE, readAccess, setAccessCookies } from '@/lib/academie/acces-cookie';

/**
 * Retour du lien de connexion envoyé par e-mail.
 * - `code` : lien PKCE par défaut de Supabase (ouvert dans le même navigateur que la demande).
 * - `token_hash` + `type` : modèle d'e-mail personnalisé, fonctionne aussi d'un autre appareil.
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const next = safeNext(params.get('suite'));
  const supabase = await createClient();
  const fail = (raison: string) => NextResponse.redirect(new URL(`/connexion/?erreur=${raison}`, request.url));
  if (!supabase) return fail('indisponible');

  const code = params.get('code');
  const tokenHash = params.get('token_hash');
  const type = params.get('type') as EmailOtpType | null;

  const { error } = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : tokenHash && type
      ? await supabase.auth.verifyOtp({ type, token_hash: tokenHash })
      : { error: new Error('lien incomplet') };

  if (error) return fail('lien');
  const res = NextResponse.redirect(new URL(next, request.url));

  // Les formations du compte s'ouvrent aussi sur cet appareil (contrôle par le middleware, cookie signé).
  const { data: user } = await supabase.auth.getUser();
  if (user.user) {
    const { data: rows } = await supabase.from('enrollments').select('course_slug').eq('user_id', user.user.id);
    if (rows?.length) {
      const current = await readAccess(request.cookies.get(ACCESS_COOKIE)?.value);
      await setAccessCookies(res, [...current, ...rows.map((r) => r.course_slug)], request.nextUrl.protocol === 'https:');
    }
  }
  return res;
}
