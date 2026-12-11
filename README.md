# Your Voice

**Your recordings, kept close.** Your Voice is an open-source, browser-only voice workspace for guided sample recording, private voice preferences, and speech playback.

![Your Voice logo](assets/your-voice-logo.svg)

## What works today

- Guided five-prompt recording in English and Nepali.
- Browser microphone capture asks for echo cancellation, noise suppression, and automatic gain control when supported.
- Sample playback and individual or bulk deletion.
- Local language, speaking-style, and pace preferences.
- Text-to-speech using a voice already installed in the visitor’s browser/device.
- Offline static app shell when served on HTTPS or localhost.
- No account, external API key, paid service, or npm package is required for these browser-only features.

## What this project does not do

The static website does not train a voice clone, synthesize new speech in the recorded speaker’s voice, authenticate visitors, sync data between devices, or connect to AI providers. The browser’s built-in text-to-speech voice is not the visitor’s recorded voice. Real voice cloning requires a separate model runtime and compute; free static hosting cannot run that service.

Audio clips are stored only in IndexedDB in the browser profile that records them. Preferences stay in that browser’s local storage. Nothing is uploaded or placed in Git. Other users of the same browser profile may access clips. Browser site-data cleanup can erase them. Use the in-app delete controls. Record only your own voice or a voice for which the speaker gave explicit permission.

The microphone requests browser noise suppression where supported; this is not AI denoising. Recording requires HTTPS or localhost and microphone permission.

## Run locally

No build/install step:

```powershell
py -m http.server 8000
```

Open <http://localhost:8000>. Microphone access may not be available from a `file://` URL.

## Publish with GitHub Pages

Push to a public GitHub repository, then set **Settings → Pages → Build and deployment → GitHub Actions**. The included workflow deploys the static files. GitHub Pages is free for public repositories. The default project URL is `https://OWNER.github.io/REPOSITORY/`.

Visitors can use the deployed website directly. For local use, clone and serve:

```bash
git clone https://github.com/OWNER/REPOSITORY.git
cd REPOSITORY
py -m http.server 8000
```

Replace `OWNER/REPOSITORY` with the final repository path.

## Project structure

- `index.html` — dashboard and app shell
- `style.css` — local feature and accessibility styles
- `app.js` — recording, local storage, speech, and helper actions
- `sw.js` — offline static asset cache
- `assets/` — Your Voice logo and favicon
- `.github/workflows/pages.yml` — GitHub Pages deployment

## Privacy and consent

Before microphone capture, users must confirm that they own the voice or have the speaker’s explicit permission. This checkbox is not identity verification. This app intentionally has no shared voice archive and does not retain visitors’ audio on a central server. There is no “train on all users forever” feature.

## License

MIT. See [LICENSE](LICENSE).

