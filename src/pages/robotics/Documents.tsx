import { documents, type RoboticsDocument } from '../../content/robotics';
import { formatDate } from '../../lib/format';
import s from './Documents.module.css';

/*
  The two documents, presented as drawing sheets that open the document
  itself. The sheet leads with my role; the page count is small print. When a
  real cover image is added (see content/robotics.ts) it replaces the sheet.
*/

function Sheet({ d }: { d: RoboticsDocument }) {
  if (d.cover) {
    return <img src={d.cover} alt={`Cover of ${d.title}`} className={s.coverImg} loading="lazy" decoding="async" />;
  }
  return (
    <div className={s.sheet} aria-hidden="true">
      <span className={s.sheetCode}>{d.code}</span>
      <span className={s.sheetTitle}>{d.title}</span>
      <span className={s.sheetRule} />
      <span className={s.sheetRole}>{d.role.split(':')[0]}</span>
      <span className={s.sheetBlock}>
        <span>FRC 5409</span>
        <span>{d.pages} pp.</span>
        <span>{formatDate(d.published, 'short')}</span>
      </span>
    </div>
  );
}

export function Documents() {
  return (
    <div className="wrap">
      <ul role="list" className={s.docs}>
        {documents.map((d) => (
          <li key={d.id} className={s.doc}>
            <a href={d.document.href} target="_blank" rel="noreferrer" className={s.sheetLink} tabIndex={-1} aria-hidden="true">
              <Sheet d={d} />
            </a>
            <div className={s.body}>
              <p className="t-label soft">
                <span className={s.code}>{d.code}</span> · {d.kind}
              </p>
              <h3 className={s.title}>{d.title}</h3>
              <div className={s.links}>
                <a href={d.document.href} target="_blank" rel="noreferrer" className="arrow-link">
                  {d.document.label}
                  <span className="arrow" data-dir="up-right" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a href={d.forum.href} target="_blank" rel="noreferrer" className="arrow-link">
                  {d.forum.label}
                  <span className="arrow" data-dir="up-right" aria-hidden="true">
                    ↗
                  </span>
                </a>
                {d.pdf && (
                  <a href={d.pdf} className="arrow-link" download>
                    Download PDF
                    <span className="arrow" aria-hidden="true">
                      ↓
                    </span>
                  </a>
                )}
              </div>
              <dl className={s.facts}>
                <div>
                  <dt className="t-label mute">Role</dt>
                  <dd>{d.role}</dd>
                </div>
                <div>
                  <dt className="t-label mute">Length</dt>
                  <dd>{d.pages} pages</dd>
                </div>
                <div>
                  <dt className="t-label mute">Published</dt>
                  <dd>{formatDate(d.published)}</dd>
                </div>
                <div>
                  <dt className="t-label mute">Forum views</dt>
                  <dd>
                    {d.views} <span className="mute">as of {d.viewsAsOf}</span>
                  </dd>
                </div>
              </dl>
              <p className={s.summary}>{d.summary}</p>

              <div className={s.contents}>
                <p className="t-label mute">Covers</p>
                <ul role="list">
                  {d.contents.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              {d.reception && (
                <p className={s.reception}>
                  <span className="t-label mute">On the forum</span>
                  {d.reception}
                </p>
              )}

            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
