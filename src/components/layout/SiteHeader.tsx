import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useTheme } from '../../lib/theme';
import { chapterAt } from '../../content/chapters';
import styles from './SiteHeader.module.css';

type Props = { indexOpen: boolean; onToggleIndex: () => void };

export function SiteHeader({ indexOpen, onToggleIndex }: Props) {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';
  const current = chapterAt(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={styles.header}
      data-theme={indexOpen ? 'screen' : theme}
      data-solid={!isHome && scrolled && !indexOpen ? '' : undefined}
      data-home={isHome ? '' : undefined}
    >
      <div className={styles.inner}>
        <Link to="/" viewTransition className={styles.wordmark} aria-label="Yonina Wu, home">
          <span className={styles.name}>Yonina Wu</span>
        </Link>

        {current && (
          <p className={`${styles.crumb} t-label`}>
            <span className="visually-hidden">You are in exhibition </span>
            <span className={styles.crumbNum}>{current.number}</span>
            <span>{current.name}</span>
          </p>
        )}

        <button
          type="button"
          className={styles.indexButton}
          aria-expanded={indexOpen}
          aria-controls="site-index"
          onClick={onToggleIndex}
          data-index-button=""
        >
          <span className="t-label">{indexOpen ? 'Close' : 'Index'}</span>
          <span className={styles.glyph} data-open={indexOpen ? '' : undefined} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>
    </header>
  );
}
