# GitHub sign-in, community metrics, and voice tests

## Current live site

The existing GitHub Pages deployment is static. Its health panel checks the browser recorder and device speech. It can count public open GitHub issues labeled `bug`, and links visitors to report or fix them. It does **not** count anonymous visitors, sign users in, or provide a voice-cloning/TTS service.

The repository includes an optional Cloudflare Pages Functions + D1 backend. Until the project is deployed and configured there, GitHub sign-in and signed-in member/activity counts stay unavailable. The current Your Voice browser recordings are never sent to this backend.

## What the public numbers mean

- **Signed-in members** counts distinct GitHub accounts that have signed in to Your Voice.
- **Active in last 5 min** counts signed-in members whose page sent a heartbeat in the last five minutes while visible.
- **Open reported bugs** counts public GitHub issues with the `bug` label. It is not a count of every private or unreported problem.
- Anonymous page views are deliberately not counted. Do not describe signed-in activity as “all users”.

The backend stores only a GitHub numeric account ID, GitHub login name, and sign-in/activity timestamps. It does not request the user's Gmail address, store GitHub access tokens, or receive voice recordings. The browser sends the activity heartbeat only after sign-in and while the tab is visible.

## GitHub account and Gmail

Visitors choose **Sign in with GitHub** and authorize the Your Voice GitHub App. If their GitHub account uses a Gmail address, they can use that GitHub account; Your Voice never asks for their Gmail password. The app asks for no repository permissions and does not request or store email addresses. Users can review and revoke the authorization in GitHub settings.

## Deploy the optional account backend

1. Create a Cloudflare Pages project connected to `udayaraj35/Your-Voice`. Set the build command to empty and the output directory to `.`. Cloudflare Pages Functions are routed from the repository's `functions/` directory.
2. Create a Cloudflare D1 database named `your-voice`. Put its database ID into `wrangler.jsonc` in place of `replace-with-your-cloudflare-d1-database-id`, bind it as `DB`, and apply `migrations/0001_users.sql` to the remote database.
3. Create a **GitHub App** for sign-in. Set its user authorization callback URL to `https://YOUR-PAGES-HOST/auth/github/callback` (for example, the Cloudflare `pages.dev` host). Do not grant repository access or permissions. Use the app's client ID and generate a client secret.
4. In Cloudflare Pages → Settings → Variables and Secrets, configure:
   - `GITHUB_CLIENT_ID` — GitHub App client ID.
   - `GITHUB_CLIENT_SECRET` — store as a secret.
   - `GITHUB_CALLBACK_URL` — the exact callback URL configured in GitHub.
   - `SESSION_SECRET` — a fresh, random secret of at least 32 bytes; store as a secret.
5. Redeploy the Pages project. Visit `/api/health`; it should report `accountBackendConfigured: true`. Then test sign-in, sign-out, and the dashboard counts.

Never commit OAuth secrets, session secrets, user tokens, voice recordings, or real `.dev.vars` files. GitHub Pages remains a static read-only deployment; use the Cloudflare Pages URL for the account-enabled version. Cloudflare free-plan quotas are limited, so the member counter service is not an unlimited service.

For local development, create `.dev.vars` with test credentials and use `npx wrangler pages dev .`. Apply the D1 migration to a local D1 database before testing protected endpoints. Keep `.dev.vars` private.

## Voice ID test

The website shows capability status and includes a short text-preview control. The route `POST /api/voice/preview` intentionally returns `VOICE_PROVIDER_NOT_CONFIGURED` until a TTS/voice-cloning provider is selected and its server-side adapter is implemented. No fake voice ID is generated. A real test needs a provider voice ID, provider API access kept server-side, explicit speaker permission, and a provider adapter that sends text and returns playable audio. Provider voice IDs are not universal between AI services. A hosted provider may have quotas or charges; a self-hosted model needs compute.

## Public problem reporting

Use the [bug report template](https://github.com/udayaraj35/Your-Voice/issues/new?template=bug_report.yml) to report a problem. Issues and pull requests are public so community members can discuss, reproduce, and submit fixes. Never attach voice recordings, email addresses, API keys, or other private data to a public issue. See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
