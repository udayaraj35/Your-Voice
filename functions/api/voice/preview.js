import { json, originAllowed, sessionUserId } from "../../_lib/auth.js";

export async function onRequestPost({ request, env }) {
  if (!originAllowed(request)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  if (!await sessionUserId(request, env)) return json({ error: "SIGN_IN_REQUIRED" }, 401);
  return json({ error: "VOICE_PROVIDER_NOT_CONFIGURED", message: "Choose and configure a voice-cloning/TTS provider adapter before testing a provider voice ID." }, 503);
}
