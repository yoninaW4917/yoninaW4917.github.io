import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { artworks, mediumLabel } from '../../content/artwork';
import type { Artwork } from '../../content/types';
import { formatDate } from '../../lib/format';
import { useDialog } from '../../lib/useDialog';
import s from './Sketchbook.module.css';

/*
  The Sketchbook. Works hang on a dark wall, each under its own pool of light.
  Graphite drawings are photographs of the open sketchbook on the desk and
  keep that setting; digital sketches keep their white ground. Selecting a
  work grows it into a full-screen view, uncropped. Arrow keys step through.
*/

const spring = { type: 'spring', stiffness: 240, damping: 30 } as const;
const when = (a: Artwork) => (a.date ? formatDate(a.date) : null);
const caption = (a: Artwork) => [a.title, when(a), mediumLabel[a.medium]].filter(Boolean).join(' · ');

function Viewer({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const art = artworks[index]!;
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
    <div ref={ref} className={s.viewer} role="dialog" aria-modal="true" aria-label={caption(art)}>
      <motion.div className={s.backdrop} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div className={s.stage}>
        <motion.img
          key={art.id}
          layoutId={`art-${art.id}`}
          transition={spring}
          src={art.image.src}
          alt={art.image.alt}
          width={art.image.width}
          height={art.image.height}
          className={s.full}
          data-medium={art.medium}
        />
      </div>
      <motion.div className={s.bar} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <p className={s.barCaption}>
          <span className={s.barTitle}>{art.title}</span>
          <span className="t-label">
            {[when(art), mediumLabel[art.medium]].filter(Boolean).join(' · ')}
          </span>
        </p>
        <div className={s.nav}>
          <span className="t-label">
            {index + 1} / {artworks.length}
          </span>
          {artworks.length > 1 && (
            <>
              <button type="button" className="arrow-link" onClick={() => onStep(-1)} aria-label="Previous work">
                <span className="arrow" data-dir="left" aria-hidden="true">
                  ←
                </span>
              </button>
              <button type="button" className="arrow-link" onClick={() => onStep(1)} aria-label="Next work">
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

export function Sketchbook() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + artworks.length) % artworks.length)), []);
  const openId = open !== null ? artworks[open]?.id : null;

  if (artworks.length === 0) return null;

  return (
    <div className={s.wall}>
      <ul role="list" className={s.hang}>
        {artworks.map((a, i) => (
          <li
            key={a.id}
            className={s.work}
            data-medium={a.medium}
            style={{ '--ratio': `${a.image.width} / ${a.image.height}` } as CSSProperties}
          >
            <figure>
              <button type="button" className={s.frame} onClick={() => setOpen(i)} aria-haspopup="dialog">
                <motion.img
                  layoutId={`art-${a.id}`}
                  transition={spring}
                  src={a.thumb}
                  alt={a.image.alt}
                  width={a.image.width}
                  height={a.image.height}
                  loading="lazy"
                  decoding="async"
                  className={s.img}
                  style={{ visibility: openId === a.id ? 'hidden' : 'visible' }}
                />
                <span className="visually-hidden">: view full screen</span>
              </button>
              <figcaption className={s.caption}>
                <span className={s.title}>{a.title}</span>
                <span className="t-label mute">{[when(a), mediumLabel[a.medium]].filter(Boolean).join(' · ')}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <AnimatePresence>{open !== null && <Viewer index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </div>
  );
}
