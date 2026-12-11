import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { featuredReels, playbackOf, reelUrl } from '../../content/reels';
import { formatDate } from '../../lib/format';
import { useDialog } from '../../lib/useDialog';
import { ReelMedia } from './ReelMedia';
import s from './Reels.module.css';

/*
  The reel viewer: the video itself, playing, beside its caption and date.
  The stage grows out of the cover that was pressed (shared layout id).
  Arrow keys step between reels, except while the video player has focus,
  where they belong to the player. Shared by /media and the homepage.
*/
export const viewerReels = featuredReels.slice(0, 4);
const spring = { type: 'spring', stiffness: 240, damping: 30 } as const;
const pad = (n: number) => String(n).padStart(2, '0');

type Props = { index: number; onClose: () => void; onStep: (d: number) => void };

function Viewer({ index, onClose, onStep }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const r = viewerReels[index]!;
  const mode = playbackOf(r);
  useDialog(true, ref, onClose);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'VIDEO' || t.tagName === 'INPUT' || t.tagName === 'IFRAME')) return;
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onStep]);

  return (
    <div ref={ref} className={s.viewer} role="dialog" aria-modal="true" aria-label={r.caption} data-theme="screen">
      <motion.div className={s.backdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div key={r.id} layoutId={`reel-${r.id}`} transition={spring} className={s.stage} data-mode={mode}>
        <ReelMedia r={r} />
      </motion.div>
      <motion.div
        className={s.viewerText}
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0, transition: { delay: 0.12 } }}
        exit={{ opacity: 0 }}
      >
        <p className="t-label mute">
          UGC · {pad(index + 1)} / {pad(viewerReels.length)} · {formatDate(r.date)}
        </p>
        <p className={s.viewerCaption}>{r.caption}</p>
        {(r.context?.brand || r.context?.contribution || r.context?.views !== undefined) && (
          <dl className={s.details}>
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
        )}
        {mode !== 'instagram' && (
          <a href={reelUrl(r)} target="_blank" rel="noreferrer" className="arrow-link">
            View on Instagram
            <span className="arrow" data-dir="up-right" aria-hidden="true">
              ↗
            </span>
          </a>
        )}
        <div className={s.viewerNav}>
          {viewerReels.length > 1 && (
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

/** The viewer and its enter/exit animation. `index` null means closed. */
export default function ReelViewer({ index, onClose, onStep }: { index: number | null } & Omit<Props, 'index'>) {
  return <AnimatePresence>{index !== null && <Viewer index={index} onClose={onClose} onStep={onStep} />}</AnimatePresence>;
}
