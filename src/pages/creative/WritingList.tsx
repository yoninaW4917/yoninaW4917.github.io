import { Link } from 'react-router';
import { writing } from '../../content/writing';
import { formatDate } from '../../lib/format';
import s from './Creative.module.css';

/* The writing archive. Placeholders are listed, flagged, and not linked. */
export function WritingList() {
  return (
    <div className="wrap">
      <ol className={s.writing}>
        {writing.map((w) => {
          const body = (
            <>
              <span className={`${s.writingMeta} t-label`}>
                <span>{w.date ? formatDate(w.date) : 'Undated'}</span>
                <span>{w.kind}</span>
                {w.readingTime && <span>{w.readingTime}</span>}
              </span>
              <span className={s.writingTitle}>{w.title}</span>
              <span className={s.writingStandfirst}>{w.standfirst}</span>
            </>
          );
          return (
            <li key={w.slug} className={s.writingItem}>
              {w.placeholder ? (
                <div className={s.writingCard} data-placeholder="">
                  <span className="placeholder-flag">Placeholder</span>
                  {body}
                </div>
              ) : (
                <Link to={`/creative/writing/${w.slug}`} viewTransition className={s.writingCard}>
                  {body}
                  <span className={`${s.writingRead} arrow-link`}>
                    Read
                    <span className="arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
