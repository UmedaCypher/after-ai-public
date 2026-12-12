'use client';

import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseConfig } from './config';
import type { Database } from './types';

/** Client navigateur. La configuration vient du serveur (props), pas d'une variable NEXT_PUBLIC_. */
export const createClient = (cfg: SupabaseConfig) => createBrowserClient<Database>(cfg.url, cfg.publishableKey);
