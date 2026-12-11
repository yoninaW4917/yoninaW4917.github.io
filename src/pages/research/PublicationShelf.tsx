import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { publications } from '../../content/research';
import type { Publication } from '../../content/types';
import { formatDate } from '../../lib/format';
import { useDialog } from '../../lib/useDialog';
import s from './PublicationShelf.module.css';

/*
  The two papers as objects on a shelf. Each cover is generated (no stock
  imagery): a small diagram of the paper's argument. Each caption links
  straight to the paper; selecting the cover opens a summary panel, the
  cover itself growing into it.
*/

const spring = { type: 'spring', stiffness: 260, damping: 32 } as const;

/** Citation without an author line: the site never prints the legal name. */
const citation = (p: Publication) =>
  `${p.title}. ${p.journal} (${p.section}), ${formatDate(p.published)}. ${p.url}`;

function Glyph({ kind, systems }: { kind: Publication['cover']; systems?: string[] }) {
  if (kind === 'comparison') {
    const labels = (systems ?? ['A', 'B', 'C', 'D']).map((x) => x.slice(0, 2).toUpperCase());
    return (
      <svg viewBox="0 0 200 120" className={s.glyph} aria-hidden="true">
        <line x1="20" y1="60" x2="180" y2="60" className={s.glyphLine} />
        {labels.map((l, i) => {
          const x = 30 + i * 46.6;
          const focus = i === 0;
          return (
            <g key={l}>
              <circle cx={x} cy="60" r={focus ? 13 : 9} className={focus ? s.glyphFocus : s.glyphNode} />
              <text x={x} y={focus ? 92 : 88} className={s.glyphText} textAnchor="middle">
                {l}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 120" className={s.glyph} aria-hidden="true">
      <line x1="16" y1="60" x2="78" y2="60" className={s.glyphLine} />
      <path d="M78 60 C 110 60, 120 22, 184 22" className={s.glyphLine} />
      <path d="M78 60 L 184 60" className={s.glyphLine} />
      <path d="M78 60 C 110 60, 120 98, 184 98" className={s.glyphLine} />
      <circle cx="78" cy="60" r="7" className={s.glyphFocus} />
      <circle cx="184" cy="22" r="4.5" className={s.glyphNode} />
      <circle cx="184" cy="60" r="4.5" className={s.glyphNode} />
      <circle cx="184" cy="98" r="4.5" className={s.glyphNode} />
    </svg>
  );
}

function CoverFace({ p, n }: { p: Publication; n: number }) {
  return (
    <>
      <span className={s.coverTop}>
        <span>{p.journalShort} Reports</span>
        <span>{formatDate(p.published, 'short')}</span>
      </span>
      <Glyph kind={p.cover} systems={p.comparedSystems} />
      <span className={s.coverBottom}>
        <span className={s.coverNum}>Paper {n === 0 ? 'I' : 'II'}</span>
        <span className={s.coverTitle}>{p.title}</span>
      </span>
    </>
  );
}

function ReadingPanel({ p, n, onClose }: { p: Publication; n: number; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');
  useDialog(true, ref, onClose);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(citation(p));
      setCopied('done');
    } catch {
      setCopied('failed');
    }
  };

  return (
    <div className={s.layer} ref={ref}>
      <motion.div
        className={s.backdrop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.article
        layoutId={`paper-${p.id}`}
        transition={spring}
        className={s.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${p.id}-title`}
      >
        <motion.div
          className={s.panelInner}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.18, duration: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          <header className={s.panelHead}>
            <p className="t-label soft">
              Paper {n === 0 ? 'I' : 'II'} · {p.journal} · {p.section}
            </p>
            <button type="button" className={`${s.close} t-label`} onClick={onClose} data-autofocus="">
              Close <span aria-hidden="true">×</span>
            </button>
          </header>

          <h3 id={`${p.id}-title`} className={s.panelTitle}>
            {p.title}
          </h3>

          <dl className={s.facts}>
            <div>
              <dt className="t-label mute">Published</dt>
              <dd>{formatDate(p.published)}</dd>
            </div>
            <div>
              <dt className="t-label mute">Authorship</dt>
              <dd>Sole author</dd>
            </div>
            <div>
              <dt className="t-label mute">Apparatus</dt>
              <dd>{p.apparatus}</dd>
            </div>
          </dl>

          <div className={s.columns}>
            <div className={s.main}>
              <h4 className="t-label mute">In brief</h4>
              <p className={s.summary}>{p.summary}</p>
              {p.comparedSystems && (
                <>
                  <h4 className="t-label mute">Systems compared</h4>
                  <ul role="list" className={s.chips}>
                    {p.comparedSystems.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
              {p.keywords.length > 0 && (
                <>
                  <h4 className="t-label mute">Keywords</h4>
                  <ul role="list" className={s.chips}>
                    {p.keywords.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <div>
              <h4 className="t-label mute">Structure</h4>
              <ol className={s.outline}>
                {p.outline.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ol>
            </div>
          </div>

          <footer className={s.panelFoot}>
            <p className={s.citation}>
              <span className="t-label mute">Cite as</span>
              <span>{citation(p)}</span>
            </p>
            <div className={s.actions}>
              <a href={p.url} target="_blank" rel="noreferrer" className="arrow-link">
                Read the full paper on {p.journalShort}
                <span className="arrow" data-dir="up-right" aria-hidden="true">
                  ↗
                </span>
              </a>
              <button type="button" className="arrow-link" onClick={copy}>
                {copied === 'done' ? 'Citation copied' : 'Copy citation'}
                <span className="arrow" aria-hidden="true">
                  {copied === 'done' ? '✓' : '⧉'}
                </span>
              </button>
              <span className="visually-hidden" aria-live="polite">
                {copied === 'done' ? 'Citation copied to clipboard' : copied === 'failed' ? 'Copy failed. The citation text is shown above.' : ''}
              </span>
            </div>
          </footer>
        </motion.div>
      </motion.article>
    </div>
  );
}

export function PublicationShelf() {
  const [open, setOpen] = useState<string | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const index = publications.findIndex((p) => p.id === open);

  return (
    <div className={`${s.shelf} wrap`}>
      <ul role="list" className={s.covers}>
        {publications.map((p, i) => (
          <li key={p.id} className={s.item}>
            <motion.button
              type="button"
              layoutId={`paper-${p.id}`}
              transition={spring}
              className={s.cover}
              data-kind={p.cover}
              onClick={() => setOpen(p.id)}
              aria-haspopup="dialog"
              style={{ visibility: open === p.id ? 'hidden' : 'visible' }}
            >
              <CoverFace p={p} n={i} />
              <span className="visually-hidden">: open the reading panel</span>
            </motion.button>
            <div className={s.caption}>
              <p className={s.captionTitle}>{p.title}</p>
              <p className="t-label mute">
                {p.journal} · {formatDate(p.published, 'short')}
              </p>
              <a href={p.url} target="_blank" rel="noreferrer" className="arrow-link">
                Read the paper
                <span className="arrow" data-dir="up-right" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open && index >= 0 && <ReadingPanel key={open} p={publications[index]!} n={index} onClose={close} />}
      </AnimatePresence>
    </div>
  );
}
