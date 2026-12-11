import { chapterCount, chapters } from '../../content/chapters';
import { goToChapter } from './choreography';
import { useVisited } from '../../lib/journey';
import styles from './ChapterRail.module.css';

/*
  The chapter indicator: seven ticks on the right edge. The current chapter's
  tick extends and carries its name. Every tick is a button: direct navigation
  to any room, by mouse, touch or keyboard. A small dot beside a tick marks a
  chapter whose exhibition has been opened this visit.
*/
export function ChapterRail({ active }: { active: number }) {
  const current = chapters[active] ?? chapters[0];
  const visited = useVisited();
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
                data-visited={visited.has(c.id) ? '' : undefined}
                onClick={() => goToChapter(c.id)}
              >
                <span className={styles.label}>
                  <span className={styles.num}>{c.number}</span> {c.name}
                  {visited.has(c.id) && <span className="visually-hidden">, exhibition visited</span>}
                </span>
                <span className={styles.seen} aria-hidden="true" />
                <span className={styles.line} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <p className={styles.counter} data-theme={current.theme} aria-live="polite">
        <span className={styles.counterNum}>{current.number}</span>
        <span className={styles.counterOf}>/ {chapterCount}</span>
        <span className={styles.counterName}>{current.name}</span>
      </p>
    </>
  );
}
