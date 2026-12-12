import { reply } from "../../lib/commerce-http.js";
export function onRequestGet({ env }) {
  const ready = env.ENABLE_REAL_PAYMENTS === "true" && env.SELLER_READY === "true" &&
    env.WITHDRAWAL_READY === "true" && !!(env.DB && env.STRIPE_SECRET_KEY &&
    env.STRIPE_WEBHOOK_SECRET && env.RESEND_API_KEY && env.RESEND_FROM &&
    env.PRICES_JSON && env.CGV_VERSION && env.PUBLIC_BASE_URL);
  return reply({
    open: Boolean(ready),
    mode: ready ? "live" : "preparation",
    checkoutEnabled: Boolean(ready),
    retrait: "Sur rendez-vous, après confirmation",
    livraison: false,
    message: ready ? "Vente locale disponible après vérification des prix." :
      "La boutique prépare son ouverture. Aucun paiement ne peut être demandé depuis ce site."
  });
}
