import type { ReactNode } from 'react';
import type { ThemeName } from '../../content/types';
import styles from './Section.module.css';

type Props = {
  id: string;
  /** Small index shown before the label, e.g. "01" or "Act II" */
  index?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  theme?: ThemeName;
  className?: string;
  children: ReactNode;
};

/*
  A room within a page: a labelled heading block, then free-form content. The
  section id doubles as an in-page anchor, so every heading can be linked to.
*/
export function Section({ id, index, label, title, intro, theme, className, children }: Props) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={[styles.section, className].filter(Boolean).join(' ')}
      data-theme={theme}
    >
      <div className={`${styles.head} wrap`}>
        <p className={`${styles.label} t-label`}>
          {index && <b>{index}</b>}
          <span>{label}</span>
        </p>
        <h2 id={headingId} className={`${styles.title} t-headline`}>
          {title}
        </h2>
        {intro && <div className={`${styles.intro} t-lede`}>{intro}</div>}
      </div>
      {children}
    </section>
  );
}
