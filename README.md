# yoninaW4917.github.io

The personal website of Yonina Wu, Engineering Science at the University of
Toronto: research, robotics, achievements, UGC and digital media, and creative
work, presented as a chapter-based exhibition.

Live at **https://yoninaw4917.github.io**

- [Local development](#local-development)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Media, the résumé and robotics data](#media-the-résumé-and-robotics-data)
- [Deployment](#deployment)
- [Design system](#design-system)
- [Accessibility and privacy](#accessibility-and-privacy)

Everything still to supply or confirm is tracked in
[CONTENT-CHECKLIST.md](CONTENT-CHECKLIST.md). How visitors move between the
homepage and the exhibitions, and why, is in
[docs/interaction-architecture.md](docs/interaction-architecture.md). A critical review of the finished
site, and what is still open, is in [docs/design-audit.md](docs/design-audit.md).

---

## Local development

Requires **Node.js 22.18 or newer** (the build script uses Node's built-in
TypeScript support). Node 24 LTS is recommended.

```sh
npm install        # once
npm run dev        # http://localhost:5173, with hot reload
npm run build      # type-check, bundle to dist/, write the per-route pages
npm run preview    # serve dist/ at http://localhost:4173
npm run typecheck  # type-check only
```

`npm run build` must pass before you push: the deploy workflow runs the same
command and publishes nothing if it fails.

## Project structure

```
public/                 copied to the site root as-is
  media/                images, audio and video (see media/README.md)
  resume/               slot for a web-safe résumé PDF
  favicon.svg, favicon-32.png, apple-touch-icon.png, og-image.png, robots.txt
scripts/
  postbuild.ts          static entry per route, 404.html, sitemap.xml
src/
  content/              ALL site text and data — edit here
  pages/
    home/               the seven-chapter homepage and its scroll choreography
      scenes/           one component per chapter
    research/ achievements/ robotics/ contact/
    media/              UGC & Digital Media: the reels and their viewer
    creative/           the studio: the Sketchbook, the Listening Room,
                        Between Moments and the essay reader
  components/
    layout/             header, the index (a map of the site), and the
                        ending every exhibition shares (ExhibitionEnd)
    ui/                 Section, PageHero, Datum, Disclosure, Reveal, RevealLines,
                        Placeholder
  lib/                  theme, motion, scroll, dialog and metadata helpers;
                        journey.ts: return-to-the-tour, visited exhibitions
                        and the direction of page transitions
  styles/
    tokens.css          colour, type, spacing and motion tokens; the six themes
    base.css            reset, typography utilities, reveal and reduced-motion rules
.github/workflows/
  deploy.yml            build and publish to GitHub Pages
docs/
  interaction-architecture.md   the tour, the exhibitions, and how to move
  design-audit.md       reviews of each iteration
```

## Editing content

Every word and fact on the site lives in `src/content/`. Pages read from these
files; you should not need to touch a component to change what the site says.
Each file opens with a comment explaining its fields.

| File              | Controls                                                                   |
| ----------------- | -------------------------------------------------------------------------- |
| `profile.ts`      | Name, statement, credentials, email, social links, résumé availability     |
| `chapters.ts`     | The seven homepage chapters: order, names, themes, destination pages       |
| `research.ts`     | HealthHubUs, the AI tools, both papers, TEDx talks, research timeline      |
| `achievements.ts` | The archive: every award, scholarship, competition and leadership role     |
| `robotics.ts`     | FRC 5409 workflow, programming, the guide and handbook, team results, data |
| `reels.ts`        | The UGC line, the featured reels, their covers, the account-view total     |
| `piano.ts`        | The Listening Room programme (`tracks`) and the piano milestones           |
| `artwork.ts`      | The Sketchbook: each drawing, its image, date and medium                   |
| `writing.ts`      | Essays: title, date, excerpt, motif; each gets `/creative/writing/<slug>`  |
| `essays/*.md`     | The full text of each essay, one Markdown file per slug                    |
| `seo.ts`          | Page titles, descriptions and the site URL                                 |
| `types.ts`        | The shape of every entry (TypeScript will flag a missing field)            |

Common edits:

- **Add an achievement.** Copy an entry in `achievements.ts`, give it a unique
  `id`, a `category` and a `date` (`'2026'`, `'2026-03'` or `'2026-03-14'`).
  `highlight: true` also puts it on the homepage timeline; keep that to about
  fourteen. `team: true` marks a team result, credited to the whole team.
- **Add an essay.** Save the text as `src/content/essays/<slug>.md`, with a
  blank line between paragraphs, exactly as written. Then add an entry to
  `writing.ts` with the same `slug`, a one-line `excerpt` taken from the text,
  and `collection: 'between-moments'`. `motif` is optional: `'passing'` (rows
  of dots drifting past, a train window) or `'clock'` (twenty ticks), shown in
  the reading view. The studio page sets every essay in full, one at a time,
  with a list to switch between them; each also has its own reading view.
- **Add a reel.** Save its cover as `public/media/reels/<shortcode>.webp`
  (640 × 1136) and add an entry to `featuredReels` in `reels.ts`, keeping the
  caption as posted. The homepage shows the first three; `/media` shows up
  to four. A reel plays on the site through Instagram's official embed when
  `embeds: true`; set `embeds: false` for a reel whose music Instagram will
  not play in embeds. To play a reel from this site instead, save your own
  export as `public/media/reels/<shortcode>.mp4` and set `video`. A reel with
  neither shows its cover and a "Watch on Instagram" link. An optional `context`
  (brand, your contribution, views) appears in the viewer only when set; add
  it only from verified sources.
- **Show the account's total views.** In `reels.ts`, set
  `accountViews.value` (the exact figure from Instagram Insights) and
  `asOf` (`'2026-12'`). It appears as the focal number on the homepage
  chapter and in the studio. Leave it `null` until you have the real figure;
  never use the sum of the featured reels.
- **Add a piano recording.** Save your own recording as
  `public/media/piano/<file>.mp3` (names in `piano.ts`) and set that track's
  `src`. The player appears as soon as one track has a file, with that row
  playable in one click; until then the room shows the milestones and a short
  repertoire list marked "recordings to come", with no play controls.
- **Add a drawing.** Save `<id>.webp` and a 720 px-wide `<id>-sm.webp` in
  `public/media/artwork/`, uncropped, and add an entry to `artworks` with its
  real dimensions, a `date` (or `null`) and alt text describing what it shows.
- **Fold detail away.** Wrap secondary text in
  `<Disclosure label="…" hint="…">` (`src/components/ui/Disclosure.tsx`). It
  is a native `<details>`: closed by default, open with a click or Enter, and
  its content stays in the page for search engines.
- **Change a page's search/share text.** Edit `seo.ts`. The build writes it
  into that page's static HTML, so link previews pick it up.

Anything not yet supplied is hidden or shown as a quiet "forthcoming" line,
never as an empty frame, a broken link or a dead control. Search the content
folder for `null` to find every gap.

## Media, the résumé and robotics data

**Media.** Files go in `public/media/<folder>/` and are referenced from the
content files as `/media/<folder>/<file>`. Sizes, formats and naming rules are
in [public/media/README.md](public/media/README.md). Keep large video on
YouTube; a GitHub Pages site is limited to 1 GB.

**Résumé.** The site never links to a file that is not there. Until a PDF is
added, every résumé link becomes "Résumé on request" and opens an email.

1. Export a copy **without** your phone number or home address.
2. Save it as `public/resume/yonina-wu-resume.pdf`.
3. In `src/content/profile.ts`, set `resume.available: true`.

**Robotics data.** The scouting chart on `/robotics` appears only when
`scoutingDataset` in `src/content/robotics.ts` is set. Publish only real,
anonymised match data:

```ts
export const scoutingDataset: ScoutingDataset | null = {
  event: '2025 Ontario Provincial Championship',
  metricX: { key: 'auto', label: 'Average auto points' },
  metricY: { key: 'teleop', label: 'Average teleop points' },
  rows: [
    { team: '5409', auto: 0, teleop: 0 }, // one row per team, your numbers
  ],
};
```

The chart scales to the data and includes an accessible table of the same
numbers. Set it back to `null` to remove it.

## Deployment

The site deploys with GitHub Actions on every push to `main`
(`.github/workflows/deploy.yml`): install, `npm run build`, publish `dist/`.

**One-time setup:** in the repository on GitHub, open **Settings → Pages** and
set **Source** to **GitHub Actions**.

To redeploy without a change, open **Actions → Deploy to GitHub Pages → Run
workflow**.

### How deep links work on GitHub Pages

GitHub Pages serves files only; it knows nothing about client-side routes.
`scripts/postbuild.ts` runs after the bundle is built and writes:

- `dist/research.html` and `dist/research/index.html` (and the same for every
  route and every essay). Each is the full app with that page's own title,
  description, canonical URL and Open Graph tags. A direct visit, a refresh
  and a shared link all return the right page with HTTP 200 and the right
  preview.
- `dist/404.html`, the app shell marked `noindex`, so a mistyped address still
  loads the site and shows its own not-found page.
- `dist/sitemap.xml`, built from the same route list.

New routes need an entry in `src/content/seo.ts` (pages) or `writing.ts`
(essays); the build picks them up automatically.

If the site ever moves to a project repository (served from
`/<repo>/`), set `base` in `vite.config.ts` and `siteUrl` in `seo.ts` to match.

## Design system

**Concept.** The site is an exhibition in seven rooms. One element connects
them: the _datum_, a vermilion point. It is the full stop after the name, the
data point on the research map, the field reference in the robotics drawing,
the playhead under the reels, a note on the staff, the first dot of the
Listening Room's sound field, the head of the reading-progress line, the
toggle on every disclosure, and the full stop after the closing line. On the homepage it travels from room to room as you scroll;
between pages it is carried across by a view transition.

**Themes.** Each room has a ground, set with `data-theme` and defined in
`tokens.css`: `paper` (identity, contact, writing), `clinic` (research),
`archive` (achievements), `blueprint` (robotics), `screen` (digital media),
`umber` (piano). The header and the browser's theme colour follow the room in
view.

**Type.** Newsreader (display and reading), IBM Plex Sans (interface),
IBM Plex Mono (labels, data, indices). All self-hosted; nothing loads from a
font CDN.

**Motion.** One entrance curve (expo-out), one scene curve (in-out), three
durations, defined once in `tokens.css` and `src/lib/motion.ts`.

- _Homepage._ Chapters are sticky rooms that the next room covers, irises or
  wipes over. Inside a room, a short scrubbed timeline draws its figure. The
  page settles gently onto the nearest chapter when you stop between two, in
  the direction you were scrolling; it never takes the wheel from you. The
  chapter rail and the `Index` overlay jump straight to any room.
- _Between the homepage and an exhibition._ Transitions show direction:
  entering comes forward, returning falls back while the chapter resolves into
  place, and moving between exhibitions passes sideways
  ([docs/interaction-architecture.md](docs/interaction-architecture.md)).
- _Pages._ Ordinary scrolling. Sections reveal once as they enter; the
  publication shelf, the achievement constellation, the reel viewer and the
  Sketchbook's full-screen view use shared-element transitions so an object
  opens from where it sits.
- _Reduced motion._ With "reduce motion" set in the operating system, scenes
  appear in their finished state, the settle and the datum's travel are off,
  reveals are instant and view transitions are skipped. Nothing is lost.

**Media policy.** Nothing autoplays with sound. Reel covers and drawings are
served from this site. A reel's Instagram embed (or its local `.mp4`) loads
only when a visitor opens that reel, and only one plays at a time. Talks load from the
privacy-enhanced `youtube-nocookie` domain only when opened. Piano recordings
use one shared player with `preload="none"`, so no audio is fetched until a
visitor presses play, and only one track plays at a time. The Listening Room's
dots move with the recording's real frequency data (Web Audio), and rest when
paused or when reduced motion is set.

## Accessibility and privacy

- Semantic landmarks, one `h1` per page, a skip link, visible focus styles,
  and keyboard support for every interactive figure (the research map, the
  workflow stations, the constellation, the reel viewer, the Sketchbook, the
  audio player's play, seek, volume and programme controls).
- Dialogs trap focus, close on Escape and return focus to what opened them.
- Colour pairs meet WCAG AA; accent text uses a darker or brighter vermilion
  depending on the ground.
- Charts and diagrams have text equivalents.
- Instagram is shown as creative work only, never as a contact channel.
- Images are re-encoded before they are added, which removes camera and
  location metadata. Raw source files go in `intake/`, which Git ignores.
- Only the public email address appears on the site. The phone number and the
  legal name on the résumé are deliberately left out, including from citations
  and metadata.
