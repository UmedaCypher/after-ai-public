import { connection } from 'next/server';
import 'server-only';
import { currentUser, createAdminClient } from '@/lib/supabase/server';
import type { Course } from '@/lib/courses';

export async function inscrit(slug: string) {
  await connection();
  const { user, supabase } = await currentUser();
  if (!user || !supabase) return false;
  const {data, error} = await supabase.from('enrollments').select('source,order_id')
    .eq('user_id', user.id).eq('course_slug', slug).maybeSingle();
  if (error) throw new Error('Inscription indisponible');
  if (!data || data.source === 'free') return false;
  if (data.source !== 'purchase') return true;
  if (!data.order_id) return false;
  const order = await supabase.from('orders').select('status,provider').eq('id',data.order_id)
    .eq('user_id',user.id).eq('course_slug',slug).maybeSingle();
  if (order.error) throw new Error('Commande indisponible');
  return order.data?.status === 'paid' && (order.data.provider !== 'stripe_test' || mode() === 'test');
}

export function mode() {
  const key = process.env.STRIPE_SECRET_KEY || '';
  if (!process.env.STRIPE_WEBHOOK_SECRET || !process.env.SUPABASE_SECRET_KEY) return null;
  if (process.env.STRIPE_MODE === 'live' && /^(sk|rk)_live_/.test(key)) return 'live';
  if (process.env.STRIPE_MODE === 'test' && /^(sk|rk)_test_/.test(key)
    && process.env.SUPABASE_URL && !process.env.SUPABASE_URL.includes('lputquifhlkoyloszxfg')) return 'test';
  return null;
}

export async function tarif(c: Course) {
  const env = mode();
  if (!env || c.free || !c.modules.length || c.upcoming?.length || (env === 'live' && c.draft)) return null;
  const admin = createAdminClient();
  if (!admin) return null;
  const { data } = await admin.from('courses').select('price_cents,currency,status')
    .eq('slug',c.slug).maybeSingle();
  if (!data || data.status !== 'disponible' || data.currency !== 'EUR' || data.price_cents < 50) return null;
  return data.price_cents;
}
