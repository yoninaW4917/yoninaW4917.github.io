import { useSyncExternalStore } from 'react';

/*
  Motion system. One entrance curve (expo-out), one scene curve (in-out),
  three durations. GSAP and CSS read the same values.
*/
export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  gsapOut: 'expo.out',
  gsapInOut: 'power3.inOut',
};

export const duration = { micro: 0.18, reveal: 0.42, scene: 0.76 };

const QUERY = '(prefers-reduced-motion: reduce)';

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(QUERY).matches;

/** Live reduced-motion preference. */
export const useReducedMotion = () => useSyncExternalStore(subscribe, prefersReducedMotion, () => false);

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Matches --ease-in-out closely enough for scroll-linked interpolation. */
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
