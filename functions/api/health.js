import { json } from "../_lib/auth.js";

export async function onRequestGet({ env }) {
  return json({
    ok: true,
    accountBackendConfigured: Boolean(env.DB && env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET && env.GITHUB_CALLBACK_URL && env.SESSION_SECRET),
    voiceProviderConfigured: false,
    voiceProviderMessage: "No TTS provider adapter is installed yet."
  });
}
