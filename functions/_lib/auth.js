const encoder = new TextEncoder();
const SESSION_COOKIE = "yv_session";
const STATE_COOKIE = "yv_oauth";

const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes)))
  .replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
const fromB64url = (value) => {
  const normalized = value.replaceAll("-", "+").replaceAll("_", "/");
  return Uint8Array.from(atob(normalized + "=".repeat((4 - normalized.length % 4) % 4)), c => c.charCodeAt(0));
};

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extraHeaders } });
}

export function originAllowed(request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}

export function cookieValue(request, name) {
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.split(";").map(part => part.trim()).find(part => part.startsWith(name + "="));
  if (!match) return "";
  try { return decodeURIComponent(match.slice(name.length + 1)); } catch { return ""; }
}

export function cookieHeader(name, value, maxAge) {
  return `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; Secure; HttpOnly; SameSite=Lax`;
}

async function hmac(secret, value) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
  return key;
}

export async function createSession(userId, secret) {
  const payload = b64url(encoder.encode(JSON.stringify({ sub: String(userId), exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 14 })));
  const key = await hmac(secret, payload);
  const signature = b64url(await crypto.subtle.sign("HMAC", key, encoder.encode(payload)));
  return `${payload}.${signature}`;
}

export async function sessionUserId(request, env) {
  if (!env.SESSION_SECRET || !env.DB) return null;
  const [payload, signature, extra] = cookieValue(request, SESSION_COOKIE).split(".");
  if (!payload || !signature || extra) return null;
  try {
    const key = await hmac(env.SESSION_SECRET, payload);
    const valid = await crypto.subtle.verify("HMAC", key, fromB64url(signature), encoder.encode(payload));
    if (!valid) return null;
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    if (!data.sub || data.exp < Math.floor(Date.now() / 1000)) return null;
    return String(data.sub);
  } catch {
    return null;
  }
}

export { SESSION_COOKIE, STATE_COOKIE, b64url };
