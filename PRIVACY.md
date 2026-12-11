# Privacy notes

Your Voice is a static website. Microphone recordings are created only after the visitor grants browser microphone access and confirms that they own the voice or have permission from its speaker. The current app stores recordings in browser IndexedDB and profile preferences in local storage on that device. It does not send audio to a server, build a shared dataset, or train models from visitors.

Anyone using the same browser profile may be able to access local recordings. The visitor can delete individual clips or all clips from the app. Browser site-data cleanup can also remove them. Do not use shared/public devices for personal samples.

Microphone noise suppression is requested as a browser capture constraint when available. It is not a guarantee of noise removal. Speech playback uses the device installed speech engine. It does not reproduce the recorded speaker voice.

GitHub Pages may record visitor IP addresses for its own security operations. Refer to GitHub privacy documentation.
