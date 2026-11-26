# Duy & Vy Space (`duyvyspace`)

A shared memory home for **Duy & Vy**, built around three chapters:

1. **Travel** — Our trips together, starting with our 5-day Singapore adventure (Dec 18–22, 2026) featuring flight & hotel summaries, day-by-day timelines, representative landmark photos, one-tap Google Maps buttons, and 81 personalized pose collections (Girl, Men, Couple). Plus a built-in "+ Add Trip" builder for future journeys.
2. **Gift** — Handcrafted digital gifts for Vy, starting with *"Chưa Gặp Đã Nhớ — Thư Gửi Vy"*: an interactive wax-sealed letter paired with Duy's recorded voice, word-by-word synchronized reading, and gentle background music.
3. **Music** — Original Vietnamese songs written for Vy, with a persistent bottom-right floating music player that lets us switch songs seamlessly while browsing any page.

## Structure

```text
index.html                  Root SPA shell & persistent bottom-right music player
assets/css/styles.css       Editorial romantic theme & responsive styles
assets/js/data-trips.js     Trip itineraries, flights, events & Google Maps links
assets/js/data-poses.js     Pose sprite sheet metadata (27 spots × 3 categories × 10 poses)
assets/js/data-gifts.js     Gifts catalog (letter + voice + poem)
assets/js/data-music.js     Songs catalog & verbatim Vietnamese lyrics
assets/js/firebase-sync.js  Optional Firestore sync with localStorage fallback
assets/js/player.js         Persistent global audio player & floating bottom-right controller
assets/js/app.js            SPA router, interactive envelope, pose modal & lightbox
assets/data/                Synchronized JSON transcripts for voice letter & song
assets/audio/               Voice narration, background score, and 7 original songs
assets/images/              Hero cover, real landmark photos, and WebP pose sheets
```

## Adding New Content

- **Add a Trip:** Click **+ Add Trip** directly on the Travel page (saved locally and optionally synced via Firestore), or add a new trip object to `window.TRIPS_DATA` in `assets/js/data-trips.js`.
- **Add a Gift:** Append a new entry to `window.GIFTS_DATA` in `assets/js/data-gifts.js`.
- **Add a Song:** Place the `.mp3` inside `assets/audio/songs/` and add its metadata + lyrics to `window.SONGS_DATA` in `assets/js/data-music.js`.

## Hosting

Ready as a zero-build static site on **GitHub Pages**, **Vercel** (`vercel.json` included), **Cloudflare Pages** (`_headers` included), or **Firebase Hosting**.
