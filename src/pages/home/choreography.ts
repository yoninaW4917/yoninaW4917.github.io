import { useLayoutEffect, useRef, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clamp, easeInOut, lerp } from '../../lib/motion';
import type { ChapterId } from '../../content/types';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export type Enter = 'none' | 'cover' | 'iris' | 'wipe';

export type ChapterMotion = {
  enter: Enter;
  /** Scroll, in viewport-hundredths, during which the scene evolves while pinned */
  hold: number;
};

/* Pacing: long holds where a scene has something to show, short where it should simply be still. */
export const chapterMotion: Record<ChapterId, ChapterMotion> = {
  identity: { enter: 'none', hold: 35 },
  research: { enter: 'iris', hold: 110 },
  achievements: { enter: 'cover', hold: 210 },
  robotics: { enter: 'wipe', hold: 110 },
  media: { enter: 'cover', hold: 90 },
  expression: { enter: 'iris', hold: 90 },
  contact: { enter: 'cover', hold: 0 },
};

export const leadOf = (enter: Enter) => (enter === 'iris' || enter === 'wipe' ? 100 : 0);

/** Everything a scene needs to build its pinned evolution. */
export type HoldContext = {
  section: HTMLElement;
  stage: HTMLElement;
  inner: HTMLElement;
  /** Scrubbed timeline that spans this scene's hold */
  timeline: gsap.core.Timeline;
  holdPx: () => number;
};

export type HoldBuilder = (ctx: HoldContext) => void | (() => void);
export type IntroBuilder = (scope: HTMLElement) => void;

type Options = {
  rootRef: RefObject<HTMLElement | null>;
  datumRef: RefObject<HTMLElement | null>;
  order: ChapterId[];
  holdBuilders: Partial<Record<ChapterId, HoldBuilder>>;
  intro?: IntroBuilder;
  onActive: (index: number) => void;
};

const vh = () => window.innerHeight;

/*
  The choreography engine. It builds, for every chapter boundary, one scrubbed
  reveal (cover / iris / wipe) with selective snapping that only resolves a
  half-finished transition once the visitor stops scrolling. It also builds one
  scrubbed timeline per scene for its pinned evolution, and moves the datum
  between the anchors each scene declares.

  Built inside gsap.matchMedia so that prefers-reduced-motion tears all of it
  down and leaves the plain, stacked document.
*/
export function useChapterChoreography({ rootRef, datumRef, order, holdBuilders, intro, onActive }: Options) {
  const onActiveRef = useRef(onActive);
  onActiveRef.current = onActive;

  useLayoutEffect(() => {
    const report = (i: number) => onActiveRef.current(i);
    const root = rootRef.current;
    const datum = datumRef.current;
    if (!root || !datum) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const setUnit = () => root.style.setProperty('--u', `${vh() / 100}px`);
      setUnit();
      root.dataset.choreo = '';
      ScrollTrigger.addEventListener('refreshInit', setUnit);

      const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter]'));
      const stages = sections.map((s) => s.querySelector<HTMLElement>('[data-stage]')!);
      const inners = sections.map((s) => s.querySelector<HTMLElement>('[data-inner]')!);
      const anchors = sections.map((s) => s.querySelector<HTMLElement>('[data-datum-anchor]'));
      const entries: (ScrollTrigger | null)[] = [null];
      const cleanups: (() => void)[] = [];

      const anchorCenter = (i: number) => {
        const a = anchors[i];
        if (!a) return { x: innerWidth / 2, y: innerHeight / 2, w: 0, h: 0 };
        const r = a.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
      };

      /* ——— Reveals between chapters ——————————————————————————————— */
      sections.forEach((section, i) => {
        if (i === 0) return;
        const enter = (section.dataset.enter as Enter) ?? 'cover';
        const stage = stages[i];
        const inner = inners[i];
        const prevInner = inners[i - 1];
        const tl = gsap.timeline({ defaults: { ease: 'none' } });

        if (enter === 'cover') {
          tl.fromTo(prevInner, { yPercent: 0, scale: 1, opacity: 1 }, { yPercent: -7, scale: 0.93, opacity: 0.25, ease: 'power1.in' }, 0);
          tl.fromTo(inner, { yPercent: 14 }, { yPercent: 0, ease: 'power2.out' }, 0);
        }

        let applyIris: ((p: number) => void) | null = null;
        if (enter === 'iris') {
          /*
            The iris opens from wherever the datum is when the reveal begins,
            measured live, because a scene's datum may have moved during its hold.
          */
          let origin: { x: number; y: number } | null = null;
          let lastP = 0;
          applyIris = (p: number) => {
            // Measure at the moment the reveal starts (not at refresh time, when
            // fonts or the opening sequence may still be settling).
            if (p <= 0 || !origin || lastP <= 0) {
              const c = anchorCenter(i - 1);
              origin = { x: c.x, y: c.y };
            }
            lastP = p;
            const dx = Math.max(origin.x, innerWidth - origin.x);
            const dy = Math.max(origin.y, innerHeight - origin.y);
            const r = (Math.hypot(dx, dy) + 2) * p * p;
            stage.style.clipPath = p >= 1 ? 'none' : `circle(${r.toFixed(1)}px at ${origin.x.toFixed(1)}px ${origin.y.toFixed(1)}px)`;
          };
          applyIris(0);
          tl.fromTo(inner, { scale: 1.1 }, { scale: 1, ease: 'power2.out' }, 0);
          tl.fromTo(prevInner, { scale: 1, opacity: 1 }, { scale: 0.96, opacity: 0.5 }, 0);
        }

        if (enter === 'wipe') {
          const edge = stage.querySelector<HTMLElement>('[data-wipe-edge]');
          tl.fromTo(stage, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, 0);
          if (edge) tl.fromTo(edge, { x: () => stage.clientWidth }, { x: 0, ease: 'power2.inOut' }, 0);
          tl.fromTo(prevInner, { xPercent: 0, opacity: 1 }, { xPercent: -12, opacity: 0.35, ease: 'power2.inOut' }, 0);
          tl.fromTo(inner, { xPercent: 10 }, { xPercent: 0, ease: 'power2.inOut' }, 0);
          if (edge) tl.to(edge, { opacity: 0, duration: 0.08 }, 0.92);
        }

        const st = ScrollTrigger.create({
          trigger: section,
          start: enter === 'cover' ? 'top bottom' : 'top top',
          end: enter === 'cover' ? 'top top' : () => `+=${vh()}`,
          animation: tl,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: applyIris ? (self) => applyIris!(self.progress) : undefined,
          onRefresh: applyIris ? (self) => applyIris!(self.progress) : undefined,
        });
        applyIris?.(st.progress);
        entries.push(st);
      });

      /* ——— Scene evolutions while pinned —————————————————————————— */
      sections.forEach((section, i) => {
        const id = order[i];
        const build = holdBuilders[id];
        if (!build) return;
        const enter = (section.dataset.enter as Enter) ?? 'cover';
        const lead = leadOf(enter);
        const hold = Number(section.style.getPropertyValue('--hold')) || 0;
        const holdPx = () => (vh() * Math.max(hold, 30)) / 100;
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        const cleanup = build({ section, stage: stages[i], inner: inners[i], timeline: tl, holdPx });
        if (cleanup) cleanups.push(cleanup);
        // A staggered tween only renders its first target at time 0, so the rest
        // would sit in their finished state until the playhead reached them.
        // Sweep to the end and back to the current point so every target holds
        // the state that matches the scroll position.
        const settleTargets = () => {
          const p = tl.progress();
          tl.progress(1, true).progress(p, true);
        };
        settleTargets();
        // Scenes with no hold (the last) evolve over the final stretch of scroll instead.
        const start = hold > 0 ? () => `top+=${(vh() * lead) / 100} top` : () => `top+=${(vh() * lead) / 100} bottom`;
        const end = hold > 0 ? () => `+=${holdPx()}` : () => `+=${vh() * 0.8}`;
        ScrollTrigger.create({
          trigger: section,
          start,
          end,
          animation: tl,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefresh: settleTargets,
        });
      });

      /* ——— The travelling datum ——————————————————————————————————— */
      let active = -1;
      const setX = gsap.quickSetter(datum, 'x', 'px');
      const setY = gsap.quickSetter(datum, 'y', 'px');
      const setScaleX = gsap.quickSetter(datum, 'scaleX');
      const setScaleY = gsap.quickSetter(datum, 'scaleY');

      const tick = () => {
        let from = 0;
        let to = -1;
        let t = 0;
        for (let i = 1; i < entries.length; i++) {
          const p = entries[i]!.progress;
          if (p >= 1) from = i;
          else if (p > 0) {
            to = i;
            t = p;
            break;
          } else break;
        }
        const a = anchorCenter(from);
        let x = a.x;
        let y = a.y;
        let w = a.w;
        let h = a.h;
        if (to !== -1) {
          const b = anchorCenter(to);
          const e = easeInOut(clamp(t));
          x = lerp(a.x, b.x, e);
          y = lerp(a.y, b.y, e);
          w = lerp(a.w, b.w, e);
          h = lerp(a.h, b.h, e);
          // A gentle arc, perpendicular to the direction of travel
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const bow = Math.sin(Math.PI * e) * Math.min(90, dist * 0.18);
          x += (-dy / dist) * bow;
          y += (dx / dist) * bow;
        }
        setX(x);
        setY(y);
        setScaleX(w / 100);
        setScaleY(h / 100);

        const now = to !== -1 && t > 0.5 ? to : from;
        if (now !== active) {
          active = now;
          report(now);
        }
      };
      gsap.ticker.add(tick);

      /* ——— Selective snapping ——————————————————————————————————————
         Never during a gesture, never during a hold. Only when the visitor
         stops inside a reveal does it settle, in the direction of travel. */
      let settleTimer = 0;
      let lastY = window.scrollY;
      let direction = 1;
      const settle = () => {
        // Dev-only: lets visual tests hold a reveal half-finished.
        if (import.meta.env.DEV && (window as { __holdReveals?: boolean }).__holdReveals) return;
        for (let i = 1; i < entries.length; i++) {
          const st = entries[i]!;
          const p = st.progress;
          if (p <= 0.002 || p >= 0.998) continue;
          const forward = direction > 0 ? p > 0.25 : p > 0.75;
          const target = forward ? st.end : st.start;
          if (Math.abs(target - window.scrollY) > 2) window.scrollTo({ top: target, behavior: 'smooth' });
          return;
        }
      };
      const onScroll = () => {
        const y = window.scrollY;
        if (y !== lastY) direction = y > lastY ? 1 : -1;
        lastY = y;
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(settle, 180);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => {
        window.clearTimeout(settleTimer);
        window.removeEventListener('scroll', onScroll);
      });

      /* ——— Opening sequence ———————————————————————————————————————— */
      if (intro && window.scrollY < vh() * 0.5) intro(sections[0]);

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener('load', refresh);

      return () => {
        gsap.ticker.remove(tick);
        window.removeEventListener('load', refresh);
        ScrollTrigger.removeEventListener('refreshInit', setUnit);
        cleanups.forEach((c) => c());
        delete root.dataset.choreo;
        root.style.removeProperty('--u');
      };
    });

    // Reduced motion: report the active chapter from plain scroll position.
    // The band sits inside the header, so its colours always match the room
    // directly beneath it.
    mm.add('(prefers-reduced-motion: reduce)', () => {
      const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter]'));
      const io = new IntersectionObserver(
        (items) => {
          items.forEach((it) => {
            if (it.isIntersecting) report(sections.indexOf(it.target as HTMLElement));
          });
        },
        { rootMargin: '-3% 0px -96% 0px' },
      );
      sections.forEach((s) => io.observe(s));
      return () => io.disconnect();
    });

    return () => mm.revert();
  }, [rootRef, datumRef, order, holdBuilders, intro]);
}

/** Scroll to a chapter's settled frame. */
export function goToChapter(id: string) {
  const marker = document.getElementById(id);
  if (!marker) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = marker.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  window.history.replaceState(window.history.state, '', `#${id}`);
  const section = marker.closest<HTMLElement>('[data-chapter]');
  section?.focus({ preventScroll: true });
}
