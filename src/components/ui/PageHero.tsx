import type { ReactNode } from 'react';
import type { ChapterId } from '../../content/types';
import { useMarkVisited } from '../../lib/journey';
import { ReturnLink } from '../layout/ExhibitionEnd';
import { Datum } from './Datum';
import { RevealLines } from './RevealLines';
import styles from './PageHero.module.css';

type Props = {
  number: string;
  chapterId: ChapterId;
  kicker: string;
  title: string;
  lede?: ReactNode;
  meta?: { k: string; v: ReactNode }[];
  children?: ReactNode;
};

/*
  The opening of every dedicated page. The kicker and the datum share
  view-transition names with the homepage chapter they came from, so entering a
  room feels like stepping through its door rather than loading a new page.
  The way back to the tour comes first, before anything else on the page.
*/
export function PageHero({ number, chapterId, kicker, title, lede, meta, children }: Props) {
  useMarkVisited(chapterId);
  return (
    <header className={`${styles.hero} wrap`}>
      <div className={styles.top}>
        <ReturnLink chapter={chapterId} />
      </div>
      <p className={`${styles.kicker} t-label`}>
        <Datum size="0.7rem" transitionName="datum" />
        <span style={{ viewTransitionName: `kicker-${chapterId}` }}>
          {number} — {kicker}
        </span>
      </p>
      <h1 className={`${styles.title} t-headline`}>
        <RevealLines text={title} />
      </h1>
      {lede && <div className={`${styles.lede} t-lede`}>{lede}</div>}
      {meta && (
        <dl className={styles.meta}>
          {meta.map((m) => (
            <div key={m.k}>
              <dt className="t-label">{m.k}</dt>
              <dd>{m.v}</dd>
            </div>
          ))}
        </dl>
      )}
      {children}
    </header>
  );
}
