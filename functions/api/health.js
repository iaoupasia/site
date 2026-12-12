import { reply } from "../../lib/commerce-http.js";
export function onRequestGet({ env }) {
  const paymentsConfigured = !!(env.DB && env.RESEND_API_KEY && env.RESEND_FROM && env.STRIPE_SECRET_KEY &&
    env.STRIPE_WEBHOOK_SECRET && env.PRICES_JSON && env.CGV_VERSION && env.PUBLIC_BASE_URL);
  const withdrawalConfigured = !!(env.DB && env.RESEND_API_KEY && env.RESEND_FROM && env.ATELIER_EMAIL);
  return reply({
    ok: true,
    site: "IA OU PAS IA",
    hosting: "Cloudflare Pages",
    checkout: env.ENABLE_REAL_PAYMENTS === "true" && paymentsConfigured ? "enabled" : "disabled",
    withdrawal: withdrawalConfigured ? "configured_not_verified" : "not_configured",
    message: "La disponibilité des paiements ne vaut pas validation du parcours juridique ni des webhooks."
  });
}
