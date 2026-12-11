import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { writing } from '../../content/writing';
import { formatDate } from '../../lib/format';
import { downState } from '../../lib/journey';
import { paragraphsOf } from './essayText';
import s from './Essays.module.css';

/*
  Essays. The writing is the page: a contents column naming each essay, and
  the selected essay set in full beside it, ready to read. One click switches
  essays (a tab list, with arrow keys); "Open the reading view" gives the same
  text on its own page with nothing around it. Other writing is listed below.
*/
const essays = writing
  .filter((w) => w.collection === 'between-moments')
  .map((w) => ({ ...w, body: paragraphsOf(w.slug) }))
  .filter((w) => w.body.length > 0);
const archive = writing.filter((w) => w.collection === 'archive');
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const minutes = (body: string[]) => Math.max(1, Math.round(body.join(' ').split(/\s+/).length / 200));

export function Essays() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (to: number) => {
    const n = (to + essays.length) % essays.length;
    setIndex(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => move(index + 1),
      ArrowRight: () => move(index + 1),
      ArrowUp: () => move(index - 1),
      ArrowLeft: () => move(index - 1),
      Home: () => move(0),
      End: () => move(essays.length - 1),
    };
    const fn = keys[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  return (
    <div className="wrap">
      <div className={s.layout}>
        {essays.length > 1 && (
          <div role="tablist" aria-label="Essays" aria-orientation="vertical" className={s.contents} onKeyDown={onKey}>
            {essays.map((e, i) => (
              <button
                key={e.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`essay-tab-${e.slug}`}
                aria-selected={i === index}
                aria-controls={`essay-${e.slug}`}
                tabIndex={i === index ? 0 : -1}
                className={s.tab}
                onClick={() => setIndex(i)}
              >
                <span className={`${s.num} t-label`}>{roman[i]}</span>
                <span className={s.tabTitle}>{e.title}</span>
                <span className={`${s.tabMeta} t-label`}>
                  {e.date && `${formatDate(e.date, 'short')} · `}
                  {minutes(e.body)} min read
                </span>
              </button>
            ))}
          </div>
        )}

        {essays.map((e, i) => (
          <article
            key={e.slug}
            id={`essay-${e.slug}`}
            role={essays.length > 1 ? 'tabpanel' : undefined}
            aria-labelledby={essays.length > 1 ? `essay-tab-${e.slug}` : undefined}
            hidden={i !== index}
            className={s.essay}
          >
            <header className={s.head}>
              <h3 className={s.title} style={i === index ? { viewTransitionName: `essay-${e.slug}` } : undefined}>
                {e.title}
              </h3>
              <p className={`${s.meta} t-label`}>
                {e.kind}
                {e.date && ` · ${formatDate(e.date)}`}
              </p>
            </header>
            <div className={s.body}>
              {e.body.map((p, k) => (
                <p key={k}>{p}</p>
              ))}
            </div>
            <Link to={`/creative/writing/${e.slug}`} state={downState('studio')} viewTransition className={`${s.open} arrow-link`}>
              Open the reading view
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </article>
        ))}
      </div>

      {archive.length > 0 && (
        <ul role="list" className={s.archive} aria-label="Other writing">
          {archive.map((w) => (
            <li key={w.slug}>
              <Link to={`/creative/writing/${w.slug}`} state={downState('studio')} viewTransition className={s.archiveLink}>
                <span className="t-label mute">{w.kind}</span>
                <span className={s.archiveTitle}>{w.title}</span>
                {w.date && <span className="t-label mute">{formatDate(w.date, 'short')}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
