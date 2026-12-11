# Interaction architecture

How a visitor moves through the site, and why. Read this before adding a page,
a link between pages, or a new kind of transition.

## Two layers

**The tour (the homepage).** Seven chapters, scrolled in order. It is complete
on its own: someone who never leaves it still learns who Yonina is and ends at
Contact. Scrolling always continues the tour.

**The exhibitions.** One detailed page per chapter, each a parallel
destination, not a step in a sequence:

| Chapter                    | Exhibition      | Theme     |
| -------------------------- | --------------- | --------- |
| 01 Identity                | the tour itself | paper     |
| 02 Health Research         | `/research`     | clinic    |
| 03 Achievements            | `/achievements` | archive   |
| 04 Robotics & Engineering  | `/robotics`     | blueprint |
| 05 UGC & Digital Media     | `/media`        | screen    |
| 06 Drawing, Piano & Writing| `/creative`     | umber     |
| 07 Contact                 | `/contact`      | paper     |

Entering an exhibition is a deliberate choice, made from its chapter's single
"Explore …" link or from the Index. Every exhibition is the child of exactly
one chapter, so "back" always has one meaning. (Until this refinement, Digital
Media and the studio shared `/creative`; `/creative#content` now redirects to
`/media`.)

## Three ways to move, ranked

1. **Scroll** continues whatever you are in: the tour on the homepage, the
   exhibition on a page.
2. **Return to the tour** is the primary way out of every exhibition: at the
   top ("← Chapter 04") and at the end ("Return to the tour"). It brings the
   visitor back to the chapter they came from, at the scroll position they
   left. A visitor who arrived directly from an external link has no position
   to return to, so they land at the start of that exhibition's chapter.
3. **The Index** (header, top right, on every page) is the map: every chapter
   and its exhibition, where you are, and which exhibitions you have already
   opened this visit. It is how you go anywhere else directly.

"Next room" survives only as a small, optional suggestion at the end of an
exhibition, never as the largest thing on the screen.

## Where am I?

- **Homepage:** the chapter rail (desktop) or the counter (phones) names the
  chapter in view.
- **Exhibition:** the header shows its chapter number and name; the hero's
  kicker repeats it beside the datum.
- **Index:** a dot per exhibition, in the site's own datum language. The
  vermilion dot is where you are; a filled dot is an exhibition you have
  visited this session; an open ring is one you have not. A legend and
  screen-reader text say the same in words.

## How returning works

Links into an exhibition from the homepage carry the chapter they were
followed from (`location.state.fromChapter`). "Return to the tour" checks it:

- came from that chapter of the homepage → `history.back()`, so the browser
  restores the exact scroll position (React Router's `ScrollRestoration`),
  and Forward still works;
- anything else (direct entry, a refresh after arriving from elsewhere, or
  arriving from another exhibition) → a normal link to `/#<chapter>`, which
  lands on that chapter's settled frame.

The state lives in the browser's own history entry, so it survives refreshes
and needs no storage. "Visited" lives in `sessionStorage` and is forgotten
when the tab closes. Both fail safe: with neither, every link still goes
somewhere sensible.

## Transitions say which way you moved

| Movement                         | What the visitor sees                                    |
| -------------------------------- | -------------------------------------------------------- |
| Chapter to chapter (scroll)      | The existing cover, iris and wipe reveals                |
| Entering an exhibition           | The chapter's kicker and datum carry over; the page rises in from slightly below and smaller, as if stepping closer |
| Returning to the tour            | The reverse: the page sinks back and the chapter resolves into place |
| Exhibition to exhibition (Index) | A short lateral cross-fade: same depth, different room   |

All of them are view transitions that start immediately and never block input.
With reduced motion they are skipped entirely.

## Consistent interaction rules

- One verb per action. Entering an exhibition is always "Explore …";
  returning is always "Return to the tour" or "← Chapter NN".
- Links that leave the site carry ↗ and open in a new tab. Links inside it
  carry → or ←.
- Anything that opens over the page (Index, viewers, the full-screen drawing,
  the publication panel) is a dialog: focus moves in, Escape closes, focus
  returns to what opened it.
- Hover previews have a touch equivalent: on a touch screen, the first tap on
  a reel cover brings it forward, and a second tap opens it.
- Secondary detail sits behind a disclosure whose toggle is the datum.
- After a page change, focus moves to the new page's content, or on the
  homepage to the chapter in view, so keyboard and screen-reader users start
  where they now are.
- The homepage teaches its own two modes: the opening contents row reads
  "Scroll, or jump to", and the last chapter offers "All exhibitions" beside
  "Back to the beginning".
