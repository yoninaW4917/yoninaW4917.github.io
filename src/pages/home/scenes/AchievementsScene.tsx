import { Link } from 'react-router';
import { gsap } from 'gsap';
import { chapterById } from '../../../content/chapters';
import { achievements, byDate, timeOf } from '../../../content/achievements';
import { Datum } from '../../../components/ui/Datum';
import { formatDate } from '../../../lib/format';
import type { HoldBuilder } from '../choreography';
import home from '../Home.module.css';
import s from './AchievementsScene.module.css';

/*
  03 — Achievements. The datum becomes a reading head. While the room is
  pinned, four years of record slide beneath it from left to right; the
  year under the head is set large, like a running header.
*/
const START = 2022;
const END = 2027;
const highlights = achievements.filter((a) => a.highlight).sort(byDate);

type Placed = (typeof highlights)[number] & { pct: number; side: 'above' | 'below'; level: number };

function place(): Placed[] {
  const GAP = 6.2; // % of the track a label needs
  const slots: { side: 'above' | 'below'; level: number; last: number }[] = [];
  for (let level = 0; level < 3; level++) {
    slots.push({ side: 'above', level, last: -Infinity }, { side: 'below', level, last: -Infinity });
  }
  return highlights.map((a) => {
    const pct = ((timeOf(a.date) - START) / (END - START)) * 100;
    const slot = slots.find((sl) => sl.last + GAP <= pct) ?? slots[slots.length - 1];
    slot.last = pct;
    return { ...a, pct, side: slot.side, level: slot.level };
  });
}

const placed = place();
const years = Array.from({ length: END - START }, (_, i) => START + i);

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
          Four years, read left to right.
        </h2>
        <p className={s.body}>
          Scholarships, mathematics and computing awards, robotics and debate results, and the teams I started, kept as an
          archive rather than a list.
        </p>
        <Link to={chapter.route} viewTransition className={`${home.cta} arrow-link`}>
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
            {START}
          </span>
        </div>
        <ol role="list" className={s.track} data-track="" aria-label="Selected milestones, 2022 to 2026">
          <li className={s.axis} aria-hidden="true" />
          {years.map((y) => (
            <li
              key={y}
              className={s.yearTick}
              style={{ left: `${((y - START) / (END - START)) * 100}%` }}
              aria-hidden="true"
            >
              <span className="t-label">{y}</span>
            </li>
          ))}
          {placed.map((a) => (
            <li
              key={a.id}
              className={s.mark}
              data-mark=""
              data-side={a.side}
              style={{ left: `${a.pct}%`, ['--level' as string]: a.level }}
            >
              <span className={s.dot} aria-hidden="true" />
              <span className={s.stem} aria-hidden="true" />
              <span className={s.markLabel}>
                <span className={s.markDate}>{formatDate(a.date, 'short')}</span>
                <span className={s.markTitle}>{a.short ?? a.title}</span>
              </span>
            </li>
          ))}
        </ol>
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
  const first = placed[0]?.pct ?? 0;
  const last = placed[placed.length - 1]?.pct ?? 100;

  const headX = () => head.offsetLeft;
  const at = (pct: number) => track.offsetLeft + (track.offsetWidth * pct) / 100;

  timeline.fromTo(
    track,
    { x: () => headX() - at(first) + 28 },
    { x: () => headX() - at(last) - 28, duration: 1, ease: 'none' },
  );

  let shownYear = START;
  timeline.eventCallback('onUpdate', () => {
    const tx = Number(gsap.getProperty(track, 'x'));
    const hx = headX();
    const radius = Math.max(36, band.clientWidth * 0.035);
    marks.forEach((m, i) => {
      const near = Math.abs(at(placed[i].pct) + tx - hx) < radius;
      if (near !== m.hasAttribute('data-read')) m.toggleAttribute('data-read', near);
    });
    const progress = (hx - track.offsetLeft - tx) / track.offsetWidth;
    const yr = Math.min(END - 1, Math.max(START, Math.floor(START + progress * (END - START))));
    if (yr !== shownYear) {
      shownYear = yr;
      year.textContent = String(yr);
    }
  });
};
