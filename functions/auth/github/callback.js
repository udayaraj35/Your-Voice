import { cookieHeader, cookieValue, createSession, json, STATE_COOKIE, SESSION_COOKIE } from "../../_lib/auth.js";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const [expectedState, verifier] = cookieValue(request, STATE_COOKIE).split(".");
  const clearState = cookieHeader(STATE_COOKIE, "", 0);
  if (!code || !state || !expectedState || state !== expectedState || !verifier) return json({ error: "OAUTH_STATE_INVALID" }, 400, { "set-cookie": clearState });
  if (!env.DB || !env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET || !env.GITHUB_CALLBACK_URL || !env.SESSION_SECRET) {
    return json({ error: "GITHUB_LOGIN_NOT_CONFIGURED" }, 503, { "set-cookie": clearState });
  }

  const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code, redirect_uri: env.GITHUB_CALLBACK_URL, code_verifier: verifier })
  });
  const token = await tokenResponse.json();
  if (!tokenResponse.ok || !token.access_token) return json({ error: "GITHUB_TOKEN_EXCHANGE_FAILED" }, 502, { "set-cookie": clearState });

  const profileResponse = await fetch("https://api.github.com/user", { headers: { authorization: `Bearer ${token.access_token}`, accept: "application/vnd.github+json", "user-agent": "Your-Voice" } });
  const profile = await profileResponse.json();
  if (!profileResponse.ok || !profile.id || !profile.login) return json({ error: "GITHUB_PROFILE_LOOKUP_FAILED" }, 502, { "set-cookie": clearState });

  const now = Math.floor(Date.now() / 1000);
  await env.DB.prepare("INSERT INTO users (github_id, github_login, created_at, last_seen_at) VALUES (?, ?, ?, ?) ON CONFLICT(github_id) DO UPDATE SET github_login = excluded.github_login, last_seen_at = excluded.last_seen_at")
    .bind(String(profile.id), profile.login, now, now).run();
  const session = await createSession(profile.id, env.SESSION_SECRET);
  const headers = new Headers({ location: new URL("/", url.origin).toString(), "cache-control": "no-store" });
  headers.append("set-cookie", clearState);
  headers.append("set-cookie", cookieHeader(SESSION_COOKIE, session, 60 * 60 * 24 * 14));
  return new Response(null, { status: 302, headers });
}
