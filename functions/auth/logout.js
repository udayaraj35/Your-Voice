import { cookieHeader, json, originAllowed, SESSION_COOKIE } from "../_lib/auth.js";

export async function onRequestPost({ request }) {
  if (!originAllowed(request)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  return json({ ok: true }, 200, { "set-cookie": cookieHeader(SESSION_COOKIE, "", 0) });
}
