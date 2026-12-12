import { json, originAllowed, sessionUserId } from "../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  if (!originAllowed(request)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  const id = await sessionUserId(request, env);
  if (!id) return json({ error: "SIGN_IN_REQUIRED" }, 401);
  await env.DB.prepare("UPDATE users SET last_seen_at = ? WHERE github_id = ?").bind(Math.floor(Date.now() / 1000), id).run();
  return json({ ok: true });
}
