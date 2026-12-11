import { useEffect, useSyncExternalStore, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router';
import type { ChapterId } from '../content/types';

/*
  The visitor's journey between the tour (the homepage) and the exhibitions.
  See docs/interaction-architecture.md.

  - `fromChapter` rides on the history entry of an exhibition entered from the
    homepage, so "Return to the tour" can step back to the exact place.
  - `visited` remembers which exhibitions were opened this session.
  - `markNav` labels the next page change so its transition can show which
    way the visitor moved: deeper, back out, or across.
*/

export type JourneyState = { fromChapter?: ChapterId; from?: string };
export type NavKind = 'enter' | 'return' | 'across';

/* ——— Direction of the next page change ——————————————————————————— */
let navTimer = 0;
export function markNav(kind: NavKind) {
  const root = document.documentElement;
  root.dataset.nav = kind;
  window.clearTimeout(navTimer);
  navTimer = window.setTimeout(() => delete root.dataset.nav, 1100);
}

const modified = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

/* ——— The chapter in view on the homepage ——————————————————————————— */
let activeChapter: ChapterId | null = null;
const activeListeners = new Set<() => void>();
export function setActiveChapter(id: ChapterId | null) {
  if (id === activeChapter) return;
  activeChapter = id;
  activeListeners.forEach((l) => l());
}
export function useActiveChapter() {
  return useSyncExternalStore(
    (l) => {
      activeListeners.add(l);
      return () => activeListeners.delete(l);
    },
    () => activeChapter,
    () => null,
  );
}

/**
  The homepage chapter at the middle of the screen, read from the chapters'
  anchors rather than by hit-testing, so it is right even before the pinned
  scenes have painted (just after the scroll position is restored).
*/
export function chapterInView(): HTMLElement | null {
  let found: HTMLElement | null = null;
  document.querySelectorAll<HTMLElement>('[data-chapter]').forEach((section) => {
    const marker = document.getElementById(section.dataset.chapter!);
    if (marker && marker.getBoundingClientRect().top <= innerHeight / 2) found = section;
  });
  return found;
}

/* ——— Exhibitions visited this session ——————————————————————————————— */
const KEY = 'yw:visited';
const visitedListeners = new Set<() => void>();
let visitedCache: string | null = null;
const readVisited = () => {
  if (visitedCache === null) {
    try {
      visitedCache = sessionStorage.getItem(KEY) ?? '';
    } catch {
      visitedCache = '';
    }
  }
  return visitedCache;
};
export function markVisited(id: ChapterId) {
  const list = readVisited().split(',').filter(Boolean);
  if (list.includes(id)) return;
  visitedCache = [...list, id].join(',');
  try {
    sessionStorage.setItem(KEY, visitedCache);
  } catch {
    /* private mode: remember for this page only */
  }
  visitedListeners.forEach((l) => l());
}
export function useVisited(): ReadonlySet<string> {
  const raw = useSyncExternalStore(
    (l) => {
      visitedListeners.add(l);
      return () => visitedListeners.delete(l);
    },
    readVisited,
    () => '',
  );
  return new Set(raw.split(',').filter(Boolean));
}
/** Call once in each exhibition. */
export function useMarkVisited(id: ChapterId) {
  useEffect(() => markVisited(id), [id]);
}

/* ——— Entering and returning ———————————————————————————————————————— */

/** Props for a link from a homepage chapter into its exhibition. */
export function enterProps(chapter: ChapterId) {
  return {
    viewTransition: true,
    state: { fromChapter: chapter } satisfies JourneyState,
    onClick: (e: MouseEvent) => {
      if (!modified(e)) markNav('enter');
    },
  } as const;
}

/** Props for a link between exhibitions (same depth, another room). */
export function acrossProps() {
  return {
    viewTransition: true,
    onClick: (e: MouseEvent) => {
      if (!modified(e)) markNav('across');
    },
  } as const;
}

const cameFrom = (match: (s: JourneyState) => boolean) => {
  const st = window.history.state as { usr?: JourneyState; idx?: number } | null;
  return !!st?.usr && match(st.usr) && (st.idx ?? 0) > 0;
};

/*
  "Return to the tour". If this exhibition was entered from that chapter of
  the homepage, step back in history: the browser restores the exact scroll
  position and Forward still works. Otherwise (a direct visit, or arrival from
  another exhibition) link to the chapter, which lands on its settled frame.
*/
export function useReturnToTour(chapter: ChapterId) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const resumes = (state as JourneyState | null)?.fromChapter === chapter;
  return {
    /** True when returning lands where the visitor left off */
    resumes,
    props: {
      to: `/#${chapter}`,
      viewTransition: true,
      onClick: (e: MouseEvent) => {
        if (modified(e)) return;
        markNav('return');
        if (cameFrom((s) => s.fromChapter === chapter)) {
          e.preventDefault();
          navigate(-1);
        }
      },
    },
  };
}

/*
  The same idea one level down: a link from a page (`from`) into one of its
  pieces, and the piece's way back up, which steps back in history when it
  can so the visitor lands where they were on the page.
*/
export function downState(from: string): JourneyState {
  return { from };
}

export function useReturnTo(to: string, from: string) {
  const navigate = useNavigate();
  return {
    to,
    viewTransition: true,
    onClick: (e: MouseEvent) => {
      if (modified(e)) return;
      markNav('return');
      if (cameFrom((s) => s.from === from)) {
        e.preventDefault();
        navigate(-1);
      }
    },
  } as const;
}
