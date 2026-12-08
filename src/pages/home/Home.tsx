import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { chapters } from '../../content/chapters';
import type { ChapterId } from '../../content/types';
import { useTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { setActiveChapter } from '../../lib/journey';
import { prefersReducedMotion } from '../../lib/motion';
import { chapterMotion, leadOf, useChapterChoreography, type HoldBuilder } from './choreography';
import { ChapterRail } from './ChapterRail';
import { IdentityScene, identityIntro } from './scenes/IdentityScene';
import { ResearchScene, researchHold } from './scenes/ResearchScene';
import { AchievementsScene, achievementsHold } from './scenes/AchievementsScene';
import { RoboticsScene, roboticsHold } from './scenes/RoboticsScene';
import { MediaScene, mediaHold } from './scenes/MediaScene';
import { ExpressionScene, expressionHold } from './scenes/ExpressionScene';
import { ContactScene, contactHold } from './scenes/ContactScene';
import styles from './Home.module.css';

const ORDER: ChapterId[] = chapters.map((c) => c.id);

const SCENES: Record<ChapterId, () => React.JSX.Element> = {
  identity: IdentityScene,
  research: ResearchScene,
  achievements: AchievementsScene,
  robotics: RoboticsScene,
  media: MediaScene,
  expression: ExpressionScene,
  contact: ContactScene,
};

const HOLDS: Partial<Record<ChapterId, HoldBuilder>> = {
  research: researchHold,
  achievements: achievementsHold,
  robotics: roboticsHold,
  media: mediaHold,
  expression: expressionHold,
  contact: contactHold,
};

/*
  Home: seven rooms. Scrolling moves the visitor from one to the next; each
  room is a pinned scene, and the datum carries continuity between them.
*/
export default function Home() {
  useDocumentMeta('/');
  const rootRef = useRef<HTMLElement>(null);
  const datumRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const { setTheme } = useTheme();

  const onActive = useCallback(
    (i: number) => {
      if (i < 0) return;
      setActive(i);
      setTheme(chapters[i].theme);
      setActiveChapter(chapters[i].id);
    },
    [setTheme],
  );

  useEffect(() => () => setActiveChapter(null), []);

  /* Returning from an exhibition: once the scroll position is restored, the
     chapter in view resolves back into place, the reverse of entering. */
  useLayoutEffect(() => {
    if (document.documentElement.dataset.nav !== 'return' || prefersReducedMotion()) return;
    const raf = requestAnimationFrame(() => {
      const hit = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
      const stage = hit?.closest<HTMLElement>('[data-stage]');
      stage?.animate(
        [
          { scale: '1.04', opacity: 0.4 },
          { scale: '1', opacity: 1 },
        ],
        { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useChapterChoreography({ rootRef, datumRef, order: ORDER, holdBuilders: HOLDS, intro: identityIntro, onActive });

  return (
    <>
      <main ref={rootRef} className={styles.chapters} aria-label="Chapters">
        {chapters.map((c, i) => {
          const motion = chapterMotion[c.id];
          const prev = i > 0 ? chapters[i - 1] : null;
          const lead = i === 0 ? 0 : leadOf(motion.enter);
          const tail = i < chapters.length - 1 ? 100 : 0;
          const prevTail = prev ? 100 : 0;
          const Scene = SCENES[c.id];
          const vars = {
            '--lead': lead,
            '--hold': motion.hold,
            '--tail': tail,
            '--prev-tail': prevTail,
            zIndex: i + 1,
          } as CSSProperties;
          return (
            <section
              key={c.id}
              className={styles.chapter}
              data-chapter={c.id}
              data-enter={i === 0 ? 'none' : motion.enter}
              aria-labelledby={`${c.id}-title`}
              tabIndex={-1}
              style={vars}
            >
              <span id={c.id} className={styles.marker} />
              <div className={styles.stage} data-stage="" data-theme={c.theme}>
                {motion.enter === 'wipe' && <span className={styles.wipeEdge} data-wipe-edge="" aria-hidden="true" />}
                <div className={styles.inner} data-inner="">
                  <Scene />
                </div>
              </div>
            </section>
          );
        })}
      </main>
      <span ref={datumRef} className={styles.datum} aria-hidden="true" />
      <ChapterRail active={active} />
    </>
  );
}
