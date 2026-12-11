import { Link } from 'react-router';
import { chapterById, chapters } from '../../content/chapters';
import { mailto, profile, resumeLink } from '../../content/profile';
import type { ChapterId } from '../../content/types';
import { acrossProps, useReturnToTour } from '../../lib/journey';
import { useIndexControl } from './indexControl';
import styles from './ExhibitionEnd.module.css';

/*
  How every exhibition ends. One primary action, returning to the tour at the
  chapter the visitor came from; then, quieter, the index of every exhibition
  and an optional suggestion: the next chapter's exhibition. Never a dead end,
  never a compulsory next room. See docs/interaction-architecture.md.
*/
export function ReturnLink({ chapter, className }: { chapter: ChapterId; className?: string }) {
  const { props } = useReturnToTour(chapter);
  return (
    <Link {...props} className={['arrow-link', className].filter(Boolean).join(' ')}>
      <span className="arrow" data-dir="left" aria-hidden="true">
        ←
      </span>
      Return to the tour
    </Link>
  );
}

export function IndexButton({ className }: { className?: string }) {
  const { open } = useIndexControl();
  return (
    <button type="button" className={[styles.indexButton, 'arrow-link', className].filter(Boolean).join(' ')} onClick={open}>
      <span className={styles.dots} aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      All exhibitions
    </button>
  );
}

export function ExhibitionEnd({ chapter }: { chapter: ChapterId }) {
  const c = chapterById(chapter);
  const { props, resumes } = useReturnToTour(chapter);
  const i = chapters.findIndex((x) => x.id === chapter);
  const next = chapters[i + 1];
  const resume = resumeLink();

  return (
    <footer className={styles.footer}>
      <nav className={`${styles.end} wrap`} aria-label="Where next">
        <p className={`${styles.kicker} t-label`}>
          End of {c.number} · {c.title}
        </p>

        <Link {...props} className={styles.primary}>
          <span className={styles.primaryTitle}>
            <span className={styles.arrow} aria-hidden="true">
              ←
            </span>
            Return to the tour
          </span>
          <span className={`${styles.primaryNote} t-small`}>
            {resumes ? `Chapter ${c.number}, where you left off` : `Chapter ${c.number} on the homepage`}
          </span>
        </Link>

        <div className={styles.secondary}>
          <IndexButton />
          {next && (
            <Link to={next.route} {...acrossProps()} className={`${styles.next} arrow-link`}>
              <span className="mute">Next in the tour ·</span> {next.number} {next.title}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          )}
        </div>
      </nav>

      <div className={`${styles.colophon} wrap`}>
        <p className="t-label mute">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul role="list" className={styles.links}>
          <li>
            <a className="link" href={mailto()}>
              Email
            </a>
          </li>
          {Object.values(profile.links).map((l) => (
            <li key={l.href}>
              <a className="link" href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a className="link" href={resume.href} {...(resume.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              {resume.label}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
