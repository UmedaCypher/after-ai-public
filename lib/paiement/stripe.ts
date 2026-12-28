import 'server-only';
import Stripe from 'stripe';
import { mode } from './acces';
import { createAdminClient } from '@/lib/supabase/server';

export function client() {
  if (!mode()) throw new Error('Paiement désactivé');
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    httpClient: Stripe.createFetchHttpClient(), maxNetworkRetries: 1, timeout: 10000,
  });
}

// Le montant et le titulaire proviennent de la commande préparée avant la redirection.
// Les doublons sont sans effet. Une livraison interrompue peut reprendre après le paiement.
export async function livrer(s: Stripe.Checkout.Session) {
  if (s.metadata?.application !== 'institut1801' || s.payment_status !== 'paid' || s.mode !== 'payment') return;
  const admin = createAdminClient();
  if (!admin || !mode() || s.livemode !== (mode() === 'live')) throw new Error('Mode incorrect');
  const { data: order, error } = await admin.from('orders').select('*').eq('provider_ref',s.id)
    .eq('provider',s.livemode ? 'stripe' : 'stripe_test').eq('kind','course').single();
  if (error || !order?.user_id || !order.course_slug || order.amount_cents !== s.amount_total ||
    order.currency.toLowerCase() !== s.currency || order.user_id !== s.client_reference_id ||
    order.course_slug !== s.metadata.cours) throw new Error('Commande non concordante');
  if (order.status === 'pending') {
    const result = await admin.from('orders').update({status:'paid'}).eq('id',order.id).eq('status','pending').select('id').single();
    if (result.error) throw new Error('Confirmation à reprendre');
  } else if (order.status !== 'paid') return;
  const result = await admin.from('enrollments').upsert({
    user_id:order.user_id, course_slug:order.course_slug, source:'purchase', order_id:order.id,
  }, {onConflict:'user_id,course_slug',ignoreDuplicates:true});
  if (result.error) throw new Error('Inscription à reprendre');
}
