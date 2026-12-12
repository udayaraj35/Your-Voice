import { json, sessionUserId } from "../_lib/auth.js";

export async function onRequestGet({ request, env }) {
  const id = await sessionUserId(request, env);
  if (!id) return json({ user: null });
  const user = await env.DB.prepare("SELECT github_login FROM users WHERE github_id = ?").bind(id).first();
  return json({ user: user ? { login: user.github_login } : null });
}
