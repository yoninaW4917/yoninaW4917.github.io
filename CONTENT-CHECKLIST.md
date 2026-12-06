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
      seventy; confirm both numbers. → `src/content/piano.ts`, `pianoIntro`, and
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

Formats and sizes: [public/media/README.md](public/media/README.md).

### Digital media: 12 reels

The reel grid shows each reel as a numbered tile with its date. Each needs:

- [ ] a still frame, `public/media/reels/<shortcode>.jpg` (9:16)
- [ ] a short title
- [ ] alt text describing the frame

→ `src/content/reels.ts`. Shortcodes: DZlOia_P7UZ, DZWOpgNsIFD, DZBsMi8s2yv,
DY_NlQ0s0yn, DYYX145MnaX, DYSyGdkPsde, DYDbMUpPybK, DX7oyZSv0LN, DXngOXYDOpq,
DXeXdyIjlLe, DWZCiUljSRx, DVPo5lUjFCO.

Optionally, choose fewer: six strong reels read better than twelve untitled
ones. Remove the rest from the list.

### Piano: 3 recordings

Currently "Audio recording to come" / "Performance video to come".

- [ ] Recording I: file, piece title, composer, where/when it was played
- [ ] Recording II: same
- [ ] Performance video: file (or a YouTube link), title, context

→ `public/media/piano/`, then `src/content/piano.ts`, `recordings`.
Audio as `.mp3`/`.m4a`; video as H.264 `.mp4`. Nothing autoplays.

### Drawing: 5 plates

The exhibition shows five empty, labelled frames.

- [ ] For each work: image, title, year, medium, size (optional), one-line note
      and alt text

→ `public/media/artwork/`, then `src/content/artwork.ts`. Plates become
clickable (with a full-screen lightbox) once an image is set. Remove unused
plates rather than leaving empty frames.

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

## 4. Writing

- [ ] **"Seventeen Months of Waiting"** links out to HealthHubUs. To host the
      full text here instead, paste it into `body` (one string per paragraph).
- [ ] **Two placeholder pieces** ("A reflection", "A short piece of fiction")
      are listed as "to come" and have no page. Replace them with real pieces,
      or delete both entries.

→ `src/content/writing.ts`. Remove `placeholder: true` once a piece is real.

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
- [ ] Research motivation and HealthHubUs description → `research.ts`
- [ ] The disclaimer under the AI tools (_"…They are not a diagnosis."_)
      → `src/pages/research/ResearchPage.tsx`
- [ ] Robotics intro and the seven workflow-station descriptions → `robotics.ts`
- [ ] The Creative page lede (_"Different instruments for the same habit…"_)
      → `src/pages/creative/CreativePage.tsx`
- [ ] The content-practice and Polypass paragraphs → `reels.ts`
- [ ] Piano introduction (Credit Valley Hospital) → `piano.ts`
- [ ] Narratives on the featured achievements (debate team, robotics, NCWIT,
      hospital piano) → `achievements.ts`, `narrative`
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
- Instagram and YouTube load nothing until a visitor opens a reel or a talk.
