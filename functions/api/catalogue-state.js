import { reply } from "../../lib/commerce-http.js";
import { checkoutReady } from "./checkout.js";

const approvedSkus = new Set(["gardien-temps", "lutin-etoile", "fee-cyber-noel"]);

export function onRequestGet({ env }) {
  let configured = {};
  try {
    configured = JSON.parse(env.PRICES_JSON || "{}");
  } catch {
    configured = {};
  }
  if (!configured || typeof configured !== "object" || Array.isArray(configured)) configured = {};
  const productSkus = [...approvedSkus].filter(sku => /^price_[a-zA-Z0-9]+$/.test(configured[sku] || ""));
  const baseReady = checkoutReady(env);
  const cgv = (() => {
    try {
      const url = new URL(env.CGV_URL);
      return url.protocol === "https:" && ["iaoupasia.com", "www.iaoupasia.com"].includes(url.hostname)
        ? url.href : null;
    } catch { return null; }
  })();
  const open = Boolean(baseReady && cgv && productSkus.length);
  return reply({
    open,
    mode: open ? "live" : "preparation",
    checkoutEnabled: open,
    availableSkus: open ? productSkus : [],
    cgvUrl: open ? cgv : null,
    retrait: "Sur rendez-vous, après confirmation",
    livraison: false,
    message: open
      ? "Commande possible avec retrait gratuit sur rendez-vous pour les références habilitées."
      : "Catalogue consultable, mais aucune commande payante ne peut être passée depuis ce site actuellement."
  });
}
