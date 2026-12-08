import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router';
import { collection, writing } from '../../content/writing';
import type { WritingEntry } from '../../content/types';
import { usePageTheme } from '../../lib/theme';
import { useDocumentMeta } from '../../lib/useDocumentMeta';
import { useMarkVisited, useReturnTo } from '../../lib/journey';
import { formatDate } from '../../lib/format';
import { Datum } from '../../components/ui/Datum';
import { RevealLines } from '../../components/ui/RevealLines';
import NotFound from '../NotFound';
import { Motif } from './Motif';
import s from './WritingReader.module.css';

/*
  The reading view. Text comes from src/content/essays/<slug>.md exactly as
  written: paragraphs split on blank lines, nothing else parsed. The page is
  deliberately bare: a title, the text, a thin progress line with the datum at
  its head, and a way on to the next piece.
*/
const texts = import.meta.glob<string>('../../content/essays/*.md', { query: '?raw', import: 'default', eager: true });
const textOf = (slug: string) => texts[`../../content/essays/${slug}.md`];
const paragraphs = (raw: string) =>
  raw
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

export default function WritingReader() {
  const { slug = '' } = useParams();
  const entry = writing.find((w) => w.slug === slug);
  if (!entry) return <NotFound />;
  return <Reader key={entry.slug} entry={entry} />;
}

function Progress({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = target.current;
    const b = bar.current;
    if (!el || !b) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight * 0.6;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
      b.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [target]);
  return (
    <div ref={bar} className={s.progress} aria-hidden="true">
      <span className={s.progressLine} />
      <span className={s.progressHead} />
    </div>
  );
}

function Reader({ entry }: { entry: WritingEntry }) {
  usePageTheme('paper');
  useDocumentMeta(`/creative/writing/${entry.slug}`, {
    title: `${entry.title} — Yonina Wu`,
    description: entry.description,
  });
  useMarkVisited('expression');
  const up = useReturnTo('/creative#writing', 'studio');
  const bodyRef = useRef<HTMLDivElement>(null);
  const raw = textOf(entry.slug);
  const body = raw ? paragraphs(raw) : [];

  const series = writing.filter((w) => w.collection === entry.collection);
  const next = series.length > 1 ? series[(series.findIndex((w) => w.slug === entry.slug) + 1) % series.length] : null;
  const inCollection = entry.collection === 'between-moments';

  return (
    <main data-theme="paper" className={s.page}>
      {body.length > 0 && <Progress target={bodyRef} />}
      <article className={`${s.article} wrap`}>
        <Link {...up} className={`${s.back} arrow-link`}>
          <span className="arrow" data-dir="left" aria-hidden="true">
            ←
          </span>
          {inCollection ? collection.title : 'Writing'}
        </Link>

        <header className={s.head}>
          {entry.motif && (
            <div className={s.motif}>
              <Motif kind={entry.motif} size="reader" />
            </div>
          )}
          <p className={`${s.meta} t-label`}>
            <Datum size="0.6rem" transitionName="datum" />
            <span>{entry.kind}</span>
            {entry.date && <time dateTime={entry.date}>{formatDate(entry.date)}</time>}
          </p>
          <h1 className={s.title} style={{ viewTransitionName: `essay-${entry.slug}` }}>
            <RevealLines text={entry.title} />
          </h1>
          {body.length === 0 && <p className={s.standfirst}>{entry.description}</p>}
        </header>

        {body.length > 0 ? (
          <div ref={bodyRef} className={s.body}>
            {body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <Datum size="0.5rem" className={s.end} />
          </div>
        ) : (
          entry.source && (
            <div className={s.elsewhere}>
              <p className="soft">{entry.source.label}.</p>
              <a href={entry.source.href} target="_blank" rel="noreferrer" className={`${s.readThere} arrow-link`}>
                Read the essay
                <span className="arrow" data-dir="up-right" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          )
        )}

        <nav className={s.after} aria-label="Continue reading">
          {next && (
            <Link to={`/creative/writing/${next.slug}`} viewTransition className={s.next}>
              <span className="t-label mute">Next</span>
              <span className={s.nextTitle}>{next.title}</span>
            </Link>
          )}
          <Link {...up} className="arrow-link">
            <span className="arrow" data-dir="left" aria-hidden="true">
              ←
            </span>
            Back to the studio
          </Link>
        </nav>
      </article>
    </main>
  );
}
