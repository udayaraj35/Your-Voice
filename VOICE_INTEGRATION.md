# Connect a voice to another AI agent

## Current status

The public Your Voice website is a browser-only recorder and speech playback prototype. It stores audio clips in IndexedDB on the visitor's device and can compress them locally where browser support allows. It does **not** train or host a voice clone, upload the clips, issue a Your Voice voice ID, provide a TTS API, or connect to third-party agents. Browser text-to-speech uses a voice installed on that device, not the recordings.

So today, there is no voice ID or API URL to paste into Claude, ChatGPT, Paperclip, OpenClaw, or another agent. The audio recorded on one browser is not available to those services.

## What a real integration needs

1. **A voice model/TTS provider or self-hosted model** that supports the target language and permitted voice cloning. A few short clips may not be enough for good quality; follow that provider's sample requirements.
2. **Speaker permission and data controls.** Only create or use a cloned voice with the speaker's informed permission. Provide deletion and retention controls.
3. **A provider voice ID.** The provider creates this after voice enrollment. It identifies a voice inside that provider and is not a universal ID that works across all AI services.
4. **TTS API access.** The provider must offer an endpoint that accepts text plus its voice ID and returns audio (or a supported stream). API keys must stay on a secure server, never in browser JavaScript or a public repository.
5. **A secure Your Voice backend.** It would authenticate each user, store consent and model references, protect provider keys, handle uploads/deletion, and enforce usage limits.
6. **An adapter in each AI agent.** The agent needs a way to send its generated reply to the TTS endpoint and play or stream the returned audio. Each agent/provider may need its own configuration; a single key does not automatically connect every AI.

Typical flow: an agent generates a text reply → a server sends that text and the provider voice ID to the TTS service → audio returns to the agent/client for playback.

## Unlimited use

Unlimited, uninterrupted voice generation cannot be promised. Hosted providers may apply quotas, rate limits, pricing, and acceptable-use rules. Self-hosting avoids a provider's per-request quota, but still needs hardware, electricity or cloud compute, monitoring, and capacity limits. A production service should show the user's actual limits and costs before use.

## Using the current site

You can record, replay, and delete samples on the same browser/device at the [Your Voice website](https://udayaraj35.github.io/Your-Voice/). The samples stay local. Do not upload sensitive voice recordings to an AI service unless you understand that provider's terms and have the speaker's permission. Never paste an API key into this static website.
