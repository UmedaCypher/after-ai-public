// Exécuter avec node scripts/test-stripe.cjs. Aucune connexion externe.
const esbuild = require('esbuild');
const Stripe = require('stripe');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const slug = 'utiliser-l-ia-au-travail';
const order = { id:'o1', status:'pending',user_id:'u1', course_slug:slug, currency:'EUR',amount_cents:4900,provider:'stripe_test',kind:'course',provider_ref:'cs_test_1' };
let enrollment;
const db = {from(table) {
  let changes;
  const conditions = [];
  const row = table==='orders' ? order : table==='courses' ? {status:'disponible',currency:'EUR',price_cents:4900} : enrollment;
  return {
    select(){return this},eq(k,v){conditions.push([k,v]);return this},
    update(values){changes=values;return this},
    single(){return this.maybeSingle()},
    maybeSingle(){
      if (!row || conditions.some(([k,v])=>row[k]!==v)) return {data:null};
      return {data:Object.assign(row,changes)};
    },
    upsert(values,opts){assert.equal(opts.ignoreDuplicates,true);assert.equal(table,'enrollments');enrollment ??= values;return {}}
  }
}};
const mocks = {'server-only':{},'next/server':{connection:async()=>{}},stripe:Stripe,
  '@/lib/supabase/server':{currentUser:async()=>({user:{id:'u1'},supabase:db}),createAdminClient:()=>db}};
function load(file) {
  const js=esbuild.transformSync(fs.readFileSync(file,'utf8'),{loader:'ts',format:'cjs',target:'node22'}).code;
  const exp={exports:{}};
  new Function('require','module',js)(name=>{assert.ok(name in mocks,name);return mocks[name]},exp);
  return exp.exports;
}
Object.assign(process.env,{STRIPE_MODE:'test',STRIPE_SECRET_KEY:'sk_test_mock',SUPABASE_URL:'http://localhost:54321',STRIPE_WEBHOOK_SECRET:'whsec_mock',SUPABASE_SECRET_KEY:'mock'});
const access=mocks['@/lib/paiement/acces']=mocks['./acces']=load('lib/paiement/acces.ts');
const payment=mocks['@/lib/paiement/stripe']=load('lib/paiement/stripe.ts');
const hook=load('app/api/stripe/webhook/route.ts');
const session={id:'cs_test_1',metadata:{application:'institut1801',cours:slug},mode:'payment',payment_status:'paid',client_reference_id:'u1',amount_total:4900,currency:'eur',livemode:false};
async function send(overrides={},bad=false){
  const payload=JSON.stringify({type:'checkout.session.completed',livemode:false,data:{object:{...session,...overrides}}});
  const signature=await payment.client().webhooks.generateTestHeaderStringAsync({payload,secret:'whsec_mock'});
  return (await hook.POST(new Request('https://localhost/',{method:'POST',body:bad ? payload+' ' : payload,headers:{'stripe-signature':signature}}))).status;
}
(async()=>{
  assert.equal(await access.inscrit(slug),false);
  assert.equal(await send({},true),400);
  assert.equal(await send({payment_status:'unpaid'}),200);
  assert.equal(await send({amount_total:1}),500);
  assert.equal(await send({client_reference_id:'u2'}),500);
  assert.equal(enrollment,undefined);
  assert.equal(await send(),200);
  assert.equal(await send(),200);
  assert.equal(await access.inscrit(slug),true);
  order.status='refunded';
  assert.equal(await send(),200);
  assert.equal(await access.inscrit(slug),false);
  process.env.STRIPE_MODE='live';
  assert.equal(access.mode(),null);
  assert.equal((await hook.POST(new Request('https://localhost/'))).status,503);
  console.log('Stripe OK — signature, paiement, identité, montant, doublon, accès, remboursement marqué en base et mode.');
})().catch(err=>{console.error(err);process.exitCode=1});
