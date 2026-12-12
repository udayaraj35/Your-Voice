import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { createSession, cookieHeader, sessionUserId } from "../functions/_lib/auth.js";

globalThis.crypto ||= webcrypto;

test("signed session accepts its original payload", async () => {
  const secret = "test-only-secret-that-is-long-enough";
  const token = await createSession("gh-123", secret);
  const request = new Request("https://example.test/", { headers: { cookie: cookieHeader("yv_session", token, 1000).split(";")[0] } });
  assert.equal(await sessionUserId(request, { SESSION_SECRET: secret, DB: {} }), "gh-123");
});

test("tampered session is rejected", async () => {
  const secret = "test-only-secret-that-is-long-enough";
  const token = await createSession("gh-123", secret);
  const [payload, signature] = token.split(".");
  const altered = payload + "." + (signature[0] === "A" ? "B" : "A") + signature.slice(1);
  const request = new Request("https://example.test/", { headers: { cookie: `yv_session=${altered}` } });
  assert.equal(await sessionUserId(request, { SESSION_SECRET: secret, DB: {} }), null);
});

test("expired session is rejected", async () => {
  const secret = "test-only-secret-that-is-long-enough";
  const payload = btoa(JSON.stringify({ sub: "gh-123", exp: 1 })).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload))))).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
  const request = new Request("https://example.test/", { headers: { cookie: `yv_session=${payload}.${signature}` } });
  assert.equal(await sessionUserId(request, { SESSION_SECRET: secret, DB: {} }), null);
});
