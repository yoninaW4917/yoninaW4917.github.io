import { useState } from 'react';
import { categories, timeOf, yearOf } from '../../content/achievements';
import type { Achievement } from '../../content/types';
import { formatSpan } from '../../lib/format';
import s from './Register.module.css';

/*
  The complete, accessible register: every entry, grouped by year, newest
  first. Each row opens in place to show the full description.
*/
export function Register({ items }: { items: Achievement[] }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const years = [...new Set(items.map(yearOf))].sort((a, b) => b - a);
  const label = (id: Achievement['category']) => categories.find((c) => c.id === id)?.label ?? id;

  if (!items.length) return <p className="soft">Nothing in this category yet.</p>;

  return (
    <div className={s.register}>
      {years.map((y) => {
        const rows = items.filter((a) => yearOf(a) === y).sort((a, b) => timeOf(b.date) - timeOf(a.date));
        return (
          <section key={y} className={s.year} aria-labelledby={`year-${y}`}>
            <h3 id={`year-${y}`} className={s.yearLabel}>
              {y}
              <span className="t-label mute">
                {rows.length} {rows.length === 1 ? 'entry' : 'entries'}
              </span>
            </h3>
            <ul role="list" className={s.rows}>
              {rows.map((a) => {
                const isOpen = open.has(a.id);
                return (
                  <li key={a.id} className={s.row} data-open={isOpen ? '' : undefined}>
                    <button
                      type="button"
                      className={s.rowButton}
                      aria-expanded={isOpen}
                      aria-controls={`detail-${a.id}`}
                      onClick={() => toggle(a.id)}
                    >
                      <span className={`${s.date} t-label`}>{formatSpan(a.date, a.until)}</span>
                      <span className={s.what}>
                        <span className={s.title}>{a.title}</span>
                        <span className={s.issuer}>{a.issuer}</span>
                      </span>
                      <span className={`${s.cat} t-label`}>
                        {label(a.category)}
                        {a.team && <span className={s.team}>Team</span>}
                      </span>
                      <span className={s.toggle} aria-hidden="true" />
                    </button>
                    <div id={`detail-${a.id}`} className={s.detail} role="region" aria-label={a.title} hidden={!isOpen}>
                      <div className={s.detailInner}>
                        <p>{a.narrative ?? a.summary}</p>
                        {a.team && (
                          <p className="t-small mute">A team result, credited to the whole team.</p>
                        )}
                        {a.link && (
                          <a href={a.link.href} target="_blank" rel="noreferrer" className="arrow-link">
                            {a.link.label}
                            <span className="arrow" data-dir="up-right" aria-hidden="true">
                              ↗
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
