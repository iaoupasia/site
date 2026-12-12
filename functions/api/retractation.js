import { reply, fail, clean, emailValid, jsonBody, sameOrigin, sendEmail } from "../../lib/commerce-http.js";

export function onRequestGet({ env }) {
  return reply({
    ok: true,
    available: Boolean(env.DB && env.RESEND_API_KEY && env.RESEND_FROM && env.ATELIER_EMAIL),
    contact: "labrech44@iaoupasia.com"
  });
}

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return fail("Origine de la demande non autorisée.", 403);
  if (!env.DB || !env.RESEND_API_KEY || !env.RESEND_FROM || !env.ATELIER_EMAIL) {
    return fail("Rétractation en ligne temporairement indisponible. Écrivez à labrech44@iaoupasia.com.", 503);
  }
  let body;
  try { body = await jsonBody(request); } catch { return fail("Formulaire invalide.", 400); }
  if (body.website) return fail("Formulaire invalide.", 400);
  const fullname = clean(body.fullname, 150);
  const email = clean(body.email, 254).toLowerCase();
  const orderRef = clean(body.orderRef, 150);
  const details = clean(body.details, 1500);
  if (fullname.length < 3 || !emailValid(email) || orderRef.length < 3) {
    return fail("Indiquez vos nom et prénom, une adresse e-mail et la référence de la commande.", 400);
  }
  const id = "RET-" + crypto.randomUUID();
  const at = new Date().toISOString();
  try {
    await env.DB.prepare(
      "INSERT INTO withdrawals (id,submitted_at,fullname,email,order_ref,details) VALUES (?,?,?,?,?,?)"
    ).bind(id, at, fullname, email, orderRef, details).run();
  } catch {
    return fail("Impossible d'enregistrer la déclaration. Contactez labrech44@iaoupasia.com.", 503);
  }
  const acknowledgment = [
    "IA OU PAS IA — Accusé de réception de votre déclaration de rétractation",
    "Référence de la déclaration : " + id,
    "Date et heure de réception (UTC) : " + at,
    "Nom : " + fullname,
    "Courriel : " + email,
    "Commande / contrat : " + orderRef,
    "Précisions : " + (details || "(aucune)"),
    "",
    "Votre déclaration a été enregistrée. Ceci n'est pas encore une confirmation de remboursement : nous examinons les conditions applicables et vous recontactons.",
    "Contact : labrech44@iaoupasia.com"
  ].join("\n");
  let ackSent = false;
  let atelierSent = false;
  try {
    await sendEmail(env, {
      to: email, subject: "Votre rétractation a été reçue — " + id,
      text: acknowledgment, idempotencyKey: "withdraw-customer-" + id
    });
    ackSent = true;
    await env.DB.prepare("UPDATE withdrawals SET customer_ack_sent=1 WHERE id=?").bind(id).run();
  } catch { /* Saved in D1; inform the visitor of an e-mail incident. */ }
  try {
    await sendEmail(env, {
      to: env.ATELIER_EMAIL, subject: "Rétractation à traiter — " + id,
      text: acknowledgment, idempotencyKey: "withdraw-atelier-" + id
    });
    atelierSent = true;
    await env.DB.prepare("UPDATE withdrawals SET atelier_notice_sent=1 WHERE id=?").bind(id).run();
  } catch { /* Saved in D1; must be checked in admin follow-up. */ }
  return reply({
    ok: true,
    reference: id,
    receivedAt: at,
    acknowledgmentSent: ackSent,
    atelierNotified: atelierSent,
    warning: ackSent ? null : "Déclaration enregistrée, mais l'envoi de l'accusé par e-mail a échoué. Enregistrez le reçu affiché et contactez labrech44@iaoupasia.com."
  }, ackSent && atelierSent ? 201 : 202);
}
