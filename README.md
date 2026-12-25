# MyZ Backroads
Static artist website hosted on Netlify from this repository. No build command is required.

## Site files
- `index.html` — responsive homepage, first five music previews, full catalog, upcoming performance, story, videos, campaign, gallery, support and contact.
- `styles.css` — responsive editorial layout and component styles.
- `main.js` — mobile menu, one-at-a-time audio playback and catalog navigation.
- `media/imagery/` — optimized artist artwork and cover art.
- `media/previews/` — only short web excerpts, not full masters.
- `optimized/` and original assets — preserved legacy artwork and photos.
- `netlify.toml` — Netlify configuration (publish directory is repository root).
- `privacy.html` and `404.html` — existing supporting pages.

## Add a music preview
1. Use an authorized recording of the artist's song. Select a strong 15–20 second excerpt. Export a lightweight MP3 with short fade-in/out (do not put the master in the public repository).
2. Place it in `media/previews/`; use a clear lowercase file name such as `song-title.mp3`.
3. Add optimized original cover art in `media/imagery/`.
4. Duplicate a preview card in the `preview-list` section in `index.html`. Update the art, title, description, duration, audio source and verified store or streaming link.
5. Commit to a review branch and review the Netlify Deploy Preview before merging to main.

Playback is user-initiated; loading the page does not start the audio. The browser's audio player is intentionally accessible and native. Short files can still be retrieved by visitors; the full masters are never published here.
