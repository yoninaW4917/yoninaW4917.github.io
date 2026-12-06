import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { chapters } from '../../content/chapters';
import { mailto, profile, resumeLink } from '../../content/profile';
import styles from './IndexOverlay.module.css';

type Props = { open: boolean; onClose: () => void };

/*
  The site index: every room, reachable from anywhere. It opens as an iris from
  the Index button, the same circular reveal the homepage uses between chapters.
*/
export function IndexOverlay({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState('calc(100% - 3rem) 2rem');
  const { pathname, hash } = useLocation();

  // Close on navigation
  useEffect(() => {
    onClose();
  }, [pathname, hash, onClose]);

  useEffect(() => {
    if (!open) return;
    const button = document.querySelector<HTMLElement>('[data-index-button]');
    if (button) {
      const r = button.getBoundingClientRect();
      setOrigin(`${r.left + r.width / 2}px ${r.top + r.height / 2}px`);
    }
    const panel = panelRef.current!;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).concat(button ? [button] : []);
    const t = window.setTimeout(() => focusables()[0]?.focus({ preventScroll: true }), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        button?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const list = focusables();
      const i = list.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && (i <= 0)) {
        e.preventDefault();
        list[list.length - 1]?.focus();
      } else if (!e.shiftKey && i === list.length - 1) {
        e.preventDefault();
        list[0]?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      if (previouslyFocused && document.contains(previouslyFocused) && previouslyFocused !== document.body) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [open, onClose]);

  const resume = resumeLink();

  return (
    <div
      id="site-index"
      ref={panelRef}
      className={styles.overlay}
      data-theme="screen"
      data-open={open ? '' : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Site index"
      aria-hidden={!open}
      inert={!open}
      style={{ ['--origin' as string]: origin }}
    >
      <div className={styles.inner}>
        <p className={`${styles.kicker} t-label`}>Index — seven rooms</p>
        <nav aria-label="Chapters">
          <ol role="list" className={styles.list}>
            {chapters.map((c, i) => {
              const to = c.id === 'identity' ? '/' : c.route;
              const active = c.id !== 'identity' && pathname + (hash || '') === c.route;
              return (
                <li key={c.id} style={{ ['--i' as string]: i }}>
                  <Link
                    to={to}
                    viewTransition
                    className={styles.item}
                    aria-current={active ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <span className={`${styles.num} t-label`}>{c.number}</span>
                    <span className={styles.title}>{c.title}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </nav>
        <div className={styles.foot}>
          <a className="link" href={mailto()}>
            {profile.email}
          </a>
          <ul role="list" className={styles.social}>
            {Object.values(profile.links).map((l) => (
              <li key={l.href}>
                <a className="arrow-link" href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                  <span className="arrow" data-dir="up-right" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a className="arrow-link" href={resume.href} {...(resume.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {resume.label}
                <span className="arrow" data-dir="up-right" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
