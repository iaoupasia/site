import { reply, fail, jsonBody, sameOrigin, clean } from "../../lib/commerce-http.js";

const approvedPhysicalSkus = new Set(["gardien-temps", "lutin-etoile", "fee-cyber-noel"]);

function validCgvUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      ["iaoupasia.com", "www.iaoupasia.com"].includes(url.hostname);
  } catch {
    return false;
  }
}
export function checkoutReady(env) {
  return env.ENABLE_REAL_PAYMENTS === "true" &&
    env.SELLER_READY === "true" &&
    env.WITHDRAWAL_READY === "true" &&
    env.CHECKOUT_VALIDATED === "true" &&
    validCgvUrl(env.CGV_URL) &&
    !!(env.DB && env.RESEND_API_KEY && env.RESEND_FROM && env.ATELIER_EMAIL &&
      env.STRIPE_SECRET_KEY?.startsWith("sk_live_") &&
      env.STRIPE_WEBHOOK_SECRET?.startsWith("whsec_") &&
      env.PUBLIC_BASE_URL?.startsWith("https://") &&
      env.CGV_VERSION && env.PRICES_JSON && env.CGV_URL);
}
export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return fail("Origine non autorisée.", 403);
  if (!checkoutReady(env)) {
    return fail("Les paiements réels ne sont pas encore ouverts. Les commandes restent sur demande.", 503);
  }
  let body;
  try { body = await jsonBody(request); } catch { return fail("Demande invalide.", 400); }
  if (body.cgvAccepted !== true) return fail("Vous devez accepter les CGV avant de commander.", 400);
  const sku = clean(body.sku, 70);
  if (!approvedPhysicalSkus.has(sku)) return fail("Référence non ouverte aux achats en ligne.", 409);
  const quantity = body.quantity;
  if (!/^[a-z0-9_-]{2,70}$/.test(sku) || !Number.isInteger(quantity) || quantity < 1 || quantity > 3) {
    return fail("Produit ou quantité invalide.", 400);
  }
  if (body.delivery !== "pickup") return fail("Seul le retrait gratuit sur rendez-vous est proposé actuellement.", 400);
  let prices;
  try { prices = JSON.parse(env.PRICES_JSON); } catch { return fail("Catalogue indisponible.", 503); }
  if (!prices || typeof prices !== "object" || Array.isArray(prices)) return fail("Catalogue indisponible.", 503);
  const price = prices[sku];
  if (typeof price !== "string" || !/^price_[a-zA-Z0-9]+$/.test(price)) {
    return fail("Ce produit n'est pas ouvert à la vente.", 409);
  }
  const base = new URL(env.PUBLIC_BASE_URL);
  if (base.protocol !== "https:" || !["iaoupasia.com", "www.iaoupasia.com"].includes(base.hostname)) {
    return fail("Domaine de vente non configuré.", 503);
  }
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("locale", "fr");
  form.set("line_items[0][price]", price);
  form.set("line_items[0][quantity]", String(quantity));
  form.set("customer_creation", "always");
  form.set("billing_address_collection", "required");
  form.set("submit_type", "pay");
  form.set("success_url", base.origin + "/commande-confirmee.html?session_id={CHECKOUT_SESSION_ID}");
  form.set("cancel_url", base.origin + "/catalogue.html?commande=annulee");
  form.set("client_reference_id", crypto.randomUUID());
  form.set("metadata[sku]", sku);
  form.set("metadata[quantity]", String(quantity));
  form.set("metadata[delivery]", "pickup");
  form.set("metadata[cgv_version]", env.CGV_VERSION);
  form.set("custom_text[submit][message]", "Retrait gratuit sur rendez-vous, uniquement après confirmation par l'atelier.");
  form.set("consent_collection[terms_of_service]", "required");
  // Dashboard Stripe: configurez les URLs de CGV et mentions avant activation.
  let response;
  try {
    response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        authorization: "Bearer " + env.STRIPE_SECRET_KEY,
        "content-type": "application/x-www-form-urlencoded",
        "Idempotency-Key": crypto.randomUUID()
      },
      body: form.toString()
    });
  } catch {
    return fail("Paiement momentanément indisponible.", 502);
  }
  if (!response.ok) return fail("Stripe n'a pas pu préparer la commande.", 502);
  const session = await response.json();
  if (session?.livemode !== true || !session.url?.startsWith("https://checkout.stripe.com/")) {
    return fail("Session de paiement non conforme.", 502);
  }
  return reply({ ok: true, checkoutUrl: session.url });
}
