import { useEffect, type RefObject } from 'react';
import type { ThemeName } from '../content/types';
import { useTheme } from './theme';

/*
  For pages made of several atmospheres (Creative): whichever themed section
  sits under the header sets the theme, so the header and the overscroll
  colour change with the room you are in.
*/
export function useSectionThemes(container: RefObject<HTMLElement | null>, fallback: ThemeName) {
  const { setTheme } = useTheme();
  useEffect(() => {
    const root = container.current;
    if (!root) return;
    setTheme(fallback);
    const sections = [...root.querySelectorAll<HTMLElement>('[data-theme]')];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setTheme((entry.target as HTMLElement).dataset.theme as ThemeName);
        }
      },
      // A thin band just under the header
      { rootMargin: '-60px 0px -92% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [container, fallback, setTheme]);
}
