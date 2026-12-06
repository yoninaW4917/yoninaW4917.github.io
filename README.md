# yoninaW4917.github.io

The personal website of Yonina Wu, Engineering Science at the University of
Toronto: research, robotics, achievements, digital media and creative work,
presented as a chapter-based exhibition.

Live at **https://yoninaw4917.github.io**

- [Local development](#local-development)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Media, the résumé and robotics data](#media-the-résumé-and-robotics-data)
- [Deployment](#deployment)
- [Design system](#design-system)
- [Accessibility and privacy](#accessibility-and-privacy)

Everything still to supply or confirm is tracked in
[CONTENT-CHECKLIST.md](CONTENT-CHECKLIST.md). A critical review of the finished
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
    research/ achievements/ robotics/ creative/ contact/
  components/
    layout/             header, chapter index overlay, "next door" footer link
    ui/                 Section, PageHero, Datum, Reveal, RevealLines, Placeholder
  lib/                  theme, motion, scroll, dialog and metadata helpers
  styles/
    tokens.css          colour, type, spacing and motion tokens; the six themes
    base.css            reset, typography utilities, reveal and reduced-motion rules
.github/workflows/
  deploy.yml            build and publish to GitHub Pages
docs/
  design-audit.md       post-implementation review from four points of view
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
| `reels.ts`        | Instagram reels and the content-practice text                              |
| `piano.ts`        | Piano milestones and recordings                                            |
| `artwork.ts`      | Drawing plates                                                             |
| `writing.ts`      | Essays; each gets a reading page at `/creative/writing/<slug>`             |
| `seo.ts`          | Page titles, descriptions and the site URL                                 |
| `types.ts`        | The shape of every entry (TypeScript will flag a missing field)            |

Common edits:

- **Add an achievement.** Copy an entry in `achievements.ts`, give it a unique
  `id`, a `category` and a `date` (`'2026'`, `'2026-03'` or `'2026-03-14'`).
  `highlight: true` also puts it on the homepage timeline; keep that to about
  fourteen. `team: true` marks a team result, credited to the whole team.
- **Add an essay.** Add an entry to `writing.ts` with a new `slug`. Put the
  text in `body`, one string per paragraph; or leave `body` empty and set
  `source` to link to where it was first published. Remove `placeholder: true`
  when the piece is real: placeholders are listed but have no page.
- **Give a reel a title and poster.** In `reels.ts`, set `title` and
  `poster: { src: '/media/reels/<shortcode>.jpg', alt: '…' }`.
- **Change a page's search/share text.** Edit `seo.ts`. The build writes it
  into that page's static HTML, so link previews pick it up.

Placeholders render as quiet, designed "to come" frames, never as broken links
or dead buttons. Search the content folder for `null` and `placeholder` to find
them all.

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
the playhead on the reel strip, the note on the staff, and the full stop after
the closing line. On the homepage it travels from room to room as you scroll;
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
- _Pages._ Ordinary scrolling. Sections reveal once as they enter; the
  publication shelf, the achievement constellation and the artwork lightbox
  use shared-element transitions so an object opens from where it sits.
- _Reduced motion._ With "reduce motion" set in the operating system, scenes
  appear in their finished state, the settle and the datum's travel are off,
  reveals are instant and view transitions are skipped. Nothing is lost.

**Media policy.** Nothing autoplays. Videos and Instagram embeds load only
when the visitor asks; YouTube uses the privacy-enhanced `youtube-nocookie`
domain.

## Accessibility and privacy

- Semantic landmarks, one `h1` per page, a skip link, visible focus styles,
  and keyboard support for every interactive figure (the research map, the
  workflow stations, the constellation, the reel viewer, the lightbox).
- Dialogs trap focus, close on Escape and return focus to what opened them.
- Colour pairs meet WCAG AA; accent text uses a darker or brighter vermilion
  depending on the ground.
- Charts and diagrams have text equivalents.
- Only the public email address appears on the site. The phone number and the
  legal name on the résumé are deliberately left out, including from citations
  and metadata.
