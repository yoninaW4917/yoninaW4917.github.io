import { Link } from 'react-router';
import { chapterById } from '../../../content/chapters';
import { artworks } from '../../../content/artwork';
import { tracks } from '../../../content/piano';
import { collection, writing } from '../../../content/writing';
import { Datum } from '../../../components/ui/Datum';
import { enterProps } from '../../../lib/journey';
import type { HoldBuilder } from '../choreography';
import home from '../Home.module.css';
import s from './ExpressionScene.module.css';

/*
  06 — Drawing, piano, writing. The datum becomes a note head. While pinned,
  the five lines of a staff are drawn across the room and three notes are set
  on it, one for each room of the creative archive.
*/
const surname = (name: string) => name.split(' ').at(-1);
const essays = writing.filter((w) => w.collection === 'between-moments').length;
const NOTES = [
  { id: 'drawing', label: 'The Sketchbook', sub: `${artworks.length} drawings`, to: '/creative#drawing', pitch: 2, x: 30 },
  { id: 'piano', label: 'The Listening Room', sub: tracks.map((t) => surname(t.composer)).join(' · '), to: '/creative#piano', pitch: 5, x: 55 },
  { id: 'writing', label: collection.title, sub: `${essays} essays`, to: '/creative#writing', pitch: 7, x: 80 },
];

export function ExpressionScene() {
  const chapter = chapterById('expression');
  return (
    <div className={`${home.scene} ${s.scene}`}>
      <div className={s.text}>
        <p className={`${home.kicker} t-label`}>
          <b>{chapter.number}</b>
          <span style={{ viewTransitionName: 'kicker-expression' }}>{chapter.title}</span>
        </p>
        <h2 id="expression-title" className={`${s.headline} t-headline`}>
          Drawn, played, written.
        </h2>
        <Link to={chapter.route} {...enterProps(chapter.id)} className={`${home.cta} arrow-link`}>
          {chapter.routeLabel}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <div className={s.staff}>
        <div className={s.lines} aria-hidden="true">
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className={s.line} data-staff-line="" style={{ top: `${l * 25}%` }} />
          ))}
          <span className={s.bar} data-bar="" />
          <span className={s.barEnd} data-bar="" />
        </div>
        <ol role="list" className={s.notes}>
          {NOTES.map((n, i) => (
            <li
              key={n.id}
              className={s.note}
              data-note=""
              style={{ ['--x' as string]: n.x, ['--pitch' as string]: n.pitch }}
            >
              {i === 0 ? (
                <Datum anchor size="22px" className={s.head} />
              ) : (
                <span className={s.head} aria-hidden="true" />
              )}
              <span className={s.stem} aria-hidden="true" />
              <Link to={n.to} {...enterProps('expression')} className={s.noteLink}>
                <span className={s.noteLabel}>{n.label}</span>
                <span className={s.noteSub}>{n.sub}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export const expressionHold: HoldBuilder = ({ inner, timeline }) => {
  const lines = inner.querySelectorAll('[data-staff-line]');
  const bars = inner.querySelectorAll('[data-bar]');
  const notes = inner.querySelectorAll('[data-note]');
  timeline
    .fromTo(lines, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.45, stagger: 0.05, ease: 'power2.out' }, 0)
    .fromTo(bars, { scaleY: 0 }, { scaleY: 1, duration: 0.1 }, 0.05)
    .fromTo(notes, { opacity: 0, y: -18 }, { opacity: 1, y: 0, duration: 0.14, stagger: 0.14, ease: 'power2.out' }, 0.4)
    .to({}, { duration: 0.2 });
};
