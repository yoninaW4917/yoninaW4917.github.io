import { Link } from 'react-router';
import { chapterById } from '../../../content/chapters';
import { contentPractice, reels } from '../../../content/reels';
import { Datum } from '../../../components/ui/Datum';
import { formatDate } from '../../../lib/format';
import type { HoldBuilder } from '../choreography';
import home from '../Home.module.css';
import s from './MediaScene.module.css';

/*
  05 — Digital media. The datum becomes a play-head on a scrubber. While the
  scene is pinned it runs along the strip of vertical frames, and each frame
  lights as the head passes. Nothing plays here; video waits for an explicit
  click on the dedicated page.
*/
const FRAMES = reels.slice(0, 3);

export function MediaScene() {
  const chapter = chapterById('media');
  return (
    <div className={`${home.scene} ${s.scene}`}>
      <div className={s.text}>
        <p className={`${home.kicker} t-label`}>
          <b>{chapter.number}</b>
          <span style={{ viewTransitionName: 'kicker-media' }}>{chapter.title}</span>
        </p>
        <h2 id="media-title" className={`${s.headline} t-headline`}>
          Stories in nine by sixteen.
        </h2>
        <p className={s.body}>
          Short-form video on Instagram as{' '}
          <a className="link" href={contentPractice.href} target="_blank" rel="noreferrer">
            {contentPractice.handle}
          </a>
          , and communications for Polypass, an access-control startup: pitch decks, product briefs and digital content.
        </p>
        <Link to={chapter.route} viewTransition className={`${home.cta} arrow-link`}>
          {chapter.routeLabel}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <div className={s.strip} aria-hidden="true">
        <div className={s.frames}>
          {FRAMES.map((r, i) => (
            <div key={r.id} className={s.frame} data-frame="" style={{ ['--i' as string]: i }}>
              {r.poster.src ? (
                <img src={r.poster.src} alt="" loading="lazy" decoding="async" className={s.poster} />
              ) : (
                <span className={s.screen}>
                  <span className={s.play} />
                  <span className={s.handle}>{contentPractice.handle}</span>
                </span>
              )}
              <span className={s.frameMeta}>
                <span>Reel {String(i + 1).padStart(2, '0')}</span>
                <span>{formatDate(r.date, 'short')}</span>
              </span>
            </div>
          ))}
        </div>
        <div className={s.scrubber} data-scrubber="">
          <span className={s.rail} />
          <span className={s.progress} data-progress="" />
          <span className={s.head} data-playhead="">
            <Datum anchor size="14px" />
          </span>
          <span className={`${s.time} t-label`} data-time="">
            01 / {String(FRAMES.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}

export const mediaHold: HoldBuilder = ({ inner, timeline }) => {
  const scrubber = inner.querySelector<HTMLElement>('[data-scrubber]')!;
  const head = inner.querySelector<HTMLElement>('[data-playhead]')!;
  const progress = inner.querySelector<HTMLElement>('[data-progress]')!;
  const time = inner.querySelector<HTMLElement>('[data-time]')!;
  const frames = Array.from(inner.querySelectorAll<HTMLElement>('[data-frame]'));

  timeline
    .fromTo(head, { x: 0 }, { x: () => scrubber.clientWidth, duration: 1, ease: 'none' }, 0)
    .fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none', transformOrigin: '0% 50%' }, 0);

  let shown = -1;
  timeline.eventCallback('onUpdate', () => {
    const n = frames.length;
    const current = Math.min(n - 1, Math.floor(timeline.progress() * n));
    if (current === shown) return;
    shown = current;
    frames.forEach((f, i) => f.toggleAttribute('data-on', i === current));
    time.textContent = `${String(current + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  });
};
