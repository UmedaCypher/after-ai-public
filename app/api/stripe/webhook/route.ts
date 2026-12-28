import Stripe from 'stripe';
import { client, livrer } from '@/lib/paiement/stripe';
import { mode } from '@/lib/paiement/acces';

export async function POST(req: Request) {
  if (!mode()) return new Response(null,{status:503});
  const signature = req.headers.get('stripe-signature');
  if (!signature) return new Response(null,{status:400});
  let event: Stripe.Event;
  try {
    event = await client().webhooks.constructEventAsync(await req.text(),signature,
      process.env.STRIPE_WEBHOOK_SECRET!,undefined,Stripe.createSubtleCryptoProvider());
  } catch { return new Response(null,{status:400}); }
  if (event.livemode !== (mode() === 'live')) return new Response(null,{status:400});
  try {
    if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
      await livrer(event.data.object);
    }
    return new Response(null,{status:200});
  } catch { return new Response(null,{status:500}); }
}
