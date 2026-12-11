import { Link } from 'react-router';
import { gsap } from 'gsap';
import { chapterById } from '../../../content/chapters';
import { achievements, byDate, timeOf } from '../../../content/achievements';
import type { Achievement } from '../../../content/types';
import { Datum } from '../../../components/ui/Datum';
import { formatDate } from '../../../lib/format';
import { enterProps } from '../../../lib/journey';
import type { HoldBuilder } from '../choreography';
import home from '../Home.module.css';
import s from './AchievementsScene.module.css';

/*
  Achievements. The datum is a reading head; while the room is pinned the
  timeline slides beneath it from left to right, and the year under the head
  is set large, like a running header.

  Layout. The timeline is a row of equal columns in date order, not a scale
  drawn to time: one column per date, with every achievement sharing that date
  listed together under it. Labels alternate above and below the axis, so a
  label may be up to two columns wide and never meets its neighbour on the same
  side, however its title wraps. Each label's left border runs down to the axis
  and is the connector; the marker is centred on that same border. Nothing is
  positioned by hand, so nothing can drift out of line at another screen size.
  A year divider sits on the axis where the year changes.
*/
const highlights = achievements.filter((a) => a.highlight).sort(byDate);

type Cluster = { kind: 'mark'; date: string; items: Achievement[]; side: 'above' | 'below' };
type YearMark = { kind: 'year'; year: number };

function layout(): (Cluster | YearMark)[] {
  const out: (Cluster | YearMark)[] = [];
  let year = 0;
  let n = 0;
  for (const a of highlights) {
    const last = out.at(-1);
    if (last?.kind === 'mark' && timeOf(last.date) === timeOf(a.date)) {
      last.items.push(a);
      continue;
    }
    const y = Number(a.date.slice(0, 4));
    if (y !== year) {
      out.push({ kind: 'year', year: y });
      year = y;
    }
    out.push({ kind: 'mark', date: a.date, items: [a], side: n++ % 2 === 0 ? 'above' : 'below' });
  }
  return out;
}

const entries = layout();
const firstYear = highlights[0] ? Number(highlights[0].date.slice(0, 4)) : new Date().getFullYear();
const lastYear = highlights.at(-1) ? Number(highlights.at(-1)!.date.slice(0, 4)) : firstYear;

export function AchievementsScene() {
  const chapter = chapterById('achievements');
  return (
    <div className={`${home.scene} ${s.scene}`}>
      <div className={s.text}>
        <p className={`${home.kicker} t-label`}>
          <b>{chapter.number}</b>
          <span style={{ viewTransitionName: 'kicker-achievements' }}>{chapter.title}</span>
        </p>
        <h2 id="achievements-title" className={`${s.headline} t-headline`}>
          Selected achievements, {firstYear}–{lastYear}
        </h2>
        <Link to={chapter.route} {...enterProps(chapter.id)} className={`${home.cta} arrow-link`}>
          {chapter.routeLabel}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <div className={s.band} data-band="">
        <div className={s.head} data-head="" aria-hidden="true">
          <span className={s.headLine} />
          <Datum anchor size="16px" className={s.headDatum} />
          <span className={s.year} data-year="">
            {firstYear}
          </span>
        </div>
        <div className={s.track} data-track="">
          <span className={s.axis} aria-hidden="true" />
          <ol role="list" className={s.items} aria-label={`Selected achievements, ${firstYear} to ${lastYear}`}>
            {entries.map((e) =>
              e.kind === 'year' ? (
                <li key={`y${e.year}`} className={s.yearMark} data-year-mark={e.year} aria-hidden="true">
                  <span className="t-label">{e.year}</span>
                </li>
              ) : (
                <li key={e.date + e.items[0]!.id} className={s.mark} data-mark="" data-side={e.side}>
                  <span className={s.dot} data-dot="" aria-hidden="true" />
                  <div className={s.markLabel}>
                    <time className={s.markDate} dateTime={e.date}>
                      {formatDate(e.date, 'short')}
                    </time>
                    <ul role="list" className={s.markTitles}>
                      {e.items.map((a) => (
                        <li key={a.id} className={s.markTitle}>
                          {a.short ?? a.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ),
            )}
          </ol>
        </div>
      </div>
    </div>
  );
}

export const achievementsHold: HoldBuilder = ({ inner, timeline }) => {
  const band = inner.querySelector<HTMLElement>('[data-band]')!;
  const track = inner.querySelector<HTMLElement>('[data-track]')!;
  const head = inner.querySelector<HTMLElement>('[data-head]')!;
  const year = inner.querySelector<HTMLElement>('[data-year]')!;
  const marks = Array.from(inner.querySelectorAll<HTMLElement>('[data-mark]'));
  const years = Array.from(inner.querySelectorAll<HTMLElement>('[data-year-mark]'));
  if (!marks.length) return;

  // Positions in the band's own coordinates, before the track's transform.
  const headX = () => head.offsetLeft;
  const markX = (m: HTMLElement) => {
    const dot = m.querySelector<HTMLElement>('[data-dot]')!;
    return track.offsetLeft + m.offsetLeft + dot.offsetLeft + dot.offsetWidth / 2;
  };

  timeline.fromTo(
    track,
    { x: () => headX() - markX(marks[0]!) + 28 },
    { x: () => headX() - markX(marks.at(-1)!) - 28, duration: 1, ease: 'none' },
  );

  let shownYear = firstYear;
  timeline.eventCallback('onUpdate', () => {
    const tx = Number(gsap.getProperty(track, 'x'));
    const hx = headX();
    const radius = Math.max(36, band.clientWidth * 0.035);
    marks.forEach((m) => {
      const near = Math.abs(markX(m) + tx - hx) < radius;
      if (near !== m.hasAttribute('data-read')) m.toggleAttribute('data-read', near);
    });
    // The year under the head is the last divider it has passed.
    let yr = firstYear;
    for (const y of years) {
      if (track.offsetLeft + y.offsetLeft + tx <= hx) yr = Number(y.dataset.yearMark);
    }
    if (yr !== shownYear) {
      shownYear = yr;
      year.textContent = String(yr);
    }
  });
};
