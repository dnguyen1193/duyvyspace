# DuyVy Space (`duyvyspace`) — Project Guide

## Overview & Live URLs

- **Repository:** `https://github.com/dnguyen1193/duyvyspace` (`main` branch, public static site, zero build step)
- **Live Site (Cloudflare Pages):** `https://duyvyspace.pages.dev` (auto-deploys from `origin/main`)
- **Live Mirror (GitHub Pages):** `https://dnguyen1193.github.io/duyvyspace/`
- **Purpose:** Personal shared memory home for Duy and Vy across three chapters: **Travel**, **Gift**, and **Music**, plus a persistent floating bottom-right music player.

## Voice, Branding & Design Rules

- **Authorial Voice:** Write strictly in warm first-person voice from Duy directly to Vy (**"Em Bé"**). Never use third-person narrator phrasing or assistant-style wording.
- **Branding:** Header title must read `DuyVy Space` with `#d61f3c` red styling on `Vy` and no space between `Duy` and `Vy`.
- **Languages:** Keep UI chrome in English while preserving Vietnamese songs, lyrics, voice letters, and poems verbatim.
- **Mobile-First Ergonomics:** Optimize layouts, touch targets, modals, and drawers for phone use (`390x844`) as well as desktop (`1440x900`), with zero horizontal overflow.
- **Visual Assets & Figures:** Never use Mermaid or Excalidraw. Use optimized `.webp` photography for landmarks/poses and crisp custom inline/file `.svg` artwork for icons and player controls.

## Key UI & Audio Invariants

- **Hero Section:**
  - Live ticking countdown to our first meeting (`Dec 13, 2026`).
  - Normal sans-serif Trips Together counter.
  - Three icon-only theme cards (no corner badges or card descriptions).
- **Floating Bottom-Right Music Player (`assets/js/player.js`):**
  - Starts collapsed as a `52x52` circular `.fp-fab` button until clicked or touched.
  - `#fpDrawer` uses optically-centered inline monochrome `<svg>` icons (never colored OS emoji glyphs), a single cycling PlayMode button (`Loop All` -> `Single Repeat` -> `Shuffle`), a Show/Hide Lyrics toggle, and a quick track switcher.
  - Because `#fpBtnPlayMode` swaps its inner `<svg>` on click, preserve the `e.composedPath().includes(fp) || !e.target?.isConnected` guard in outside-click drawer dismissal.
- **Gift Chapter (`assets/js/app.js`, `assets/js/data-gifts.js`):**
  - Keep the interactive wax-sealed voice letter card and the `Little Poems` card as separate cards.
  - Preload `assets/audio/letter/thu-gui-vy-voice.mp3` as an in-memory `Blob` URL in `assets/js/app.js` so `#voiceSeek` click-seeking works reliably at any timestamp.
  - Automatically start playing `Chưa Gặp Đã Nhớ` when the voice letter finishes reading.

## Public-Safety Rule

- This repository and both hosted sites are public. Never commit or publish booking confirmation/PNR codes, ticket or hotel prices, passport or ID numbers, API secrets, account IDs, or private personal notes.

## Repository Map

- `index.html` — Root SPA shell and collapsed-by-default floating player markup
- `assets/css/styles.css` — Romantic editorial styles and responsive layout rules
- `assets/js/data-trips.js` — Trip cards, flight/stay summaries, day timelines, events, Google Maps URLs
- `assets/js/data-poses.js` — Pose sheet sprite metadata (`Girl`, `Men`, `Couple` frames per spot)
- `assets/js/data-gifts.js` — Gift items (voice letter + `Little Poems`)
- `assets/js/data-music.js` — Song metadata and verbatim Vietnamese lyrics
- `assets/js/player.js` — Persistent audio engine, play modes, lyrics toggle, and floating player drawer
- `assets/js/app.js` — Hash/section router, hero counters, trip viewer, pose modal/lightbox, envelope & voice letter controller
- `assets/js/firebase-sync.js` — Optional Firestore state sync with `localStorage` fallback
- `assets/data/` — Timed JSON segments for synchronized letter reading and song lyrics
- `assets/audio/` — Recorded voice letter, background score, and song `.mp3` files
- `assets/images/` — Hero cover, place `.webp` photos, theme `.svg` icons, and WebP pose sheets
- `_headers` & `vercel.json` — Static hosting cache/security header configurations

## Local Preview & Update Workflow

- Always preview locally with the HTTP Byte-Range server so audio seeking behaves accurately:
  `python .agents/skills/update-duyvyspace/scripts/preview_server.py`
- Do not use `python -m http.server` when testing audio seeking or long media playback.
- Before adding or modifying trips, stops, pose sheets, songs, lyrics, gifts, or deploying updates, follow the `update-duyvyspace` skill in `.agents/skills/update-duyvyspace/SKILL.md`.
