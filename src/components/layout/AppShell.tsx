import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { ThemeProvider } from '../../lib/theme';
import { SiteHeader } from './SiteHeader';
import { IndexOverlay } from './IndexOverlay';
import { IndexControl } from './indexControl';
import { chapterInView } from '../../lib/journey';

/*
  After a page change, put focus where the visitor now is, so keyboard and
  screen-reader users start from the new page rather than from a link that no
  longer exists: the page's content, or, back on the homepage, the chapter in
  view (each chapter is labelled by its heading). Runs after the scroll
  position has been restored, and never moves the page.
*/
function useFocusOnPageChange() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        const chapter = pathname === '/' ? chapterInView() : null;
        (chapter ?? document.getElementById('main'))?.focus({ preventScroll: true });
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);
}

export function AppShell() {
  const [indexOpen, setIndexOpen] = useState(false);
  const closeIndex = useCallback(() => setIndexOpen(false), []);
  const control = useMemo(() => ({ open: () => setIndexOpen(true) }), []);
  useFocusOnPageChange();

  return (
    <ThemeProvider>
      <IndexControl.Provider value={control}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader indexOpen={indexOpen} onToggleIndex={() => setIndexOpen((o) => !o)} />
        <IndexOverlay open={indexOpen} onClose={closeIndex} />
        <div id="main" tabIndex={-1} style={{ outline: 'none' }}>
          <Outlet />
        </div>
        {/* Every first page load shares the key "default"; key those by path so a
            direct visit never inherits another page's scroll position. */}
        <ScrollRestoration getKey={(loc) => (loc.key === 'default' ? loc.pathname : loc.key)} />
      </IndexControl.Provider>
    </ThemeProvider>
  );
}
