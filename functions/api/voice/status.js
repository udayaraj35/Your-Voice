import { json } from "../../_lib/auth.js";

export async function onRequestGet() {
  return json({ configured: false, provider: null, message: "A TTS provider adapter and server-side provider credentials are not configured." });
}
