# Design audit

Three reviews, newest first.

- [Navigation and intentionality, December 2026](#navigation-and-intentionality-december-2026):
  the relationship between the homepage and the exhibitions, and whether every
  interaction says what it does.
- [The refinement, December 2026](#the-refinement-december-2026): less text,
  real assets, the creative rooms. Written after the refinement was built
  and tested.
- [The launch review](#the-launch-review): the first build, from four points
  of view. Kept as written, with items the refinement settled marked
  _resolved_.

---

## Navigation and intentionality, December 2026

The visual identity was right; the journey was not. A visitor could not tell
whether the homepage was the experience or a lobby, the "← Chapter 04" link
added a history entry (so Back bounced between the page and the homepage),
every exhibition ended in a door to the next one set larger than anything
else on the screen, and Digital Media and the studio shared one page, so
"back to my chapter" had two answers. The architecture that resolves this is
in [interaction-architecture.md](interaction-architecture.md); this section
reviews the result.

### What changed, and why

| Problem | Decision |
| ------- | -------- |
| Homepage or lobby? | The homepage is **the tour**, complete on its own. Exhibitions are parallel rooms off it, one per chapter. The opening contents row says "Scroll, or jump to"; the last chapter offers "All exhibitions" beside "Back to the beginning". |
| Two chapters, one page | UGC & Digital Media moved to `/media`. `/creative` is the studio. Old `/creative#content` links redirect. |
| How do I get back? | "Return to the tour" opens and closes every exhibition. Entered from the homepage, it steps back in history to the exact scroll position; arrived from anywhere else, it goes to the chapter's start. Its note says which ("where you left off" / "on the homepage"). |
| Compulsory next room | The ending ranks its actions: return (large), then the index and an optional "Next in the tour" (small). |
| Where am I, where have I been? | The Index is a map: each chapter, its exhibition, a datum for "here", filled dots for exhibitions opened this visit, rings for the rest, with a legend and screen-reader text. The rail marks visited chapters too. |
| Same action, different words | Every chapter entrance reads "Explore …". |
| Transitions without meaning | Entering comes forward, returning falls back and the chapter resolves into place, moving between exhibitions passes sideways. Scrolling between chapters keeps its own reveals. |
| Why are these reels here? | "Short-form video from my time as a User-Generated Content (UGC) creator", on the homepage and `/media`, in the past tense. |
| Hover without a touch equivalent | On touch screens the first tap on a reel cover brings it forward, the second opens it. |
| Focus lost on page change | Focus moves to the new page, or to the chapter returned to. |

### Intentionality, element by element

- **Chapter entrances.** One per chapter, same verb, same position. The
  Expression chapter also links each of its three notes into the studio's
  rooms; they are the chapter's content, so they stay.
- **Exhibition heroes.** The way back comes first, then the kicker that
  matches the chapter, then the title. Nothing above the fold competes with
  the subject.
- **Exhibition endings.** One primary action. "All exhibitions" uses three
  dots, one of them the datum: the index in miniature.
- **Section intros.** Each artefact now says whose it is in a few words:
  my papers, my writing for the team, my drawings, my recordings, personal
  reflections. Nothing longer was added.
- **Media previews.** Reel covers say where they lead (↗) only when in front;
  the viewer shows format and, when supplied, verified context.
- **Contact.** The account handle appears only as "Published as" on `/media`.

### Still open

1. **The enter/return/across transitions were checked in Chromium only.**
   A browser without view transitions simply changes page without them, so
   nothing breaks, but Safari and Firefox were not tested.
2. **The homepage is still long.** The tour is the primary experience by
   design, but a first-time visitor on a phone scrolls a long way to reach
   Contact. The Index and the opening contents row are the shortcuts; watch
   whether people find them.
3. **"Visited" is per tab and per session.** That is deliberate (nothing is
   stored beyond the visit), but a returning visitor starts with every ring
   empty.
4. **Return after a refresh of the homepage itself.** If a visitor refreshes
   the homepage, then enters and returns, the browser restores the position
   it saved for that entry; this was correct in every test, but it is the
   path most worth checking on real devices.
5. **UGC context is thin by necessity.** No brand, contribution or view
   figures are shown because none are verified. The fields are ready
   ([CONTENT-CHECKLIST.md](../CONTENT-CHECKLIST.md) §3).

### Journeys tested (production build, served like GitHub Pages)

| Journey | Path | Result |
| ------- | ---- | ------ |
| A · First visit | `/` scrolled from Identity to Contact without leaving; the last chapter offers all exhibitions | Pass |
| B · Researcher | Research chapter mid-hold → Explore → end → Return | Pass: same scroll position, focus on the chapter |
| C · Recruiter | `/achievements` → Index → Robotics → Back | Pass: sideways transition, honest "on the homepage" note, Back returns |
| D · Creative | `/creative` → an essay → "Back to the studio" | Pass: same position on the studio page |
| E · Digital Media | Homepage chapter and `/media` | Pass: UGC named in full on both |
| F · Direct entry | `/robotics` and `/creative#content` loaded fresh | Pass: return goes to the chapter; the old link redirects to `/media` |
| G · Mobile (375 × 812, touch) | Index → "In the tour" → Explore → Return; tap a side cover | Pass: no overflow, cover comes forward on first tap |
| Reduced motion | Jump, enter, return, open the Index | Pass: no return animation, position and focus restored |
| Every route and essay returns 200 with its own title; unknown paths 404 | | Pass |
| Browser console on desktop and mobile | | No errors |
| Real devices, Safari, Firefox, a screen reader | | Not tested |

---

## The refinement, December 2026

The brief was evolution, not redesign: say less, show more, and let real
work carry the story without touching the palette, the datum, the type or
the chapter architecture. This review asks whether that happened.

Reviewed on the production build served the way GitHub Pages serves it, in
Chromium (Edge) at desktop, tablet and 375 × 812, with and without
`prefers-reduced-motion`.

### Identity: preserved

No colour token, typeface, theme or chapter transition changed. Every new
element is built from what was already there: the reels sit on the `screen`
ground, the Sketchbook on `umber`, the Listening Room on `archive`, Between
Moments on `paper`. The datum takes on four new jobs (the playhead under the
reels, the first dot of the sound field, the head of the reading-progress
line, the disclosure toggle) and nothing new competes with it.

_Risk worth watching:_ the datum is now on screen more often. On Research,
three disclosures put three small vermilion dots on one page. They are small,
and they are the only interactive vermilion on those screens, so they read
as "this opens". If the site ever feels spotty, the disclosure toggle is the
first use to retire (a plain plus sign would do).

### Concision: much less to read

Visible words per page, before and after:

| Page           | Before | After |
| -------------- | -----: | ----: |
| `/creative`    |    586 |   270 |
| `/research`    |    841 |   671 |
| `/achievements`|   1112 |   966 |
| `/robotics`    |    565 |   497 |

Nothing was deleted. Process detail, credits, the organising story behind
the talks and the narrative behind each featured achievement moved behind
disclosures. The homepage Research, Achievements and Expression chapters lost
their body paragraphs and now speak through their figures and a single
headline.

### Exploration and focal points

Each room has one object to look at first.

- **Homepage, Digital Media.** Three real covers in an overlapping fan. As the
  chapter scrolls, the datum-playhead moves along the scrubber and the cover
  under it comes forward; hovering or focusing any cover brings that one
  forward instead. Each opens the original post.
- **The reels room.** Four slots, a slight stagger, one shared-element viewer
  with caption, date, a link to Instagram and previous/next.
- **The Sketchbook.** The four drawings hung like a small wall under a pool
  of light, graphite larger than digital, uncropped, with the sketchbook
  photographs left as photographs. Each opens full screen from where it hangs.
- **The Listening Room.** A five-line staff of dots that becomes the sound
  field when a recording plays.
- **Between Moments.** Two journal entries, each with a motif (dots drifting
  past a train window; a twenty-second clock), a title and one line.

### Transitions

All page-level transitions are unchanged. The reel viewer and the Sketchbook
use the same shared-element pattern as the publication shelf. Essay titles
carry a view-transition name from the studio to the reader. With reduced
motion, the motifs and the sound field hold still and the viewers open
without travel.

### Personal versus generic

This is where the site gained most. The Creative page was the weakest room at
launch: twelve untitled tiles, five empty plates, three "to come" recordings
and two placeholder essays. It now shows only real things: three reels with
their actual covers and captions, four drawings, two essays transcribed word
for word. Nothing is invented: titles and dates appear only where the source
gave them, and an unnamed portrait is "Untitled".

### Discoverability

- Disclosures say what is inside ("How the guidance is shaped · 4 steps",
  "The story", "Behind the stage"), so a visitor can tell what they are
  choosing to skip.
- The homepage Expression chapter names the three rooms and links straight to
  each. The studio opens with the same three names as a small contents line.
- An essay ends with the next essay in the collection, then a way back.

### Still open

1. **The Listening Room has no recordings yet.** The whole player is built and
   was tested with a temporary tone (play, pause, seek, time, volume, track
   change, nothing fetched before play, the dots following the real analyser
   data). Until a recording is added, the room shows the programme and
   "Recordings forthcoming". It is honest, but it is now the one room without
   its real material. One recording changes that.
2. **No account-view total.** The focal number for Digital Media is wired in
   and hidden until a verified figure is supplied. Until then the chapter
   leads with its headline, which works, but the brief wanted the number.
3. **Three reels, not four.** The fourth slot waits for a choice backed by
   real Insights data.
4. **On touch screens the fan has no preview state.** A tap on a cover opens
   Instagram straight away. Scrolling still brings each cover forward in
   turn, so every cover is seen; but a visitor cannot "pick one up" before
   leaving. A first-tap-brings-forward, second-tap-opens pattern would fix
   it, at the cost of an extra tap.
5. **Digital drawings: the app.** Omi and Talia carry the date written on
   them (2026.10.23). Say which app if you want it in the caption
   ([CONTENT-CHECKLIST.md](../CONTENT-CHECKLIST.md) §3).
6. **The volume control is hidden on phones.** Phones have hardware volume;
   the slider was crowding the player. Check this feels right on a real
   device.

### Verified for the refinement

| Check                                                                     | Result |
| ------------------------------------------------------------------------- | ------ |
| `npm run build`, 9 route entries, 404 and sitemap                         | Pass   |
| Both essays and the studio return 200 with their own title and description | Pass  |
| Removed placeholder essay paths return 404                                | Pass   |
| No Instagram link on Contact, in its search description, in the footer or in structured data | Pass (description fixed during this review) |
| Covers and drawings load from the site; WebP served; no metadata in files | Pass   |
| Reel and drawing viewers: open in place, arrow keys, Escape, focus returns | Pass  |
| Audio player with a temporary tone (deleted, never committed)             | Pass   |
| No audio requested before play; one track at a time; no autoplay          | Pass   |
| Sound field driven by analyser data (17 of 28 dots moving on a test tone) | Pass   |
| Essay reader: every paragraph, progress line, next-essay link             | Pass   |
| Reduced motion: motifs and dots still, chapter content present            | Pass   |
| 375 × 812: fan centred, Sketchbook and reels as swipe rows, no overflow   | Pass   |
| Real recordings, real phones, Safari, Firefox, a screen reader            | Not tested |

---

## The launch review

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

1. _Resolved in the refinement: the page now shows only real work._
   **The Creative page is mostly frames until media arrives.** Twelve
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
- Nothing autoplays. YouTube uses `youtube-nocookie` facades. (Instagram
  embeds were later replaced by local covers that link out.)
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
3. _Resolved in the refinement._ **Placeholders are honest but visible.**
   See Creative director §1.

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
| Lightbox with real artwork                                                | Not testable until an image exists (since tested: see the refinement) |
