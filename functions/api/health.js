import { reply } from "../../lib/commerce-http.js";
import { checkoutReady } from "./checkout.js";
export function onRequestGet({ env }) {
  return reply({
    ok: true,
    site: "IA OU PAS IA",
    hosting: "Cloudflare Pages",
    checkout: checkoutReady(env) ? "configured_but_not_necessarily_verified" : "disabled",
    withdrawal: env.DB && env.RESEND_API_KEY && env.RESEND_FROM && env.ATELIER_EMAIL
      ? "configured_but_not_necessarily_verified" : "not_configured",
    message: "La presence des variables ne prouve pas la bonne execution des webhooks ou des emails."
  });
}
