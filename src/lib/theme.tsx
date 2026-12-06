import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { ThemeName } from '../content/types';

/*
  The current atmosphere. Pages (or the active homepage chapter) set it; the
  header and the document background follow, so chrome never clashes with the
  room it sits in.
*/

type ThemeCtx = { theme: ThemeName; setTheme: (t: ThemeName) => void };

const Ctx = createContext<ThemeCtx>({ theme: 'paper', setTheme: () => {} });

const bgVar: Record<ThemeName, string> = {
  paper: 'var(--paper)',
  clinic: 'var(--clinic)',
  archive: 'var(--archive)',
  blueprint: 'var(--blueprint)',
  screen: 'var(--screen)',
  umber: 'var(--umber)',
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>('paper');

  useEffect(() => {
    document.body.style.backgroundColor = bgVar[theme];
    const meta = document.querySelector('meta[name="theme-color"]');
    const color = getComputedStyle(document.documentElement).getPropertyValue(`--${theme}`).trim();
    if (meta && color) meta.setAttribute('content', color);
  }, [theme]);

  return <Ctx.Provider value={{ theme, setTheme }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);

/** Declare the atmosphere of a page. */
export function usePageTheme(theme: ThemeName) {
  const { setTheme } = useTheme();
  useEffect(() => setTheme(theme), [theme, setTheme]);
}
