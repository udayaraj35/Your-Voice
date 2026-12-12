import { json } from "../_lib/auth.js";

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: "ACCOUNT_BACKEND_NOT_CONFIGURED" }, 503);
  const now = Math.floor(Date.now() / 1000);
  const row = await env.DB.prepare(
    "SELECT COUNT(*) AS signed_in_members, SUM(CASE WHEN last_seen_at >= ? THEN 1 ELSE 0 END) AS active_users_5m FROM users"
  ).bind(now - 300).first();
  return json({ signed_in_members: row?.signed_in_members || 0, active_users_5m: row?.active_users_5m || 0, active_window_seconds: 300, measured_at: new Date().toISOString() });
}
