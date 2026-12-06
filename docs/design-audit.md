# Design audit

A critical review of the finished site, made after implementation from four
points of view. Each section says what works, what the audit changed, and
what is still open. Open items are ordered by how much they matter.

Reviewed on the production build (`npm run build`), served the way GitHub
Pages serves it, at 1440 × 900, 1180 × 820, 390 × 844 and 375 × 667, with and
without `prefers-reduced-motion`. December 2026.

---

## 1. Creative director

**What works**

- One idea holds the site together. The vermilion datum is the full stop
  after the name, the origin of the research map, the field reference on the
  robotics drawing, the playhead on the reel strip, a note on the staff and the
  last full stop on the contact page. It travels between rooms on the homepage
  and between pages through view transitions. Vermilion is otherwise kept for
  the few marks that point: chapter numbers, arrows, the robotics return loop.
- Each room has its own ground: paper, clinic, archive, blueprint, screen,
  umber. You can tell where you are with your eyes half closed, and the
  header follows.
- Restraint in type. One serif, one sans, one mono; no gradients, no stock
  imagery, no icons for their own sake. Generated covers (the publication
  glyphs, the drawing-sheet covers) are drawn in the site's own language
  instead of borrowing photography it doesn't have.
- The homepage chapters each make one argument with one figure: a network, a
  timeline, a technical drawing, a reel strip, a staff.

**Changed during the audit**

- Credentials under the statement no longer leave a dangling "·" at the end
  of a wrapped line.
- "Health Innovation & Research" and "Research & Innovation" were both in use.
  Now the long name is "Health Research & Innovation" and the short label is
  its abbreviation, like "Achievements" for "Achievements & Beyond".

**Open**

1. **The Creative page is mostly frames until media arrives.** Twelve
   untitled reel tiles, three "to come" recordings, five empty plates and two
   placeholder essays. They are designed, not broken, but this is the weakest
   room. Before sharing widely, prefer fewer real things over more empty
   frames: six reels with posters, one recording, the plates that exist.
2. **Page heroes share one template.** Research, Achievements, Robotics and
   Creative open with the same left-aligned title, lede and four-column facts.
   It is calm and consistent, but on desktop the right half is empty and these
   openings are less distinctive than the homepage scenes they come from. A
   good next step is to bring each chapter's figure into its page hero.
3. **No portrait.** This is a choice, not a gap, but a face helps people
   remember who they met. If one is added, it belongs in the Identity chapter.

## 2. Frontend engineer

**What works**

- Every route, and every essay, has its own static HTML entry with the right
  title, description, canonical URL and Open Graph tags. Direct visits,
  refreshes, trailing slashes and query strings return HTTP 200. Unknown paths
  get a `noindex` 404 that boots the app's own not-found page. There is also a
  sitemap and a robots file.
- All content is in typed data files. The build type-checks both the app and
  the build script, and fails loudly if it cannot write a page's metadata.
- Libraries are split into long-cached chunks.
- Motion respects reduced motion everywhere. GSAP tears its scenes down
  through `matchMedia`, Motion follows the user setting, CSS transitions
  collapse and view transitions are skipped.
- Nothing autoplays. YouTube uses `youtube-nocookie` facades, and Instagram
  embeds load only on request.
- Contrast: every text/ground pair in all six themes, including panel
  surfaces, is at least 4.5:1.

**Changed during the audit**

- **Reduced-motion chapter jumps landed one room late.** Each chapter's
  anchor sat one "reveal length" into its section. That offset is right when
  chapters overlap, and wrong when they stack in plain flow. The offset now
  applies only when the choreography is running. Chapter anchors also cancel
  the header's scroll padding, so a jump lands on the room's first pixel.
- **With reduced motion, the header could take the next room's colours** and
  turn the wordmark dark-on-dark. The active chapter was read from the middle
  of the viewport; it is now read from the band under the header.
- **Every page loaded the motion library** (53 KB gzipped) because the app
  shell wrapped everything in `MotionConfig`, and the bundler had put Vite's
  preload helper inside the motion chunk. Motion is now scoped to the three
  pages that use it. The homepage's first load fell from about 222 KB to about
  169 KB of gzipped JavaScript.
- Two muted-text tokens were at 4.49:1 and 4.52:1 on panel surfaces; both now
  clear AA with margin.

**Open**

1. **Not yet tested on real phones or in Safari and Firefox.** All checks ran
   in Chromium (Edge) with device emulation. Check the homepage on an iPhone
   in particular: sticky scenes use `svh`/`lvh` units, and the address bar's
   collapse is where those differ.
2. **No automated tests.** A small Playwright smoke test would protect the
   parts that are easy to break silently: every route renders, chapter jumps
   land, reduced motion shows finished scenes, and dialogs trap focus.
3. **Fonts are the heaviest assets.** Newsreader's variable Latin file is
   132 KB (plus 147 KB for italic, fetched only when italic is used).
   Subsetting the optical-size axis to the range in use would roughly halve it.
4. **The homepage is about 13 screens tall.** That is the cost of overlapping
   sticky scenes with scrubbed holds. Each hold is tuned in
   `chapterMotion` (`src/pages/home/choreography.ts`); shorten holds there
   first if the page feels long.
5. **The homepage choreography is the most complex code in the project.**
   Adding a chapter means a scene, a hold builder and an entry in
   `chapterMotion`. The model is documented at the top of `Home.module.css`
   and `choreography.ts`; keep those comments current.

## 3. Recruiter

**What works**

- The ten-second test passes. The first screen shows the name, the programme
  and university, a one-sentence statement, and six concrete proof points:
  HealthHubUs, two NHSJS papers, two TEDx talks, the FRC 5409 lead, NCWIT
  National Winner and RCM Level 10. LinkedIn, GitHub, résumé and email are
  each one click away.
- Every claim can be followed to its evidence: papers to the journal, talks to
  YouTube, robotics documents to Chief Delphi, scholarships to their
  announcements where those exist.
- Team results are labelled as team results. The archive can be filtered and
  linked to (`/achievements?category=computing`).

**Changed during the audit**

- On phones the six proof points were hidden. They now show on any phone
  taller than 740 px; only very short screens fall back to name, statement
  and contents.

**Open**

1. **No résumé PDF.** Recruiters expect one. "On request" works, but a
   web-safe PDF is the single most valuable addition
   ([CONTENT-CHECKLIST.md](../CONTENT-CHECKLIST.md) §5).
2. **One entry shows "Awarding body to be confirmed"** (Entente Academic
   Spirit Award), and three others are marked unverified in the data. Confirm
   or remove them before sending the link to anyone.
3. **The statement is abstract** ("tools for decisions made with incomplete
   information"). The proof points carry the specifics, but Yonina should read
   it aloud and make it hers.
4. **TEDx talks have no dates.**

## 4. First-time visitor

**What works**

- The homepage teaches itself. The rail shows where you are among the seven
  rooms. The page settles gently onto a room when you stop between two, but
  never takes the wheel. Index (top right) and the contents row on the first
  screen let you jump anywhere.
- Every room ends in one clear way forward ("Enter the exhibition", "Open the
  archive", "Read the documentation"), and every page ends with a door to the
  next.
- Interactive figures say how to use them ("Hover or select any node…",
  "Drag sideways…") and work from the keyboard.

**Open**

1. **Three ways to navigate on the first screen** (rail, Index, contents row).
   Each has a job, but a visitor sees all three at once. If the opening ever
   feels busy, the contents row is the one to drop on desktop.
2. **The difference between a chapter and its page is implicit.** The
   homepage is the short version and each page is the full room; the call to
   action says so, but nothing else does. A one-line hint in the Identity
   chapter ("Seven rooms. Scroll, or open any of them.") would make it
   explicit.
3. **Placeholders are honest but visible.** See Creative director §1.

---

## What was verified, and how

| Check                                                                     | Result |
| ------------------------------------------------------------------------- | ------ |
| `npm run build` (type-check app and scripts, bundle, postbuild)           | Pass   |
| Every route and essay returns 200 with its own title, canonical and OG tags | Pass   |
| Trailing slash, query string, deep hash (`/creative#piano`, `/#robotics`) | Pass   |
| Unknown path and placeholder essay return 404 shell, app shows not-found  | Pass   |
| Client-side navigation uses a view transition; Back restores the chapter  | Pass   |
| Reduced motion: chapter jumps, header theme, page reveals                 | Pass (after fix) |
| Publication panel: opens in place, focus on Close, Escape closes          | Pass   |
| Homepage loads no motion code                                             | Pass (after fix) |
| Contrast, all themes and surfaces                                         | Pass (after fix) |
| Real iOS / Android devices, Safari, Firefox                               | Not tested |
| Screen reader pass (VoiceOver / NVDA)                                     | Not tested; structure, labels and live regions checked in the DOM |
| Lightbox with real artwork                                                | Not testable until an image exists |
