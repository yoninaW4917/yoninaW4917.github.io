import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { chapters } from '../../content/chapters';
import type { Chapter } from '../../content/types';
import { markNav, useActiveChapter, useVisited, type JourneyState } from '../../lib/journey';
import { goToChapter } from '../../pages/home/choreography';
import { mailto, profile, resumeLink } from '../../content/profile';
import styles from './IndexOverlay.module.css';

type Props = { open: boolean; onClose: () => void };

/*
  The site index: a map of the tour and its exhibitions, reachable from
  anywhere. It opens as an iris from the Index button, the same circular
  reveal the homepage uses between chapters.

  Each row is a chapter. Its title opens the chapter's exhibition; "In the
  tour" goes to the chapter itself on the homepage. The dot in front says,
  in the site's own language, where you are (the datum), which exhibitions
  you have opened this visit (filled) and which you have not (a ring).
*/
type DotState = 'here' | 'visited' | 'unvisited' | 'tour';
const STATUS: Record<DotState, string> = { here: ', you are here', visited: ', visited', unvisited: '', tour: '' };

const exhibitionAt = (pathname: string): Chapter | undefined =>
  chapters.find((c) => c.route !== '/' && pathname.startsWith(c.route));
export function IndexOverlay({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState('calc(100% - 3rem) 2rem');
  const { pathname, hash } = useLocation();
  const activeChapter = useActiveChapter();
  const visited = useVisited();
  const onHome = pathname === '/';
  const current = onHome ? null : exhibitionAt(pathname);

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
        <div className={styles.head}>
          <p className={`${styles.kicker} t-label`}>Index · the tour and its exhibitions</p>
          <p className={`${styles.legend} t-label`} aria-hidden="true">
            <span data-state="here">You are here</span>
            <span data-state="visited">Visited</span>
            <span data-state="unvisited">Not yet</span>
          </p>
        </div>
        <nav aria-label="Site index">
          <ol role="list" className={styles.list}>
            {chapters.map((c, i) => {
              const isTour = c.id === 'identity';
              const here = onHome ? activeChapter === c.id || (isTour && activeChapter === null) : current?.id === c.id;
              const state: DotState = here ? 'here' : isTour ? 'tour' : visited.has(c.id) ? 'visited' : 'unvisited';
              const isPage = !onHome && current?.id === c.id && !hash;

              // The title: the exhibition (or, for Identity, the start of the tour)
              const primary = isTour ? '/' : c.route;
              const onPrimary = (e: MouseEvent) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                if (isTour && onHome) {
                  e.preventDefault();
                  onClose();
                  goToChapter('identity');
                  return;
                }
                markNav(isTour ? 'return' : onHome ? 'enter' : 'across');
                onClose();
              };
              const linkState: JourneyState | undefined = onHome && activeChapter === c.id ? { fromChapter: c.id } : undefined;

              // The chapter on the homepage
              const onTour = (e: MouseEvent) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                if (onHome) {
                  e.preventDefault();
                  onClose();
                  goToChapter(c.id);
                  return;
                }
                markNav('return');
                onClose();
              };

              return (
                <li key={c.id} className={styles.row} style={{ ['--i' as string]: i }}>
                  <span className={styles.dot} data-state={state} aria-hidden="true" />
                  <Link
                    to={primary}
                    state={linkState}
                    viewTransition
                    className={styles.item}
                    aria-current={isPage ? 'page' : here ? 'location' : undefined}
                    onClick={onPrimary}
                  >
                    <span className={`${styles.num} t-label`}>{c.number}</span>
                    <span className={styles.title}>
                      {c.title}
                      <span className="visually-hidden">
                        {isTour ? ', the start of the tour' : ', exhibition'}
                        {STATUS[state]}
                      </span>
                    </span>
                  </Link>
                  {!isTour && (
                    <Link to={`/#${c.id}`} viewTransition className={`${styles.tour} t-label`} onClick={onTour}>
                      In the tour
                      <span className="visually-hidden">: chapter {c.number} on the homepage</span>
                    </Link>
                  )}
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
