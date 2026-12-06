import { chapters } from '../../content/chapters';
import { goToChapter } from './choreography';
import styles from './ChapterRail.module.css';

/*
  The chapter indicator: seven ticks on the right edge. The current chapter's
  tick extends and carries its name. Every tick is a button: direct navigation
  to any room, by mouse, touch or keyboard.
*/
export function ChapterRail({ active }: { active: number }) {
  const current = chapters[active] ?? chapters[0];
  return (
    <>
      <nav className={styles.rail} aria-label="Chapters" data-theme={current.theme}>
        <ol role="list">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                className={styles.tick}
                aria-current={i === active ? 'step' : undefined}
                onClick={() => goToChapter(c.id)}
              >
                <span className={styles.label}>
                  <span className={styles.num}>{c.number}</span> {c.name}
                </span>
                <span className={styles.line} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <p className={styles.counter} data-theme={current.theme} aria-live="polite">
        <span className={styles.counterNum}>{current.number}</span>
        <span className={styles.counterOf}>/ 07</span>
        <span className={styles.counterName}>{current.name}</span>
      </p>
    </>
  );
}
