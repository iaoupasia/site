import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto, createHmac } from "node:crypto";
import { onRequestGet as catalogue } from "../functions/api/catalogue-state.js";
import { onRequestGet as health } from "../functions/api/health.js";
import { onRequestPost as checkout, checkoutReady } from "../functions/api/checkout.js";
import { onRequestPost as withdraw } from "../functions/api/retractation.js";
import { onRequestPost as webhook } from "../functions/api/stripe-webhook.js";
if (!globalThis.crypto) globalThis.crypto = webcrypto;

const request = (path, data) => new Request("https://www.iaoupasia.com" + path, {
  method: "POST",
  headers: { "content-type": "application/json", "origin": "https://www.iaoupasia.com" },
  body: JSON.stringify(data)
});

test("paiements inactifs sans configuration ou validation", async () => {
  assert.equal(checkoutReady({}), false);
  assert.equal((await (await catalogue({env:{}})).json()).open, false);
  const response = await checkout({
    request: request("/api/checkout", { sku:"lutin-etoile",quantity:1,delivery:"pickup",cgvAccepted:true }),
    env: {}
  });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, false);
});

test("le statut public ne révèle aucun secret", async () => {
  const response = await health({env: {STRIPE_SECRET_KEY:"sk_live_secret"}});
  const body = await response.text();
  assert.equal(response.status, 200);
  assert.doesNotMatch(body, /sk_live_secret/);
  assert.match(body, /disabled/);
});

test("la rétractation échoue fermée sans stockage et mail", async () => {
  const response = await withdraw({
    request: request("/api/retractation", { fullname:"Test Exemple",email:"test@example.com",orderRef:"CMD-1234" }),
    env: {}
  });
  assert.equal(response.status, 503);
});

test("webhook Stripe rejette une signature invalide", async () => {
  const response = await webhook({
    request: request("/api/stripe-webhook", {id:"evt_fake",livemode:true}),
    env: {
      DB:{}, STRIPE_WEBHOOK_SECRET:"whsec_test", RESEND_API_KEY:"x",
      RESEND_FROM:"mail@iaoupasia.com", ATELIER_EMAIL:"atelier@iaoupasia.com"
    }
  });
  assert.equal(response.status, 400);
});

test("un webhook signé non pertinent reçoit 200 sans commande", async () => {
  const payload = JSON.stringify({id:"evt_unused", livemode:true,type:"customer.created",data:{object:{}}});
  const t = Math.floor(Date.now()/1000);
  const key = "whsec_testsecret";
  const sig = createHmac("sha256",key).update(t+"."+payload).digest("hex");
  const response = await webhook({
    request: new Request("https://www.iaoupasia.com/api/stripe-webhook", {
      method:"POST", headers:{"stripe-signature": "t="+t+",v1="+sig}, body:payload
    }),
    env:{ DB:{}, STRIPE_WEBHOOK_SECRET:key, RESEND_API_KEY:"x",
      RESEND_FROM:"mail@iaoupasia.com", ATELIER_EMAIL:"atelier@iaoupasia.com" }
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).ignored, true);
});


test("aucune ouverture meme avec Stripe configure sans feu vert final", async () => {
  const valid = {
    ENABLE_REAL_PAYMENTS:"true", SELLER_READY:"true",WITHDRAWAL_READY:"true",
    DB:{},RESEND_API_KEY:"secret",RESEND_FROM:"test@notification.iaoupasia.com",
    ATELIER_EMAIL:"atelier@iaoupasia.com",STRIPE_SECRET_KEY:"sk_live_example",
    STRIPE_WEBHOOK_SECRET:"whsec_example",PUBLIC_BASE_URL:"https://www.iaoupasia.com",
    CGV_URL:"https://www.iaoupasia.com/conditions-vente.html",CGV_VERSION:"v1",
    PRICES_JSON:JSON.stringify({"lutin-etoile":"price_good", "inconnu":"price_other"})
  };
  assert.equal(checkoutReady(valid), false);
  assert.equal((await (await catalogue({env:valid})).json()).checkoutEnabled, false);
  const approved={...valid,CHECKOUT_VALIDATED:"true"};
  assert.equal(checkoutReady(approved), true);
  const status=await (await catalogue({env:approved})).json();
  assert.equal(status.open,true);
  assert.deepEqual(status.availableSkus,["lutin-etoile"]);
  const declined=await checkout({request:request("/api/checkout",{
    sku:"inconnu",quantity:1,delivery:"pickup",cgvAccepted:true
  }),env:approved});
  assert.equal(declined.status,409);
});

test("une URL de CGV non officielle interdit les paiements",() => {
  assert.equal(checkoutReady({
    ENABLE_REAL_PAYMENTS:"true",SELLER_READY:"true",WITHDRAWAL_READY:"true",
    CHECKOUT_VALIDATED:"true",DB:{},RESEND_API_KEY:"resend",RESEND_FROM:"x@notification.iaoupasia.com",
    ATELIER_EMAIL:"atelier@iaoupasia.com",STRIPE_SECRET_KEY:"sk_live_example",
    STRIPE_WEBHOOK_SECRET:"whsec_example",PUBLIC_BASE_URL:"https://www.iaoupasia.com",
    CGV_URL:"https://third-party.invalid/terms",CGV_VERSION:"v1",
    PRICES_JSON:'{"lutin-etoile":"price_good"}'
  }),false);
});


test("webhook de commande signe : enregistrement et emails envoyes une seule fois", async t => {
  const storage=new Map();
  const notifications=[];
  const oldFetch=globalThis.fetch;
  globalThis.fetch=async (url,options) => {
    if(url!=="https://api.resend.com/emails") throw Error("Unexpected network call");
    notifications.push({url,body:JSON.parse(options.body),key:options.headers["Idempotency-Key"]});
    return new Response(JSON.stringify({id:"email_"+notifications.length}),{
      status:200,headers:{"content-type":"application/json"}
    });
  };
  t.after(()=>{globalThis.fetch=oldFetch;});
  const DB={
    prepare(sql){
      return {
        bind(...args){
          return {
            async run(){
              if(sql.startsWith("INSERT OR IGNORE")) {
                if(!storage.has(args[0])) storage.set(args[0],{customer_ack_sent:0,atelier_notice_sent:0});
              } else if(sql.includes("customer_ack_sent=1")) {
                storage.get(args[0]).customer_ack_sent=1;
              } else if(sql.includes("atelier_notice_sent=1")) {
                storage.get(args[0]).atelier_notice_sent=1;
              } else throw Error("Unrecognized SQL in test: "+sql);
              return {success:true};
            },
            async first(){return storage.get(args[0]);}
          };
        }
      };
    }
  };
  const secret="whsec_testing-key";
  const event={
    id:"evt_signed_123", type:"checkout.session.completed",livemode:true,
    data:{object:{
      id:"cs_live_test123",payment_status:"paid",currency:"eur",
      amount_total:2990,customer_details:{email:"client@example.com"},
      metadata:{sku:"lutin-etoile",quantity:"1",cgv_version:"test-2026"}
    }}
  };
  const invoke = (stripeEvent, signatureSecret = secret) => {
    const payload = JSON.stringify(stripeEvent);
    const ts = Math.floor(Date.now() / 1000);
    const sig = createHmac("sha256", signatureSecret).update(ts + "." + payload).digest("hex");
    return webhook({
      request: new Request("https://www.iaoupasia.com/api/stripe-webhook", {
        method: "POST", body: payload, headers: {"stripe-signature": "t=" + ts + ",v1=" + sig}
      }),
      env: {DB, STRIPE_WEBHOOK_SECRET: secret, RESEND_API_KEY: "fake-key",
        RESEND_FROM: "facturation@notification.iaoupasia.com", ATELIER_EMAIL: "atelier@iaoupasia.com"}
    });
  };
  const wrongSecret = await invoke(event, "testing-key");
  assert.equal(wrongSecret.status, 400);
  const unpaid = await invoke({
    ...event,
    data: {object: {...event.data.object, payment_status: "unpaid"}}
  });
  assert.equal((await unpaid.json()).awaitingPayment, true);
  assert.equal(storage.size, 0);

  const paidEvent = {...event, id: "evt_paid_123", type: "checkout.session.async_payment_succeeded"};
  const result1=await invoke(paidEvent);
  assert.equal(result1.status,200);
  assert.equal((await result1.json()).saved,true);
  assert.equal(storage.size,1);
  assert.equal(storage.get("cs_live_test123").customer_ack_sent,1);
  assert.equal(storage.get("cs_live_test123").atelier_notice_sent,1);
  assert.equal(notifications.length,2);
  assert.equal(notifications[0].body.to[0],"client@example.com");
  assert.equal(notifications[1].body.to[0],"atelier@iaoupasia.com");
  const result2=await invoke(paidEvent);
  assert.equal(result2.status,200);
  assert.equal(notifications.length,2,"Aucun doublon d'e-mail sur une relivraison de webhook");
});
