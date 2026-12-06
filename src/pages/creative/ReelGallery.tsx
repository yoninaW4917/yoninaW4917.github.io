import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { contentPractice, reelEmbedUrl, reels, reelUrl } from '../../content/reels';
import { formatDate } from '../../lib/format';
import { useDialog } from '../../lib/useDialog';
import s from './Creative.module.css';

/*
  Reels open one at a time in a viewer. Nothing is requested from Instagram
  until a visitor opens one, and nothing autoplays.
*/

const num = (i: number) => String(i + 1).padStart(2, '0');

function Viewer({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const reel = reels[index]!;
  useDialog(true, ref, onClose);

  useEffect(() => setLoaded(false), [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onStep]);

  return (
    <motion.div
      ref={ref}
      className={s.viewer}
      role="dialog"
      aria-modal="true"
      aria-label={`Reel ${num(index)} of ${reels.length}`}
      data-theme="screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className={s.viewerBar}>
        <p className="t-label">
          <span className={s.accent}>Reel {num(index)}</span> / {String(reels.length).padStart(2, '0')} ·{' '}
          {formatDate(reel.date)}
        </p>
        <button type="button" className={`${s.close} t-label`} onClick={onClose} data-autofocus="">
          Close <span aria-hidden="true">×</span>
        </button>
      </div>

      <div className={s.viewerStage}>
        <button type="button" className={s.step} onClick={() => onStep(-1)} aria-label="Previous reel">
          <span aria-hidden="true">←</span>
        </button>
        <div className={s.embed}>
          {!loaded && <p className={`${s.loading} t-label`}>Loading from Instagram…</p>}
          <iframe
            key={reel.shortcode}
            src={reelEmbedUrl(reel.shortcode)}
            title={reel.title ?? `Instagram reel ${num(index)} by ${contentPractice.handle}`}
            loading="eager"
            allow="encrypted-media; picture-in-picture; fullscreen"
            onLoad={() => setLoaded(true)}
          />
        </div>
        <button type="button" className={s.step} onClick={() => onStep(1)} aria-label="Next reel">
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className={s.viewerFoot}>
        <a href={reelUrl(reel.shortcode)} target="_blank" rel="noreferrer" className="arrow-link">
          Open on Instagram
          <span className="arrow" data-dir="up-right" aria-hidden="true">
            ↗
          </span>
        </a>
        <p className="t-label mute">Arrow keys move between reels · Esc closes</p>
      </div>
    </motion.div>
  );
}

export function ReelGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + reels.length) % reels.length)), []);

  return (
    <>
      <ul role="list" className={s.reels}>
        {reels.map((r, i) => (
          <li key={r.id}>
            <button type="button" className={s.reel} onClick={() => setOpen(i)} aria-haspopup="dialog">
              {r.poster.src ? (
                <img src={r.poster.src} alt="" loading="lazy" decoding="async" className={s.reelPoster} />
              ) : (
                <span className={s.reelScreen} aria-hidden="true">
                  <span className={s.reelPlay} />
                </span>
              )}
              <span className={s.reelMeta}>
                <span>{r.title ?? `Reel ${num(i)}`}</span>
                <span className={s.reelDate}>{formatDate(r.date, 'short')}</span>
              </span>
              <span className="visually-hidden">: play in the reel viewer</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={`${s.note} t-small mute`}>Opening a reel loads it from Instagram.</p>

      <AnimatePresence>{open !== null && <Viewer index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </>
  );
}
