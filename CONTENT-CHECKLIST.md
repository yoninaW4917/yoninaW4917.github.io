# Content checklist

What the site still needs from Yonina, in priority order. Nothing below is
broken on the live site: every gap renders as a quiet placeholder or is
hidden. But each one is either a fact to confirm or a piece of work to add.

Tick items off as you go. File paths are relative to the repository root.

---

## 1. Facts to confirm before sharing the site widely

These appear on the site now, drawn from the résumé. They could not be matched
to an official public source, so please check the exact wording.

- [ ] **Entente Academic Spirit Award: awarding body.** The archive currently
      reads _"Awarding body to be confirmed"_. Name the organisation (it may be
      the RTO/ERO District 15 Academic Spirit Award), or say how you would
      like it described.
      → `src/content/achievements.ts`, id `entente-academic-spirit`, field `issuer`
- [ ] **Dean's Merit Scholarship (U of T):** confirm the exact name on your
      offer letter (for example "Dean's Merit Scholarship" vs. a named
      Engineering award). → id `uoft-deans-merit`
- [ ] **Rotary Education Award:** which club (Rotary Club of Oakville,
      Oakville Trafalgar, Oakville West…)? → id `rotary-education`
- [ ] **Oakville Optimist Award:** confirm the club's name and the award's
      title. → id `oakville-optimist`
- [ ] **NCWIT:** confirm "National Winner (Ontario)" for 2026 and "Ontario
      Affiliate Winner" for 2025 match NCWIT's wording. → ids `ncwit-national-2026`,
      `ncwit-affiliate-2025`

When an entry is confirmed, delete its `unverified: true` line.

Also worth a second look, since they are figures a reader may quote:

- [ ] Piano hours: "about five hours most weeks" and "more than seventy hours
      a year" (Credit Valley Hospital). Five hours most weeks implies well over
      seventy; confirm both numbers. → `src/content/piano.ts`, `pianoNote`, and
      `achievements.ts`, the Credit Valley entry
- [ ] HealthHubUs impact: **500+ user sessions** and **700+ TEDx views**
      (`src/content/research.ts`, `healthHubUs.impact` and `speaking.summary`).
- [ ] Forum views on the scouting guide (**740+**) and handbook (**440+**),
      stamped "as of December 2026". Update the number and date occasionally.
      → `src/content/robotics.ts`, `documents`
- [ ] Team results on `/robotics`: **3× World Championship qualifier
      (2023–25)**, **2× Ontario division finalist (2024–25)**, **2nd worldwide in
      trap notes scored (2024)**. Cross-check against The Blue Alliance.
      → `src/content/robotics.ts`, `teamResults`
- [ ] Both ChatGPT tools (MediQuery and NeuroRisk) still open publicly.
      → `src/content/research.ts`, `tools`

## 2. Dates that are missing

- [ ] **TEDx talk dates.** Both talks show no date. Add the date each was
      given (`'2024-05'` or `'2024-05-17'`). → `src/content/research.ts`,
      `talks[].date`

## 3. Media to add

Every slot below is invisible on the live site until its file exists, so none
of this is urgent. Formats: [public/media/README.md](public/media/README.md).

### UGC & Digital Media

| Item | File | Where to set it | Purpose |
| ---- | ---- | --------------- | ------- |
| [ ] **Account view total** (exact, from Instagram Insights → Account → Views, "all time" or the longest range offered) | none | `src/content/reels.ts` → `accountViews.value` and `asOf` (`'2026-12'`) | The large number on the homepage chapter and the exhibition. Hidden while `null`. Do not use the sum of the featured reels. |
| [ ] **Your own export of reel DWZCiUljSRx** (its licensed music does not play in Instagram embeds) | `public/media/reels/DWZCiUljSRx.mp4`, H.264, vertical, ≤ 15 MB | `src/content/reels.ts` → `video` on that entry | Lets it play on the site like the other two. Until then it shows its cover and "Watch on Instagram". Optional for the other reels. |
| [ ] **Fourth featured reel**: your pick | `public/media/reels/<shortcode>.webp`, 640 × 1136, WebP | `src/content/reels.ts` → add an entry to `featuredReels` | Completes the four-cover exhibition. The three you chose are in place. |
| [ ] **Context for each reel** (optional): the brand or campaign it was made for, what you did (concept, filming, editing…), and its views with the month you read them | none | `src/content/reels.ts` → `context` on each entry | Shown in the reel viewer on `/media`, one line each, only for the fields you set. Leave out anything you cannot confirm. |
| [ ] **When you made UGC**: the years, if you would like them shown | none | `src/pages/media/MediaPage.tsx` → the hero facts | The page currently shows only the dates of the selected pieces (Feb – May 2026). |

The three covers already in place were taken from Instagram's public cover
images for those posts (DVPo5lUjFCO, DWZCiUljSRx, DYSyGdkPsde). If you prefer a
different still for any of them, replace the WebP with the same filename.

Earlier reels no longer on the site (kept here so they are easy to bring back):
DZlOia_P7UZ, DZWOpgNsIFD, DZBsMi8s2yv, DY_NlQ0s0yn, DYYX145MnaX, DYDbMUpPybK,
DX7oyZSv0LN, DXngOXYDOpq, DXeXdyIjlLe.

### The Listening Room: 3 recordings

Until at least one file exists, the room shows the milestones and a short
repertoire list headed "Repertoire · recordings to come". No player controls
are shown.

| Item | File | Where to set it |
| ---- | ---- | --------------- |
| [ ] Chopin, Ballade No. 1 in G minor, Op. 23 | `public/media/piano/chopin-ballade-no-1.mp3` | `src/content/piano.ts` → that track's `src` |
| [ ] Rachmaninoff, Prelude in C-sharp minor, Op. 3 No. 2 | `public/media/piano/rachmaninoff-prelude-c-sharp-minor.mp3` | same |
| [ ] Debussy, Clair de lune (Suite bergamasque) | `public/media/piano/debussy-clair-de-lune.mp3` | same |

MP3 at 192–256 kbps (or AAC `.m4a`), under 15 MB each, your own performance
only. Each `src` line is already written as a comment beside `null`: replace
`null` with the path. Nothing downloads until a visitor presses play.

### The Sketchbook: confirm what is written on the works

All four drawings are on the site, optimised and with metadata removed.

- [ ] **Levi Ackerman**: the date reads **2025.06.21**. The last digit of the
      year is hand-written and slightly ambiguous; confirm it is 2025.
      → `src/content/artwork.ts`, id `levi-ackerman`, `date`
- [ ] **The bandaged portrait** carries no title or date, so it is shown as
      **Untitled**, with no date. Give it a title or a date if it has one.
      → id `untitled-portrait`
- [ ] **Omi** and **Talia**: both dated 2026.10.23 on the drawing; medium shown
      as "Digital". Name the app if you would like it shown.
- [ ] Alt text for all four describes what is drawn. Read it once.

### Robotics documents

- [ ] Cover image for the **Scouting & Strategy Guide** and the
      **Student Handbook** (a page render works). Without one the site draws a
      technical-drawing cover.
- [ ] Optional PDF export of each, so readers without Google access can read
      them.
- [ ] Fuller **contents list for the scouting guide**: it currently lists two
      sections. Copy the guide's real table of contents.

→ `public/media/scouting/`, then `src/content/robotics.ts`, `documents`
(`cover`, `pdf`, `contents`).

### Scouting data (optional)

- [ ] If you want a real chart on `/robotics`, add a small anonymised dataset
      from one event. Format: README → "Robotics data". Until then the
      section is hidden.

## 4. Writing: Between Moments

- [x] **Somewhere between.** and **20 Seconds** are transcribed from your
      screenshots into `src/content/essays/`. Every word, capital and line
      break was checked against the originals. Nothing was unreadable; the
      passage hidden behind the Notes toolbar in the first screenshot ("Any
      one of these decisions might have been enough.") was recovered from the
      second.
- [ ] **Somewhere between.** is dated **17 October 2026**: the Instagram story
      showed "October 17" with no year, which Instagram does for the current
      year. Confirm. → `src/content/writing.ts`
- [ ] **20 Seconds** has no date. Add one if you want it shown.
- [ ] The excerpt on each preview is a line quoted from the essay. Swap it for
      another line if you prefer. → `writing.ts`, `excerpt`
- [ ] **Seventeen Months of Waiting** links out to HealthHubUs. To host the
      text here, save it as `src/content/essays/seventeen-months-of-waiting.md`.

To add an essay later: one Markdown file in `src/content/essays/` plus one entry
in `src/content/writing.ts`. The reader, the static page and the sitemap
follow automatically.

## 5. Résumé

- [ ] Export a **web-safe PDF** (no phone number, no home address) to
      `public/resume/yonina-wu-resume.pdf` and set `resume.available: true` in
      `src/content/profile.ts`. Until then, résumé links open an email request.

## 6. Copy to read in your own voice

These lines were written for the site from the résumé and public sources.
They are accurate to those sources, but they speak for you. Read each aloud
and change anything that doesn't sound like you.

- [ ] The homepage statement: _"I build tools for decisions made with
      incomplete information…"_ → `profile.ts`, `statement`
- [ ] The six homepage credentials → `profile.ts`, `credentials`
- [ ] The short page ledes, one line each:
      Research → `research.ts`, `researchIntro.lede`;
      Robotics (_"Four seasons on FRC Team 5409…"_) → `robotics.ts`, `robotics.lede`;
      Achievements (_"Team results are marked…"_) → `src/pages/achievements/AchievementsPage.tsx`
- [ ] HealthHubUs description → `research.ts`
- [ ] The disclaimer under the AI tools (_"…They are not a diagnosis."_)
      → `src/pages/research/ResearchPage.tsx`
- [ ] The seven scouting-cycle station descriptions → `robotics.ts`, `workflow`
- [ ] The Creative headline: _"Drawings, piano and essays"_ (homepage chapter,
      `src/pages/home/scenes/ExpressionScene.tsx`, and
      `src/pages/creative/CreativePage.tsx`)
- [ ] The UGC line, on the homepage and `/media`: _"Short-form videos I made
      as a User-Generated Content (UGC) creator, published on Instagram."_ → `reels.ts`,
      `contentPractice.summary`. It is in the past tense because this is
      previous work.
- [ ] The Polypass line under the reels → `reels.ts`, `contentPractice.also`
- [ ] The Sketchbook intro: _"Graphite drawings from my sketchbook, and
      digital sketches."_ (`CreativePage.tsx`), _"My two sole-authored reviews…"_ (`ResearchPage.tsx`),
      _"My writing for the team…"_ (`RoboticsPage.tsx`)
- [ ] The Credit Valley Hospital line in the Listening Room → `piano.ts`, `pianoNote`
- [ ] The alt text on the four drawings: it describes what each shows, in
      words a screen-reader user hears → `artwork.ts`, `image.alt`
- [ ] Narratives on the featured achievements (debate team, robotics, NCWIT,
      hospital piano), shown in full under "Leadership & service" → `achievements.ts`, `narrative`
- [ ] The Contact lede → `src/pages/contact/ContactPage.tsx`

## 7. Optional, later

- [ ] A portrait. The design works without one; if you add one, the Identity
      chapter is the place.
- [ ] A custom domain (Settings → Pages → Custom domain), then update
      `siteUrl` in `src/content/seo.ts` and the URLs in `index.html` and
      `public/robots.txt`.
- [ ] Regenerate `public/og-image.png` if the name line or role changes.

## Privacy, already handled

- Only **yonina0828@gmail.com** is public. The phone number and the legal name
  on the résumé do not appear anywhere on the site, its metadata or its
  citations.
- The raw résumé is not in the repository.
- @yoninawu.exe is presented as creative work, not as a way to reach you: it
  appears only in the UGC & Digital Media chapter and on `/media`, never on Contact, in
  the footer or in the site's structured data.
- Reel covers and drawings are served from this site, re-encoded so they
  carry no camera or location metadata. A reel's official Instagram embed
  loads only when a visitor opens that reel; nothing is downloaded from
  Instagram.
- YouTube loads nothing until a visitor opens a talk. Piano recordings load
  only when a visitor presses play.
- The raw screenshots and photographs you supplied live in `intake/`, which
  is ignored by Git and never published.
