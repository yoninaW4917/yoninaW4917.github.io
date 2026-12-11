# Media

Everything in this folder is served as-is from `/media/...`. Each folder has a
matching file in `src/content/`. A file appears on the site only once it has an
entry there, and nothing is ever shown as an empty frame or a dead player.

| Folder      | What goes here | Filename | Entry in |
| ----------- | -------------- | -------- | -------- |
| `reels/`    | Reel cover, 9:16, 640 × 1136, WebP, ≤ 80 KB | `<shortcode>.webp` (the code in the Instagram URL) | `src/content/reels.ts` → `featuredReels` |
| `reels/`    | Optional: your own export of a reel, vertical H.264 MP4, ≤ 15 MB | `<shortcode>.mp4` | `src/content/reels.ts` → that reel's `video` |
| `artwork/`  | A drawing: full size (≈ 1440 px long side for photographs, native size for digital work) and a 720 px-wide copy | `<id>.webp` and `<id>-sm.webp` | `src/content/artwork.ts` → `artworks` |
| `piano/`    | Your own recording, MP3 192–256 kbps or AAC `.m4a`, ≤ 15 MB | `chopin-ballade-no-1.mp3`, `rachmaninoff-prelude-c-sharp-minor.mp3`, `debussy-clair-de-lune.mp3` | `src/content/piano.ts` → `tracks[].src` |
| `scouting/` | Scouting guide and handbook covers (`.jpg`) and PDF exports | lowercase-with-hyphens | `src/content/robotics.ts` → `documents` |

Guidelines

- Lowercase names with hyphens: `debussy-clair-de-lune.mp3`, not `Clair de lune (final).mp3`.
- Strip location data before adding photos. Re-encoding to WebP through any
  editor or `cwebp` without `-metadata` drops EXIF and GPS.
- Always write `alt` text: what the work shows, not "image of".
- Audio is fetched only when a visitor presses play (`preload="none"`), so
  file size affects listeners, not page load. Keep each file under 15 MB.
- GitHub Pages has a 1 GB site limit. Long video belongs on YouTube.
