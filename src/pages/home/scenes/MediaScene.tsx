import type { CSSProperties, MouseEvent } from 'react';
import { Link } from 'react-router';
import { chapterById } from '../../../content/chapters';
import { accountViews, contentPractice, featuredReels, reelUrl } from '../../../content/reels';
import { Datum } from '../../../components/ui/Datum';
import { formatDate } from '../../../lib/format';
import { enterProps } from '../../../lib/journey';
import type { HoldBuilder } from '../choreography';
import home from '../Home.module.css';
import s from './MediaScene.module.css';

/*
  05 — UGC & Digital Media. Evidence of previous work as a User-Generated
  Content creator: three real covers, fanned like cards in a hand. The datum
  is the play-head: while the scene is pinned it runs along the scrubber, and
  whichever cover it is passing comes to the front. Hover or focus brings any
  cover forward; selecting it opens the post on Instagram. On a touch screen,
  where there is no hover, the first tap brings a cover forward and the
  second opens it. Nothing plays here.
*/
const FRAMES = featuredReels.slice(0, 3);
const pad = (n: number) => String(n).padStart(2, '0');
const views = accountViews.value;
const MIDDLE = Math.floor(FRAMES.length / 2);

function tapToFront(e: MouseEvent<HTMLAnchorElement>) {
  if (!window.matchMedia('(hover: none)').matches) return;
  const frame = e.currentTarget.closest<HTMLElement>('[data-frame]');
  if (!frame || frame.hasAttribute('data-front')) return;
  e.preventDefault();
  frame.parentElement?.querySelectorAll('[data-frame]').forEach((f) => f.toggleAttribute('data-front', f === frame));
  e.currentTarget.focus({ preventScroll: true });
}

export function MediaScene() {
  const chapter = chapterById('media');
  if (FRAMES.length === 0) return <MediaFallback />;

  return (
    <div className={`${home.scene} ${s.scene}`}>
      <div className={s.text}>
        <p className={`${home.kicker} t-label`}>
          <b>{chapter.number}</b>
          <span style={{ viewTransitionName: 'kicker-media' }}>{chapter.title}</span>
        </p>
        {views !== null ? (
          <h2 id="media-title" className={s.stat}>
            <span className={s.figure} data-count={views}>
              {views.toLocaleString('en-CA')}
            </span>
            <span className={`${s.statLabel} t-label`}>views · {contentPractice.handle}</span>
          </h2>
        ) : (
          <h2 id="media-title" className={`${s.headline} t-headline`}>
            Stories in nine by sixteen.
          </h2>
        )}
        <p className={s.context}>{contentPractice.summary}</p>
        <Link to={chapter.route} {...enterProps(chapter.id)} className={`${home.cta} arrow-link`}>
          {chapter.routeLabel}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>

      <div className={s.strip}>
        <ul role="list" className={s.fan} data-fan="">
          {FRAMES.map((r, i) => (
            <li
              key={r.id}
              className={s.frame}
              data-frame=""
              data-front={i === MIDDLE ? '' : undefined}
              style={{ '--i': i, '--n': FRAMES.length } as CSSProperties}
            >
              <a
                href={reelUrl(r)}
                target="_blank"
                rel="noreferrer"
                className={s.link}
                onClick={tapToFront}
              >
                <img
                  src={r.cover.src}
                  alt={r.cover.alt}
                  width={r.cover.width}
                  height={r.cover.height}
                  loading="lazy"
                  decoding="async"
                  className={s.cover}
                />
                <span className={s.frameMeta} aria-hidden="true">
                  <span>{pad(i + 1)}</span>
                  <span>{formatDate(r.date, 'short')}</span>
                  <span className={s.out}>↗</span>
                </span>
                <span className="visually-hidden">, opens on Instagram</span>
              </a>
            </li>
          ))}
        </ul>
        <div className={s.scrubber} data-scrubber="" aria-hidden="true">
          <span className={s.rail} />
          <span className={s.progress} data-progress="" />
          <span className={s.head} data-playhead="">
            <Datum anchor size="14px" />
          </span>
          <span className={`${s.time} t-label`} data-time="">
            {pad(MIDDLE + 1)} / {pad(FRAMES.length)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* No covers yet: the chapter keeps its shape with the handle alone. */
function MediaFallback() {
  const chapter = chapterById('media');
  return (
    <div className={`${home.scene} ${s.scene}`}>
      <div className={s.text}>
        <p className={`${home.kicker} t-label`}>
          <b>{chapter.number}</b>
          <span>{chapter.title}</span>
        </p>
        <h2 id="media-title" className={`${s.headline} t-headline`}>
          Stories in nine by sixteen.
        </h2>
        <p className={s.context}>{contentPractice.summary}</p>
        <a className="arrow-link" href={contentPractice.href} target="_blank" rel="noreferrer">
          {contentPractice.handle}
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
      <div className={s.scrubber} aria-hidden="true">
        <span className={s.head}>
          <Datum anchor size="14px" />
        </span>
      </div>
    </div>
  );
}

export const mediaHold: HoldBuilder = ({ inner, timeline }) => {
  const scrubber = inner.querySelector<HTMLElement>('[data-scrubber]');
  const head = inner.querySelector<HTMLElement>('[data-playhead]');
  const progress = inner.querySelector<HTMLElement>('[data-progress]');
  const time = inner.querySelector<HTMLElement>('[data-time]');
  const fan = inner.querySelector<HTMLElement>('[data-fan]');
  const frames = Array.from(inner.querySelectorAll<HTMLElement>('[data-frame]'));
  const figure = inner.querySelector<HTMLElement>('[data-count]');
  if (!scrubber || !head || !progress || !time || !fan) return;

  timeline
    .fromTo(head, { x: 0 }, { x: () => scrubber.clientWidth, duration: 1, ease: 'none' }, 0)
    .fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none', transformOrigin: '0% 50%' }, 0);

  // The account total counts up once, over the first stretch of the hold.
  if (figure) {
    const total = Number(figure.dataset.count);
    const counter = { v: 0 };
    timeline.fromTo(
      counter,
      { v: 0 },
      {
        v: total,
        duration: 0.35,
        ease: 'power2.out',
        onUpdate: () => {
          figure.textContent = Math.round(counter.v).toLocaleString('en-CA');
        },
      },
      0,
    );
  }

  // The play-head chooses the front cover, unless the pointer already has.
  let shown = -1;
  timeline.eventCallback('onUpdate', () => {
    const n = frames.length;
    const current = Math.min(n - 1, Math.floor(timeline.progress() * n));
    if (current === shown) return;
    shown = current;
    if (fan.matches(':hover') || fan.contains(document.activeElement)) return;
    frames.forEach((f, i) => f.toggleAttribute('data-front', i === current));
    time.textContent = `${String(current + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  });
};
