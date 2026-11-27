---
name: update-duyvyspace
description: >-
  Use this skill when adding or updating trips, itinerary stops, place photos,
  pose sheets, songs, lyrics, gifts, or poems in DuyVy Space, running local QA
  previews with Range support, or publishing changes to GitHub Pages and
  Cloudflare Pages.
---

# Updating DuyVy Space

Follow this runbook for every content or UI update in `duyvyspace`. Keep all visible copy in first-person voice from Duy to **Em Bé**, and keep every file safe for a public repository.

## 1. Add or Edit a Trip / Itinerary Stop

1. Open [data-trips.js](../../../assets/js/data-trips.js) and locate `window.TRIPS_DATA`.
2. Add or update the trip or day stop fields (`title`, `time`, `description`, `photo`, `mapUrl`, `poseKey`).
3. Save new landmark photos as optimized `.webp` files in `assets/images/places/` and verify image dimensions/aspect ratio look clean on mobile cards.
4. Keep day selector tabs crisp and prominent without adding redundant `"All Days"` or summary clutter banners.
5. Verify Google Maps URLs point directly to the exact venue/spot and contain no private booking numbers or prices.

## 2. Add or Update Pose Sheets

1. Convert source `.png` pose grids into `.webp` files under `assets/images/poses/`.
2. Register or update the matching `poseKey` entries (`girl`, `men`, `couple`) and normalized frame coordinates in [data-poses.js](../../../assets/js/data-poses.js).
3. Test opening the Pose modal (`Girl`, `Men`, `Couple` tabs) and tapping frames into the Lightbox view.

## 3. Add a New Song

1. Save the `.mp3` audio file with a lowercase, ASCII URL-safe slug filename inside `assets/audio/songs/`.
2. Append the track object to `window.SONGS_DATA` in [data-music.js](../../../assets/js/data-music.js) with exact title, subtitle/dedication in Duy-to-Em Bé tone, audio path, and verbatim Vietnamese lyrics.
3. If timed line highlighting is available, place the JSON file in `assets/data/` and link it cleanly in `data-music.js`.
4. Verify track switching, Show/Hide Lyrics, and all PlayMode states (`Loop All`, `Single Repeat`, `Shuffle`) in [player.js](../../../assets/js/player.js).

## 4. Add a Gift, Letter, or Poem

1. Edit `window.GIFTS_DATA` in [data-gifts.js](../../../assets/js/data-gifts.js).
2. Keep the interactive wax-sealed voice letter card and the `Little Poems` card separate.
3. For narrated gifts, place audio inside `assets/audio/letter/` and optional timed text JSON inside `assets/data/`.
4. Preserve the `Blob` preload seek flow and voice-end song autoplay hook in [app.js](../../../assets/js/app.js).

## 5. Local Preview & Browser QA

1. Start the Range-capable preview server from the repository root:
   ```powershell
   python .agents/skills/update-duyvyspace/scripts/preview_server.py
   ```
   (Supports `--port <n>`; default URL is `http://127.0.0.1:4173/`.)
2. Verify in browser at both mobile (`390x844`) and desktop (`1440x900`):
   - Zero console or page errors and zero broken images/audio (`404` checks).
   - Floating player starts collapsed as `.fp-fab`, expands `#fpDrawer` cleanly, aligns all monochrome SVG controls, cycles PlayMode without unexpectedly closing `#fpDrawer`, and toggles lyrics.
   - Voice letter slider `#voiceSeek` seeks immediately when clicked mid-track.
3. Stop the preview server cleanly once QA finishes.

## 6. Public-Safety Audit & Publish

1. Confirm no confirmation/PNR codes, prices, passport/ID details, `.env` secrets, account IDs, or private notes exist in staged changes.
2. Review `git status` and `git diff`, commit with a concise message, and push to `main`:
   ```powershell
   git add <files>
   git commit -m "<concise summary>"
   git push origin main
   ```
3. Verify both live deployments return `HTTP 200` after push:
   - `https://duyvyspace.pages.dev/` (Cloudflare Pages auto-deploy)
   - `https://dnguyen1193.github.io/duyvyspace/` (GitHub Pages mirror)
