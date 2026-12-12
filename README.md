# Your Voice

**Your recordings, kept close.** Your Voice is an open-source, browser-only voice workspace for guided sample recording, private voice preferences, and speech playback. The current release is a useful local prototype; it is not an account-based hosted voice cloning service.

![Your Voice logo](assets/your-voice-logo.svg)

**Live website:** <https://udayaraj35.github.io/Your-Voice/>

## What works today

- Five guided prompts in English, Nepali, Hindi, Spanish, French, German, Arabic, and Japanese; choose a language or auto-detect from the browser setting.
- Browser microphone capture requests echo cancellation, noise suppression, and automatic gain control when supported. Results depend on the browser and device.
- 10-second, 15-second, or 1-minute recording, supported audio-file import, sample playback, and individual or bulk deletion. New recordings use a low audio bitrate where supported; existing clips can be compressed locally.
- Each clip keeps its prompt, optional profile name, and recording date in the local browser database.
- Local language, speaking-style, and pace preferences.
- Text-to-speech using a voice already installed in the visitor’s browser/device.
- Offline static app shell when served on HTTPS or localhost.
- Public bug reports and community fixes through GitHub Issues and pull requests.
- No account, external API key, paid service, or npm package is required for these browser-only features. The page uses system fonts and makes no analytics calls.

## What this project does not do

The static website does not train a voice clone, synthesize new speech in the recorded speaker’s voice, authenticate visitors, sync data between devices, or connect to AI providers. The browser’s built-in text-to-speech voice is not the visitor’s recorded voice. Real voice cloning requires a separate model runtime and compute; free static hosting cannot run that service.

There is no API-key vault or advanced AI agent in this release. Do not paste provider keys into this page. The current GitHub Pages deployment has no account backend: sign-in and signed-in member counts are disabled there. An optional Cloudflare Pages Functions + D1 backend is prepared in this repository; it still needs a Cloudflare project, D1 database, and GitHub App secrets before it can run.

## Accounts, activity numbers, and problem reports

The home page shows public GitHub bug counts, site capability checks, and links to report or fix problems. Anonymous visitors are not tracked. Signed-in member and active-user numbers only become available after the optional backend is deployed; they count GitHub accounts that sign in, not every visitor. See [AUTH_AND_METRICS.md](AUTH_AND_METRICS.md) for what is stored and how to configure sign-in. Users can use a Gmail-linked GitHub account; Your Voice does not ask for Gmail credentials or store email addresses.

## Use a voice with another AI agent

The current site keeps recordings in the browser that made them and can compress them locally. It does not create a reusable voice model or a Your Voice voice ID, and other AI agents cannot access these recordings. For an integration overview and the required provider, voice ID, API, and backend pieces, see [VOICE_INTEGRATION.md](VOICE_INTEGRATION.md). There is no unlimited-use promise: voice generation providers impose quotas, rate limits, or usage charges, and self-hosted models require compute.

Audio clips are stored only in IndexedDB in the browser profile that records them. Preferences stay in that browser’s local storage. Voice audio is never sent to the optional account backend or placed in Git. That backend stores only a GitHub account ID, login name, and activity timestamps for people who sign in. Other users of the same browser profile may access local clips. Browser site-data cleanup can erase them. Use the in-app delete controls. Record only your own voice or a voice for which the speaker gave explicit permission.

The microphone requests browser noise suppression where supported; this is not AI denoising or post-processing. Recording requires HTTPS or localhost, a compatible browser, and microphone permission. Voice synthesis availability and language quality vary by installed device voices.

## Run locally

No build/install step:

```powershell
py -m http.server 8000
```

Open <http://localhost:8000>. Microphone access may not be available from a `file://` URL.

Alternatively, run any local static HTTP server from the repository root. No install or build step is needed.

## Publish with GitHub Pages

Push to a public GitHub repository, then set **Settings → Pages → Build and deployment → GitHub Actions**. The included workflow deploys the static files. GitHub Pages is free for public repositories. The default project URL is `https://OWNER.github.io/REPOSITORY/`.

Visitors can use the deployed website directly. For local use, clone and serve:

```bash
git clone https://github.com/OWNER/REPOSITORY.git
cd REPOSITORY
py -m http.server 8000
```

Replace `OWNER/REPOSITORY` with the final repository path.

The included Pages workflow publishes the repository root on pushes to `main`. The live site is [https://udayaraj35.github.io/Your-Voice/](https://udayaraj35.github.io/Your-Voice/).

## Project structure

- `index.html` — dashboard and app shell
- `style.css` — local feature and accessibility styles
- `app.js` — recording, local storage, speech, and helper actions
- `sw.js` — offline static asset cache
- `assets/` — Your Voice logo and favicon
- `.github/workflows/static.yml` — GitHub Pages deployment
- `functions/` and `migrations/` — optional Cloudflare Pages account and activity-count backend
- `VOICE_INTEGRATION.md` — requirements and limits for connecting voice output to other AI agents
- `AUTH_AND_METRICS.md` — GitHub sign-in, privacy, counts, and backend setup

## Privacy and consent

Before microphone capture, users must confirm that they own the voice or have the speaker’s explicit permission. This checkbox is not identity verification. This app intentionally has no shared voice archive and does not retain visitors’ audio on a central server. There is no “train on all users forever” feature.

The browser stores recordings in IndexedDB and preferences in local storage for that browser profile. They do not sync across devices and can be removed using **Delete all local voice data** or the browser’s site-data controls. Avoid recording on shared devices.

## Verify the app

There is no test/build toolchain to install. Basic JavaScript syntax checks can be run with Node.js:

```bash
node --check app.js
node --check sw.js
node --test tests/auth.test.js
```

For a manual smoke check, serve the repository on `localhost`, open the page, verify the sample count and profile controls, create a voice profile, record at least four prompts with microphone permission, play and delete a clip, try browser speech synthesis, then delete all local recordings and reload. Microphone and speech results depend on the test device/browser.

## License

MIT. See [LICENSE](LICENSE).

