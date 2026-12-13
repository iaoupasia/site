import { reply, fail, emailValid, sendEmail } from "../../lib/commerce-http.js";

function constantTimeHexMatch(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let different = 0;
  for (let i = 0; i < a.length; i++) different |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return different === 0;
}
async function verifySignature(payload, signatureHeader, secret) {
  if (!signatureHeader || !secret || !secret.startsWith("whsec_")) return false;
  const entries = signatureHeader.split(",").map(s => s.trim().split("="));
  const timestamp = entries.find(([k]) => k === "t")?.[1];
  const signatures = entries.filter(([k]) => k === "v1").map(([,v]) => v);
  const t = Number(timestamp);
  if (!Number.isInteger(t) || Math.abs(Date.now() / 1000 - t) > 300 || signatures.length === 0) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), {name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const digest = await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(timestamp + "." + payload));
  const expected = [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,"0")).join("");
  return signatures.some(value => constantTimeHexMatch(expected, value));
}
export async function onRequestPost({ request, env }) {
  if (!env.DB || !env.STRIPE_WEBHOOK_SECRET || !env.RESEND_API_KEY || !env.RESEND_FROM || !env.ATELIER_EMAIL) {
    return fail("Webhook non configuré.", 503);
  }
  let raw;
  try { raw = await request.text(); } catch { return fail("Requête invalide.", 400); }
  if (raw.length > 200000) return fail("Événement trop volumineux.", 413);
  if (!(await verifySignature(raw, request.headers.get("Stripe-Signature"), env.STRIPE_WEBHOOK_SECRET))) {
    return fail("Signature Stripe invalide.", 400);
  }
  let event;
  try { event = JSON.parse(raw); } catch { return fail("Événement illisible.", 400); }
  if (event.livemode !== true) return fail("Événement Stripe hors production.", 400);
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return reply({ received: true, ignored: true });
  }
  const session = event.data?.object;
  const email = session?.customer_details?.email || session?.customer_email;
  const sku = session?.metadata?.sku;
  const amount = session?.amount_total;
  const quantity = Number(session?.metadata?.quantity);
  if (session?.payment_status !== "paid") return reply({ received: true, awaitingPayment: true });
  if (!session?.id?.startsWith("cs_live_") || !emailValid(email) || !/^[a-z0-9_-]{2,70}$/.test(sku || "") ||
    !Number.isInteger(quantity) || quantity < 1 || quantity > 3 ||
    !Number.isInteger(amount) || amount < 0 || !session.currency) {
    return fail("Événement incomplet, intervention nécessaire.", 422);
  }
  const at = new Date().toISOString();
  try {
    await env.DB.prepare("INSERT OR IGNORE INTO orders (session_id,event_id,created_at,email,item_sku,quantity,total_cents,currency,cgv_version) VALUES (?,?,?,?,?,?,?,?,?)")
      .bind(session.id,event.id,at,email,sku,quantity,amount,session.currency,session?.metadata?.cgv_version || "").run();
  } catch { return fail("Commande non enregistrée.", 503); }
  const text = [
    "IA OU PAS IA — Paiement reçu",
    "Référence Stripe : " + session.id,
    "Produit : " + sku,
    "Quantité : " + quantity,
    "Montant : " + (amount/100).toFixed(2) + " " + session.currency.toUpperCase(),
    "Mode : retrait gratuit sur rendez-vous, après confirmation de l'atelier.",
    "Date d'enregistrement : " + at,
    "Contact : labrech44@iaoupasia.com"
  ].join("\n");
  const order = await env.DB.prepare("SELECT customer_ack_sent,atelier_notice_sent FROM orders WHERE session_id=?")
    .bind(session.id).first();
  try {
    if (!order?.customer_ack_sent) {
      await sendEmail(env,{to:email,subject:"Confirmation commande IA OU PAS IA",text,
        idempotencyKey:"purchase-customer-"+session.id});
      await env.DB.prepare("UPDATE orders SET customer_ack_sent=1 WHERE session_id=?").bind(session.id).run();
    }
    if (!order?.atelier_notice_sent) {
      await sendEmail(env,{to:env.ATELIER_EMAIL,subject:"Nouvelle commande payée à préparer",text,
        idempotencyKey:"purchase-atelier-"+session.id});
      await env.DB.prepare("UPDATE orders SET atelier_notice_sent=1 WHERE session_id=?").bind(session.id).run();
    }
  } catch {
    return fail("Commande conservée, notification à réessayer.", 503);
  }
  return reply({ received: true, saved: true });
}
