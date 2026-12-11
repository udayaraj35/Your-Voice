# Paperclip task brief: Your Voice

## Goal

Build and publish **Your Voice** as a polished, genuinely usable open-source voice assistant website. The logo and brand should say Your Voice and be used consistently in the site, favicon, PWA assets, README, and GitHub repository.

## What the owner is building

The owner is building a website and open-source tool called **Your Voice**. A person should be able to sign in to the website, provide a few voice samples (around four or five prompted recordings), and use a voice assistant that can speak in their own voice. They want background noise reduced automatically, a voice that is easy to prepare for the language the speaker uses, and an advanced voice agent that can help manage the workflow. They also want people to be able to use the project from the website or directly from GitHub, and eventually use the voice with different AI tools through an API key.

Treat those as product goals, not features that already exist. Investigate what can be done safely and realistically. Voice replication requires explicit permission from the speaker, suitable speech models, compute, and usually a backend. Do not promise that four or five clips guarantee an identical clone, that one key works with every AI, or that the service can be free to host until that is proven. Preserve the owner’s intent while explaining technical and cost limits in plain language and proposing the smallest working path.

The owner wants the website named **Your Voice**, a matching original logo, and the logo used throughout the website and public GitHub repository. The intended GitHub account is `udayaraj35`.

## Product requirements

- Let a user record a short set of guided voice samples (about five prompts) and read back a prompted phrase. Confirm that the voice belongs to the user or that the user has permission to use it.
- Give clear controls for playback, deletion, and privacy. Do not retain recordings without clear user choice. Never claim that recordings will be saved forever or used to train models unless there is an explicit, secure, consent-based system that actually does so.
- Explain noise reduction honestly and make any processing limitations clear.
- Provide an advanced voice assistant experience, while clearly identifying which capabilities need a model/provider key, compute, or a backend.
- Do not claim exact voice cloning, universal AI provider compatibility, or free hosted inference until those features are implemented and verified. Keep provider keys server-side; never expose secrets in browser code.
- Make the project usable from a public GitHub repository and deployable as a website. Document which features work as a static site and which require a backend.

## Current project context

The website source is in this repository. It currently has a static prototype with guided local recording, browser playback/speech synthesis, local storage, privacy copy, a Your Voice logo, and a GitHub Pages workflow. Browser speech synthesis is not voice cloning. Review the current code and README before making changes; preserve user data and do not overwrite project files blindly.

The intended GitHub account is `udayaraj35`. Publish the project publicly under a sensible repository name such as `Your-Voice`, and enable the website deployment workflow when repository access is available. Do not publish secrets, recordings, or Paperclip local data.

## Agent work requested

1. Inspect the repository and report the gap between the current implementation and the product goals above.
2. Turn the current prototype into the best working, reviewable version possible. Keep it accessible and make the UI work on desktop and mobile.
3. Implement and manually verify the guided recording flow, consent messaging, playback, delete controls, noise-handling behavior, and assistant experience. Clearly distinguish local browser speech from generated or cloned speech.
4. Run the checks appropriate to the app (syntax/build checks and available automated tests), fix failures caused by the project, and record exactly what was tested. Do not say something was tested if it was not run.
5. Add or update setup, privacy, contribution, and deployment documentation. Document how to run it from a Git checkout and how to deploy the website.
6. Prepare the public GitHub repository and website deployment, including the original logo and CI/deployment workflow. The target is a public repo under `udayaraj35`, with a sensible name such as `Your-Voice`. If credentials or repository creation access are unavailable, finish all local preparation and clearly identify the one action/access needed.
7. Report completed features, test evidence, known limitations, what requires provider credentials/hosting, and the public repository and website URLs if published.

## Constraints

- Never connect a person’s voice to cloning without that person’s consent or documented permission.
- No recording upload, public sharing, model training, account signup, or key handling without an explicit secure design.
- Keep Paperclip bound to loopback unless the owner explicitly configures a protected remote deployment.

## Current Paperclip delivery status

This file is the full assignment brief, prepared for Paperclip. The local Paperclip board did not start because its first-run database migration stopped with an error (`Project environment migration pair does not match the qualified overlap repair`). Therefore this request has not yet been submitted to a running Paperclip board and no Paperclip agent has started work. Resolve the local Paperclip setup before claiming that an agent received or completed the assignment.
