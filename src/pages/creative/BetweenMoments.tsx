import { Link } from 'react-router';
import { writing } from '../../content/writing';
import { formatDate } from '../../lib/format';
import { downState } from '../../lib/journey';
import { Motif } from './Motif';
import s from './Moments.module.css';

/*
  Between Moments. Each essay is a title, its atmosphere, and one line taken
  from the text: enough to want the rest. The full texts live in the reader.
  Other writing sits beneath, one line each.
*/
const essays = writing.filter((w) => w.collection === 'between-moments');
const archive = writing.filter((w) => w.collection === 'archive');

export function BetweenMoments() {
  return (
    <div className="wrap">
      <ol className={s.essays}>
        {essays.map((w) => (
          <li key={w.slug} className={s.essay}>
            <Link to={`/creative/writing/${w.slug}`} state={downState('studio')} viewTransition className={s.card}>
              <span className={s.motif}>{w.motif && <Motif kind={w.motif} />}</span>
              <span className={s.title} style={{ viewTransitionName: `essay-${w.slug}` }}>
                {w.title}
              </span>
              {w.excerpt && <span className={s.excerpt}>{w.excerpt}</span>}
              <span className={`${s.meta} t-label`}>
                {w.date && <span>{formatDate(w.date)}</span>}
                <span className={s.read}>
                  Read
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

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
