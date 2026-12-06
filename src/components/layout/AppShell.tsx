import { useCallback, useState } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { ThemeProvider } from '../../lib/theme';
import { SiteHeader } from './SiteHeader';
import { IndexOverlay } from './IndexOverlay';

export function AppShell() {
  const [indexOpen, setIndexOpen] = useState(false);
  const closeIndex = useCallback(() => setIndexOpen(false), []);

  return (
    <ThemeProvider>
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
    </ThemeProvider>
  );
}
