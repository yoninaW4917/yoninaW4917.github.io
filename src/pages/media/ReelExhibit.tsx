import { useCallback, useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';
import { accountViews, contentPractice, playsHere, reelUrl } from '../../content/reels';
import type { Reel } from '../../content/types';
import { formatDate } from '../../lib/format';
import ReelViewer, { viewerReels as items } from './ReelViewer';
import s from './Reels.module.css';

/*
  Up to four covers, hung at staggered heights, each marked Play. Pressing
  one opens the viewer with the video playing (one click from cover to
  video). A reel Instagram will only play on its own site is marked so, and
  its cover links there directly. Nothing is requested from Instagram until
  a visitor presses play.
*/
const spring = { type: 'spring', stiffness: 240, damping: 30 } as const;
const pad = (n: number) => String(n).padStart(2, '0');

function Cover({ r, i, hidden, onOpen }: { r: Reel; i: number; hidden: boolean; onOpen: () => void }) {
  const here = playsHere(r);
  const image = (
    <>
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
      <span className={s.badge} aria-hidden="true">
        {here ? (
          <>
            <span className={s.playIcon} /> Play
          </>
        ) : (
          'Instagram ↗'
        )}
      </span>
    </>
  );
  return (
    <li className={s.item} style={{ '--i': i } as CSSProperties}>
      {here ? (
        <button type="button" className={s.cover} onClick={onOpen} aria-haspopup="dialog">
          {image}
          <span className="visually-hidden">Play video</span>
        </button>
      ) : (
        <a href={reelUrl(r)} target="_blank" rel="noreferrer" className={s.cover}>
          {image}
          <span className="visually-hidden">Watch on Instagram (opens in a new tab)</span>
        </a>
      )}
      <p className={s.meta}>
        <span aria-hidden="true">{pad(i + 1)}</span>
        <span className={s.caption}>{r.caption}</span>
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

      <ReelViewer index={open} onClose={close} onStep={step} />
    </div>
  );
}
