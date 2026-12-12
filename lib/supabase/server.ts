import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { createClient as createJsClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { supabaseConfig } from './config';
import type { Database } from './types';

/**
 * Client lié à la session de la personne (cookies). Soumis à RLS.
 * Dans un composant serveur, l'écriture des cookies échoue sans conséquence : le middleware
 * rafraîchit la session avant le rendu.
 */
export async function createClient() {
  const cfg = supabaseConfig();
  if (!cfg) return null;
  const cookieStore = await cookies();
  return createServerClient<Database>(cfg.url, cfg.publishableKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Appel depuis un composant serveur : ignoré, le middleware s'en charge.
        }
      },
    },
  });
}

/**
 * Client « administrateur » avec la clé secrète : contourne RLS.
 * Réservé aux routes serveur qui écrivent ce que les visiteurs ne peuvent pas écrire eux-mêmes
 * (formulaires publics, commandes après paiement). Ne jamais le passer à un composant client.
 */
export function createAdminClient() {
  const cfg = supabaseConfig();
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!cfg || !secret) return null;
  return createJsClient<Database>(cfg.url, secret, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

/** Identité de la personne connectée (JWT vérifié), ou null. */
export async function currentUser() {
  const supabase = await createClient();
  if (!supabase) return { supabase: null, user: null } as const;
  const { data } = await supabase.auth.getClaims();
  const c = data?.claims;
  const user = c?.sub ? { id: c.sub, email: (c.email as string | undefined) ?? null } : null;
  return { supabase, user } as const;
}
