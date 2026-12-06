# Media

Everything in this folder is served as-is from `/media/...`. Each folder has a
matching entry in `src/content/`; a file appears on the site only after its
path is set there. Until then the site shows a designed placeholder.

| Folder      | What goes here                                                                 | Set the path in                    |
| ----------- | ------------------------------------------------------------------------------ | ---------------------------------- |
| `reels/`    | One still frame per reel, `<shortcode>.jpg`, 9:16 (about 720 × 1280), ≤ 150 KB | `src/content/reels.ts` → `poster`  |
| `piano/`    | Recordings: `.mp3` / `.m4a` audio or `.mp4` video (H.264), ≤ 20 MB each        | `src/content/piano.ts` → `recordings` |
| `artwork/`  | Drawings, about 2400 px on the long edge, `.webp` or `.jpg`, ≤ 600 KB          | `src/content/artwork.ts` → `image` |
| `scouting/` | Scouting guide and handbook covers (`.jpg`) and PDF exports                    | `src/content/robotics.ts` → `documents` |

Guidelines

- Name files in lowercase with hyphens: `nocturne-2025.mp3`, not `Nocturne (final).mp3`.
- Strip location data (EXIF GPS) from photos before adding them.
- Always write `alt` text for images: what the work shows, not "image of".
- Large video is better hosted on YouTube and linked; GitHub Pages has a 1 GB site limit.
