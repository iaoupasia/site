/** Cloudflare Pages shared response and input helpers; no secrets are exposed. */
export function reply(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}
export function fail(message, status = 400) {
  return reply({ ok: false, error: message }, status);
}
export function clean(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}
export function emailValid(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length < 255;
}
export async function jsonBody(request, maxLength = 10000) {
  const type = request.headers.get("content-type") || "";
  if (!type.toLowerCase().includes("application/json")) throw new Error("expected_json");
  const content = await request.text();
  if (content.length > maxLength) throw new Error("payload_too_large");
  const parsed = JSON.parse(content);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid_json");
  return parsed;
}
export function sameOrigin(request) {
  const origin = request.headers.get("origin");
  return !origin || new URL(origin).origin === new URL(request.url).origin;
}
export async function sendEmail(env, { to, subject, text, idempotencyKey }) {
  if (!env.RESEND_API_KEY || !env.RESEND_FROM) throw new Error("mail_not_configured");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: "Bearer " + env.RESEND_API_KEY,
      "content-type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {})
    },
    body: JSON.stringify({ from: env.RESEND_FROM, to: [to], subject, text })
  });
  if (!r.ok) throw new Error("mail_delivery_failed_" + r.status);
  return true;
}
