-- IA OU PAS IA P1 — Cloudflare D1 / données minimales.
-- Exécuter dans une base de production D1 dédiée avant ouverture.
CREATE TABLE IF NOT EXISTS withdrawals (
  id TEXT PRIMARY KEY,
  submitted_at TEXT NOT NULL,
  fullname TEXT NOT NULL,
  email TEXT NOT NULL,
  order_ref TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  customer_ack_sent INTEGER NOT NULL DEFAULT 0,
  atelier_notice_sent INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_withdrawals_order_ref ON withdrawals(order_ref);

CREATE TABLE IF NOT EXISTS orders (
  session_id TEXT PRIMARY KEY,
  event_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  email TEXT NOT NULL,
  item_sku TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  total_cents INTEGER NOT NULL,
  currency TEXT NOT NULL,
  cgv_version TEXT NOT NULL,
  customer_ack_sent INTEGER NOT NULL DEFAULT 0,
  atelier_notice_sent INTEGER NOT NULL DEFAULT 0
);
