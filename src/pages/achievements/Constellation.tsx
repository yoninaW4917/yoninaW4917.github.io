import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { categories, timeOf } from '../../content/achievements';
import type { Achievement } from '../../content/types';
import { formatSpan } from '../../lib/format';
import s from './Constellation.module.css';

/*
  The archive as a chart: one lane per category, time running left to right.
  Roles that span years are drawn as bars. Selecting a mark grows it into the
  detail card beneath the chart; the card shrinks back into its mark on close.
*/

const START = 2022;
const END = 2027;
const pct = (t: number) => ((t - START) / (END - START)) * 100;
const YEARS = Array.from({ length: END - START + 1 }, (_, i) => START + i);
const spring = { type: 'spring', stiffness: 300, damping: 34 } as const;

type Placed = Achievement & { x: number; end: number | null; dy: number };

/** Spread marks that would land on the same spot (e.g. eight 2026 scholarships). */
function place(items: Achievement[]): Placed[] {
  const groups = new Map<string, Achievement[]>();
  for (const a of items) {
    const key = `${a.category}:${timeOf(a.date).toFixed(2)}`;
    groups.set(key, [...(groups.get(key) ?? []), a]);
  }
  const out: Placed[] = [];
  for (const group of groups.values()) {
    const spread = Math.min(0.09, 0.7 / group.length);
    group.forEach((a, k) => {
      const t = timeOf(a.date) + (k - (group.length - 1) / 2) * spread;
      const end = a.until ? (a.until === 'present' ? END - 0.08 : timeOf(a.until)) : null;
      out.push({ ...a, x: pct(t), end: end !== null ? pct(end) : null, dy: 0 });
    });
  }
  // Roles that overlap in one lane are drawn as parallel bars, a few pixels apart
  for (const lane of new Set(out.map((a) => a.category))) {
    const spans = out.filter((a) => a.category === lane && a.end !== null).sort((a, b) => a.x - b.x);
    spans.forEach((a, k) => {
      a.dy = (k - (spans.length - 1) / 2) * 6;
    });
  }
  return out;
}

export function Constellation({ items }: { items: Achievement[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const lanes = useMemo(() => categories.filter((c) => items.some((a) => a.category === c.id)), [items]);
  const placed = useMemo(() => place(items), [items]);
  const current = placed.find((a) => a.id === selected) ?? null;

  return (
    <div className={s.root}>
      <div className={s.chart} style={{ ['--lanes' as string]: lanes.length }}>
        <div className={s.years} aria-hidden="true">
          {YEARS.map((y) => (
            <span key={y} className={s.year} style={{ left: `${pct(y)}%` }}>
              {y < END ? y : null}
            </span>
          ))}
        </div>
        {lanes.map((lane) => (
          <div key={lane.id} className={s.lane} role="group" aria-label={lane.label}>
            <span className={`${s.laneLabel} t-label`}>{lane.label}</span>
            <div className={s.track}>
              {placed
                .filter((a) => a.category === lane.id && a.end !== null)
                .map((a) => (
                  <span
                    key={`${a.id}-span`}
                    className={s.span}
                    style={{ left: `${a.x}%`, width: `${a.end! - a.x}%`, marginTop: a.dy }}
                    aria-hidden="true"
                  />
                ))}
              {placed
                .filter((a) => a.category === lane.id)
                .map((a) => (
                  <div
                    key={a.id}
                    className={s.markWrap}
                    style={{ left: `${a.x}%`, marginTop: a.dy }}
                    data-edge={a.x > 72 ? 'end' : a.x < 12 ? 'start' : undefined}
                  >
                    <button
                      type="button"
                      className={s.mark}
                      data-team={a.team ? '' : undefined}
                      data-highlight={a.highlight ? '' : undefined}
                      aria-expanded={selected === a.id}
                      aria-controls="constellation-card"
                      onClick={() => setSelected((cur) => (cur === a.id ? null : a.id))}
                    >
                      <motion.span
                        layoutId={`ach-${a.id}`}
                        transition={spring}
                        className={s.dot}
                        style={{ borderRadius: 999, visibility: selected === a.id ? 'hidden' : 'visible' }}
                      />
                      <span className={s.tip}>
                        <span className={s.tipDate}>{formatSpan(a.date, a.until)}</span>
                        {a.title}
                      </span>
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <p className={`${s.key} t-label mute`}>
        <span className={s.keyItem}>
          <span className={s.dot} data-k="solid" aria-hidden="true" /> Award or result
        </span>
        <span className={s.keyItem}>
          <span className={s.dot} data-k="team" aria-hidden="true" /> Team result
        </span>
        <span className={s.keyItem}>
          <span className={s.keyBar} aria-hidden="true" /> Ongoing role
        </span>
      </p>

      <div id="constellation-card" className={s.cardSlot} aria-live="polite">
        <AnimatePresence initial={false}>
          {current && (
            <motion.article
              key={current.id}
              layoutId={`ach-${current.id}`}
              transition={spring}
              className={s.card}
              style={{ borderRadius: 2 }}
            >
              <motion.div
                className={s.cardInner}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.16, duration: 0.25 } }}
                exit={{ opacity: 0, transition: { duration: 0.08 } }}
              >
                <div className={s.cardHead}>
                  <p className="t-label soft">
                    {categories.find((c) => c.id === current.category)?.label} · {formatSpan(current.date, current.until)}
                    {current.team && ' · Team result'}
                  </p>
                  <button type="button" className={`${s.close} t-label`} onClick={() => setSelected(null)}>
                    Close <span aria-hidden="true">×</span>
                  </button>
                </div>
                <h3 className={s.cardTitle}>{current.title}</h3>
                <p className="t-label mute">{current.issuer}</p>
                <p className={s.cardText}>{current.narrative ?? current.summary}</p>
                {current.link && (
                  <a href={current.link.href} target="_blank" rel="noreferrer" className="arrow-link">
                    {current.link.label}
                    <span className="arrow" data-dir="up-right" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
        {!current && <p className={`${s.empty} soft`}>Select any mark to read about it.</p>}
      </div>
    </div>
  );
}
