import { Link, useParams } from 'react-router';
import { writing } from '../../content/writing';
import { usePageTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { formatDate } from '../../lib/format';
import { Datum } from '../../components/ui/Datum';
import { RevealLines } from '../../components/ui/RevealLines';
import { NextDoor } from '../../components/layout/NextDoor';
import NotFound from '../NotFound';
import s from './WritingReader.module.css';

/*
  The reading view for one essay. Pieces whose text is not yet on the site
  show their standfirst and link to where they were first published.
  Placeholder entries and unknown slugs are not pages.
*/
export default function WritingReader() {
  const { slug = '' } = useParams();
  const entry = writing.find((w) => w.slug === slug && !w.placeholder);
  if (!entry) return <NotFound />;
  return <Reader entry={entry} />;
}

function Reader({ entry }: { entry: (typeof writing)[number] }) {
  usePageTheme('paper');
  useDocumentMeta(`/creative/writing/${entry.slug}`, {
    title: `${entry.title} — Yonina Wu`,
    description: entry.standfirst,
  });

  return (
    <main data-theme="paper" className={s.page}>
      <article className={`${s.article} wrap`}>
        <Link to="/creative#writing" viewTransition className={`${s.back} arrow-link`}>
          <span className="arrow" data-dir="left" aria-hidden="true">
            ←
          </span>
          Writing
        </Link>

        <header className={s.head}>
          <p className={`${s.meta} t-label`}>
            <Datum size="0.6rem" transitionName="datum" />
            <span>{entry.kind}</span>
            {entry.date && <time dateTime={entry.date}>{formatDate(entry.date)}</time>}
            {entry.readingTime && <span>{entry.readingTime}</span>}
          </p>
          <h1 className={s.title}>
            <RevealLines text={entry.title} />
          </h1>
          <p className={s.standfirst}>{entry.standfirst}</p>
        </header>

        {entry.body.length > 0 ? (
          <div className={s.body}>
            {entry.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ) : (
          entry.source && (
            <div className={s.elsewhere}>
              <p className="soft">{entry.source.label}. The full text lives there.</p>
              <a href={entry.source.href} target="_blank" rel="noreferrer" className={`${s.readThere} arrow-link`}>
                Read the essay
                <span className="arrow" data-dir="up-right" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          )
        )}
      </article>

      <NextDoor number="05" title="Back to the studio" to="/creative#writing" />
    </main>
  );
}
