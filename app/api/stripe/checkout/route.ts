import { getCourse } from '@/lib/courses';
import { site } from '@/lib/site';
import { currentUser, createAdminClient } from '@/lib/supabase/server';
import { inscrit, mode, tarif } from '@/lib/paiement/acces';
import { client } from '@/lib/paiement/stripe';

export async function POST(req: Request) {
  const env = mode();
  if (!env) return new Response('Paiement indisponible', {status:503});
  const origin = env === 'live' ? site.url : process.env.STRIPE_TEST_ORIGIN;
  if (!origin || req.headers.get('origin') !== origin) return new Response(null,{status:403});
  const form = await req.formData().catch(()=>null);
  const c = getCourse(String(form?.get('cours') ?? ''));
  if (!c || c.free) return new Response(null,{status:404});
  const path = '/academie/' + c.slug + '/';
  const back = (suffix:string) => Response.redirect(origin + path + suffix,303);
  const {user} = await currentUser();
  if (!user) return Response.redirect(origin+'/connexion/?suite='+encodeURIComponent(path),303);
  try {
    if (await inscrit(c.slug)) return back('');
    const amount = await tarif(c);
    const admin = createAdminClient();
    if (!admin || !amount || String(amount) !== form?.get('tarif')) return back('?paiement=erreur');
    const stripe = client();
    const session = await stripe.checkout.sessions.create({
      mode:'payment', locale:'fr', adaptive_pricing:{enabled:false}, allowed_payment_method_types:['card'],
      client_reference_id:user.id, customer_email:user.email ?? undefined,
      metadata:{application:'institut1801',cours:c.slug},
      line_items:[{quantity:1,price_data:{currency:'eur',unit_amount:amount,tax_behavior:'inclusive',product_data:{name:c.title}}}],
      success_url:origin+path+'?paiement=retour', cancel_url:origin+path+'?paiement=annule',
    }, { idempotencyKey: ['formation',env,user.id,c.slug,amount,Math.floor(Date.now()/1800000)].join(':') });
    if (!session.url || session.livemode !== (env === 'live')) return back('?paiement=erreur');
    const { error } = await admin.from('orders').upsert({
      kind:'course', user_id:user.id, course_slug:c.slug, amount_cents:amount, currency:'EUR',
      provider:env === 'live' ? 'stripe' : 'stripe_test', provider_ref:session.id, status:'pending',
    },{onConflict:'provider_ref',ignoreDuplicates:true});
    if (error) return back('?paiement=erreur');
    return Response.redirect(session.url,303);
  } catch { return back('?paiement=erreur'); }
}
