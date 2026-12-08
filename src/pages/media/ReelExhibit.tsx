import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { accountViews, contentPractice, featuredReels, reelUrl } from '../../content/reels';
import type { Reel } from '../../content/types';
import { formatDate } from '../../lib/format';
import { useDialog } from '../../lib/useDialog';
import s from './Reels.module.css';

/*
  Up to four covers, hung at staggered heights. Selecting one grows it into a
  viewer (shared element) with its caption and a link to the original post.
  Covers are local files; nothing is requested from Instagram until a visitor
  follows a link, and nothing plays on the page.
*/

const spring = { type: 'spring', stiffness: 240, damping: 30 } as const;
const items = featuredReels.slice(0, 4);
const pad = (n: number) => String(n).padStart(2, '0');

function Viewer({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const r = items[index]!;
  useDialog(true, ref, onClose);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onStep]);

  return (
    <div ref={ref} className={s.viewer} role="dialog" aria-modal="true" aria-label={r.caption} data-theme="screen">
      <motion.div className={s.backdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.img
        key={r.id}
        layoutId={`reel-${r.id}`}
        transition={spring}
        src={r.cover.src}
        alt={r.cover.alt}
        className={s.viewerCover}
      />
      <motion.div
        className={s.viewerText}
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0, transition: { delay: 0.12 } }}
        exit={{ opacity: 0 }}
      >
        <p className="t-label mute">
          {pad(index + 1)} / {pad(items.length)} · {formatDate(r.date)}
        </p>
        <p className={s.viewerCaption}>{r.caption}</p>
        <dl className={s.details}>
          <div>
            <dt className="t-label mute">Format</dt>
            <dd>Instagram {r.kind === 'reel' ? 'reel' : 'post'}</dd>
          </div>
          {r.context?.brand && (
            <div>
              <dt className="t-label mute">Made for</dt>
              <dd>{r.context.brand}</dd>
            </div>
          )}
          {r.context?.contribution && (
            <div>
              <dt className="t-label mute">My part</dt>
              <dd>{r.context.contribution}</dd>
            </div>
          )}
          {r.context?.views !== undefined && (
            <div>
              <dt className="t-label mute">Views</dt>
              <dd>
                {r.context.views.toLocaleString('en-CA')}
                {r.context.viewsAsOf && <span className="mute"> · {formatDate(r.context.viewsAsOf, 'short')}</span>}
              </dd>
            </div>
          )}
        </dl>
        <a href={reelUrl(r)} target="_blank" rel="noreferrer" className="arrow-link">
          {r.kind === 'reel' ? 'Watch on Instagram' : 'Open on Instagram'}
          <span className="arrow" data-dir="up-right" aria-hidden="true">
            ↗
          </span>
        </a>
        <div className={s.viewerNav}>
          {items.length > 1 && (
            <>
              <button type="button" className="arrow-link" onClick={() => onStep(-1)}>
                <span className="arrow" data-dir="left" aria-hidden="true">
                  ←
                </span>
                Previous
              </button>
              <button type="button" className="arrow-link" onClick={() => onStep(1)}>
                Next
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </>
          )}
          <button type="button" className="arrow-link" onClick={onClose} data-autofocus="">
            Close
            <span className="arrow" aria-hidden="true">
              ×
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function Cover({ r, i, hidden, onOpen }: { r: Reel; i: number; hidden: boolean; onOpen: () => void }) {
  return (
    <li className={s.item} style={{ '--i': i } as CSSProperties}>
      <button type="button" className={s.cover} onClick={onOpen} aria-haspopup="dialog">
        <motion.img
          layoutId={`reel-${r.id}`}
          transition={spring}
          src={r.cover.src}
          alt={r.cover.alt}
          width={r.cover.width}
          height={r.cover.height}
          loading="lazy"
          decoding="async"
          className={s.img}
          style={{ visibility: hidden ? 'hidden' : 'visible' }}
        />
      </button>
      <p className={s.meta} aria-hidden="true">
        <span>{pad(i + 1)}</span>
        <span>{formatDate(r.date, 'short')}</span>
      </p>
    </li>
  );
}

export function ReelExhibit() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), []);
  const openId = open !== null ? items[open]?.id : null;

  return (
    <div className="wrap">
      {accountViews.value !== null && (
        <p className={s.stat}>
          <span className={s.figure}>{accountViews.value.toLocaleString('en-CA')}</span>
          <span className="t-label soft">
            views across {contentPractice.handle}
            {accountViews.asOf && ` · ${formatDate(accountViews.asOf, 'short')}`}
          </span>
        </p>
      )}

      {items.length > 0 && (
        <ul role="list" className={s.row} data-count={items.length}>
          {items.map((r, i) => (
            <Cover key={r.id} r={r} i={i} hidden={openId === r.id} onOpen={() => setOpen(i)} />
          ))}
        </ul>
      )}

      <p className={s.foot}>
        <span className={s.handle}>
          <span className="t-label mute">Published as</span>
          <a className="arrow-link" href={contentPractice.href} target="_blank" rel="noreferrer">
            {contentPractice.handle}
            <span className="arrow" data-dir="up-right" aria-hidden="true">
              ↗
            </span>
          </a>
        </span>
        <span className="soft">{contentPractice.also}</span>
      </p>

      <AnimatePresence>{open !== null && <Viewer index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </div>
  );
}
