import { NextResponse, type NextRequest } from 'next/server';
import { ACCESS_COOKIE, readAccess, setAccessCookies } from '@/lib/academie/acces-cookie';
import { createAdminClient } from '@/lib/supabase/server';

/**
 * Lien d'accès personnel (colonne « lien » de access_requests, envoyé après réception du virement) : vérifie le
 * jeton, ouvre la formation sur cet appareil (cookie signé) et renvoie vers la formation. Chaque lien sert sur
 * un nombre limité d'appareils (max_devices). Avec un compte, la connexion ouvre aussi l'accès (auth/callback).
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const go = (path: string) => {
    const r = NextResponse.redirect(new URL(path, request.url), 303);
    r.headers.set('Cache-Control', 'no-store');
    return r;
  };
  const supabase = createAdminClient();
  if (!/^[a-f0-9]{36}$/.test(token) || !supabase) return go('/academie/?acces=invalide');

  const { data: row } = await supabase.from('access_requests').select('id, course_slug, status, uses, max_devices').eq('token', token).maybeSingle();
  if (!row || row.status !== 'paye') return go(row ? `/academie/${row.course_slug}/?acces=invalide` : '/academie/?acces=invalide');

  const current = await readAccess(request.cookies.get(ACCESS_COOKIE)?.value);
  if (!current.includes(row.course_slug)) {
    if (row.uses >= row.max_devices) return go(`/academie/${row.course_slug}/?acces=limite`);
    await supabase.from('access_requests').update({ uses: row.uses + 1 }).eq('id', row.id);
  }
  const res = go(`/academie/${row.course_slug}/?acces=ouvert`);
  if (!(await setAccessCookies(res, [...current, row.course_slug], request.nextUrl.protocol === 'https:'))) {
    return go(`/academie/${row.course_slug}/?acces=indisponible`);
  }
  return res;
}
