import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { artworks } from '../../content/artwork';
import type { Artwork } from '../../content/types';
import { Placeholder } from '../../components/ui/Placeholder';
import { useDialog } from '../../lib/useDialog';
import s from './Creative.module.css';

/*
  Drawings hung as plates. A plate with an image opens full screen, the
  thumbnail growing into place; arrow keys move between works. Plates still
  waiting for an image are marked placeholders and are not interactive.
*/

const spring = { type: 'spring', stiffness: 260, damping: 30 } as const;
const hung = artworks.filter((a) => a.image.src);

const caption = (a: Artwork) => [a.title, a.year, a.medium, a.dimensions].filter(Boolean).join(' · ');

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const art = hung[index]!;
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
    <div ref={ref} className={s.lightbox} role="dialog" aria-modal="true" aria-label={caption(art)}>
      <motion.div
        className={s.lightboxBackdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.img
        key={art.id}
        layoutId={`plate-${art.id}`}
        transition={spring}
        src={art.image.src!}
        alt={art.image.alt}
        className={s.lightboxImg}
      />
      <motion.div className={s.lightboxBar} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <p className={s.lightboxCaption}>
          <span className="t-label">
            {index + 1} / {hung.length}
          </span>
          <span>{caption(art)}</span>
          {art.note && <span className="soft t-small">{art.note}</span>}
        </p>
        <div className={s.lightboxNav}>
          {hung.length > 1 && (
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

export function Exhibition() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + hung.length) % hung.length)), []);
  const openId = open !== null ? hung[open]?.id : null;

  return (
    <div className="wrap">
      <ul role="list" className={s.plates}>
        {artworks.map((a) => {
          const k = hung.findIndex((h) => h.id === a.id);
          return (
            <li key={a.id} className={s.plate}>
              <figure>
                {a.image.src ? (
                  <button type="button" className={s.plateButton} onClick={() => setOpen(k)} aria-haspopup="dialog">
                    <motion.img
                      layoutId={`plate-${a.id}`}
                      transition={spring}
                      src={a.image.src}
                      alt={a.image.alt}
                      width={a.image.width}
                      height={a.image.height}
                      loading="lazy"
                      decoding="async"
                      className={s.plateImg}
                      style={{ visibility: openId === a.id ? 'hidden' : 'visible' }}
                    />
                    <span className="visually-hidden">: view full screen</span>
                  </button>
                ) : (
                  <Placeholder label={a.title} hint="Drawing to come" ratio={`${a.image.width ?? 4} / ${a.image.height ?? 5}`} />
                )}
                <figcaption className={s.plateCaption}>
                  <span className="t-label mute">{a.title}</span>
                  {(a.year || a.medium) && <span className="t-small soft">{[a.year, a.medium].filter(Boolean).join(' · ')}</span>}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </div>
  );
}

