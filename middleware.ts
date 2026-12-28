import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { ACCESS_COOKIE, readAccess } from '@/lib/academie/acces-cookie';
import { paidCourses } from '@/lib/academie/acces-map';

/** Modules des formations payantes : le premier est en essai libre, les suivants demandent un lien d'accès. */
async function gateModule(request: NextRequest): Promise<NextResponse | null> {
  const [, academie, course, mod] = request.nextUrl.pathname.split('/');
  if (academie !== 'academie' || !course || !mod || mod === 'attestation') return null;
  const free = paidCourses[course];
  if (!free || free.includes(mod)) return null;
  if ((await readAccess(request.cookies.get(ACCESS_COOKIE)?.value)).includes(course)) return null;
  const to = request.nextUrl.clone();
  to.pathname = `/academie/${course}/`;
  to.search = '?acces=reserve';
  to.hash = 'acces';
  const res = NextResponse.redirect(to, 307);
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

/**
 * Contrôle l'accès aux modules payants de l'Académie, rafraîchit la session Supabase avant le rendu des pages qui en dépendent, et protège /compte/.
 *
 * Fichier `middleware.ts` (runtime Edge) plutôt que `proxy.ts` (Node.js) : OpenNext Cloudflare ne prend
 * en charge le middleware Node.js qu'à titre expérimental. Le matcher reste étroit pour ne pas toucher
 * aux pages publiques, servies en statique.
 */
export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/academie/')) return (await gateModule(request)) ?? NextResponse.next();

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return NextResponse.next({ request });

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        Object.entries(headers ?? {}).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });

  // Rien entre la création du client et getClaims() : c'est ce qui rafraîchit la session.
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims && request.nextUrl.pathname.startsWith('/compte')) {
    const login = request.nextUrl.clone();
    login.pathname = '/connexion/';
    login.search = `?suite=${encodeURIComponent(request.nextUrl.pathname)}`;
    const redirect = NextResponse.redirect(login);
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  }
  return response;
}

export const config = {
  matcher: ['/academie/:course/:module/:path*', '/compte/:path*', '/connexion/:path*', '/auth/:path*', '/api/:path*'],
};
