import { NextResponse, type NextRequest } from 'next/server';
import type { EmailOtpType } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { safeNext } from '@/lib/supabase/redirect';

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
  return NextResponse.redirect(new URL(next, request.url));
}
