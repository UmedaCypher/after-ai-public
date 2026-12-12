/**
 * Réglages Supabase, lus à l'exécution (variables du Worker Cloudflare, ou .dev.vars en local).
 *
 * - SUPABASE_URL et SUPABASE_PUBLISHABLE_KEY : publics par nature (la clé publishable est faite pour le
 *   navigateur ; les règles RLS protègent les données). Déclarés dans wrangler.jsonc > vars.
 * - SUPABASE_SECRET_KEY : contourne RLS. Secret Cloudflare uniquement (`wrangler secret put`), jamais
 *   dans le dépôt ni dans une variable NEXT_PUBLIC_.
 *
 * Tant que ces variables sont absentes, le site fonctionne comme avant (formulaires dans D1, comptes masqués).
 */
export type SupabaseConfig = { url: string; publishableKey: string };

export function supabaseConfig(): SupabaseConfig | null {
  const url = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  return url && publishableKey ? { url, publishableKey } : null;
}

export const supabaseEnabled = () => supabaseConfig() !== null;
