/* One-time synthetic Stripe API smoke: isolated anonymous sandbox only.
 * Never use a connected account, real customer, real card, or live key.
 * No Supabase writes, webhook endpoint, transfers, payouts or artifacts.
 */
"use strict";
const assert=require("node:assert/strict");
const {spawnSync}=require("node:child_process");
const {randomUUID}=require("node:crypto");
const F4=require("../f4-finance.js");
let step="guard",checks=0;
const pass=label=>{checks++;console.log("PASS "+label)};
const need=(ok)=>assert.ok(ok,"fixture check failed");
async function main(){
 need(process.env.GITHUB_ACTIONS==="true"&&process.env.GITHUB_REPOSITORY==="bonecodesign/salvamotoca"&&process.env.GITHUB_HEAD_REF==="test/f4-ephemeral-stripe-sandbox"&&process.env.SM_EPHEMERAL_STRIPE==="yes");
 need(!process.env.STRIPE_API_KEY&&!process.env.STRIPE_SECRET_KEY);
 step="sandbox create";
 const out=spawnSync("stripe",["sandbox","create","--email","salvamotoca-fixture@example.com","--non-interactive"],{encoding:"utf8",timeout:120000,maxBuffer:1024*1024,stdio:["ignore","pipe","pipe"]});
 need(out.status===0);
 // CLI emits JSON and potentially informational text. Never print either.
 const raw=out.stdout||"",first=raw.indexOf("{"),last=raw.lastIndexOf("}");
 need(first>=0&&last>first);
 const sandbox=JSON.parse(raw.slice(first,last+1));
 need(/^rkcs_test_[A-Za-z0-9_]+$/.test(sandbox.secret_key||"")&&/^pk_test_[A-Za-z0-9_]+$/.test(sandbox.publishable_key||"")&&/^acct_[A-Za-z0-9]+$/.test(sandbox.account_id||""));
 need(Number.isFinite(Date.parse(sandbox.expires_at))&&Date.parse(sandbox.expires_at)>Date.now());
 const key=sandbox.secret_key;
 pass("temporary test-only sandbox provisioned");
 async function request(path,method="GET",fields={}){
  need(/^\/v1\/(account|balance|customers(?:\/cus_[A-Za-z0-9]+)?|payment_intents(?:\/pi_[A-Za-z0-9]+)?|charges\/ch_[A-Za-z0-9]+|refunds)$/.test(path));
  const headers={Authorization:"Bearer "+key,Accept:"application/json"};
  let body;
  if(method==="POST"){headers["Content-Type"]="application/x-www-form-urlencoded";headers["Idempotency-Key"]=randomUUID();body=new URLSearchParams(fields);}
  const r=await fetch("https://api.stripe.com"+path,{method,headers,body,redirect:"error",signal:AbortSignal.timeout(20000)});
  need(r.ok);return r.json();
 }
 step="account and test balance";
 const account=await request("/v1/account"),balance=await request("/v1/balance");
 need(account.object==="account"&&account.id===sandbox.account_id&&balance.object==="balance"&&balance.livemode===false);
 pass("isolated account matches and test mode verified");
 console.log("SM_SANDBOX_COUNTRY_BR="+(account.country==="BR"));
 const q=F4.quoteSnapshot({quoteId:randomUUID(),requestId:randomUUID(),items:[{kind:"service",code:"pneu_furado",amountCents:23000},{kind:"travel",code:"deslocamento",amountCents:4000}]});
 const b=F4.costBreakdown({quote:q});
 need(b.customerSubtotalBeforeProcessingCents===29300&&b.providerReceivableCents===24700&&b.commissionCents===4600&&b.customerTotalCents===null&&!b.paymentAllowed);
 // Test the known pre-processing subtotal; actual PSP fee and Brazilian
 // pricing remain unverified. This is not an accepted live customer total.
 const amount=b.customerSubtotalBeforeProcessingCents,attempt=randomUUID();
 let customer=null;
 try{
  step="synthetic customer";
  customer=await request("/v1/customers","POST",{"description":"Salva Motoca synthetic CI fixture","metadata[project]":"salvamotoca","metadata[fixture]":"ephemeral"});
  need(customer.livemode===false&&/^cus_[A-Za-z0-9]+$/.test(customer.id));pass("synthetic sandbox customer");
  step="confirm test payment";
  const meta={project:"salvamotoca",attempt_id:attempt,request_id:q.requestId,quote_id:q.quoteId,customer_id:randomUUID(),provider_id:randomUUID()};
  const fields={amount:String(amount),currency:"brl",customer:customer.id,payment_method:"pm_card_visa",confirm:"true","payment_method_types[]":"card",transfer_group:"sm_"+attempt,description:"Synthetic test only"};
  for(const [k,v] of Object.entries(meta))fields["metadata["+k+"]"]=v;
  const pi=await request("/v1/payment_intents","POST",fields);
  need(pi.livemode===false&&pi.status==="succeeded"&&pi.amount_received===amount&&pi.currency==="brl"&&pi.customer===customer.id&&/^pi_[A-Za-z0-9]+$/.test(pi.id)&&/^ch_[A-Za-z0-9]+$/.test(pi.latest_charge));
  pass("BRL synthetic payment captured in test mode");
  step="independent reconciliation";
  const read=await request("/v1/payment_intents/"+pi.id),charge=await request("/v1/charges/"+pi.latest_charge);
  need(read.id===pi.id&&read.livemode===false&&read.amount_received===amount&&read.transfer_group==="sm_"+attempt&&Object.entries(meta).every(([k,v])=>read.metadata?.[k]===v));
  need(charge.livemode===false&&charge.payment_intent===pi.id&&charge.amount_captured===amount&&charge.paid===true&&charge.transfer==null&&charge.amount_refunded===0);
  pass("independent intent and charge reconciliation");
  step="test refund";
  const refund=await request("/v1/refunds","POST",{payment_intent:pi.id,amount:String(amount)});
  need(refund.livemode===false&&refund.amount===amount&&refund.payment_intent===pi.id&&refund.status==="succeeded");
  const after=await request("/v1/charges/"+pi.latest_charge);
  need(after.livemode===false&&after.refunded===true&&after.amount_refunded===amount);
  pass("full synthetic refund independently verified");
 }finally{
  if(customer?.livemode===false&&/^cus_[A-Za-z0-9]+$/.test(customer.id)){
   step="synthetic customer cleanup";
   const gone=await request("/v1/customers/"+customer.id,"DELETE");
   need(gone.deleted===true);pass("synthetic customer deleted");
  }
 }
 console.log("SM_EPHEMERAL_STRIPE_CHECKS="+checks);
 console.log("SM_EPHEMERAL_STRIPE=PASS");
 console.log("REAL_MONEY_MOVEMENT=NONE RELEASE=NO_GO");
}
main().catch(()=>{console.error("SM_EPHEMERAL_STRIPE=BLOCKED_OR_FAIL step="+step);process.exitCode=1});
