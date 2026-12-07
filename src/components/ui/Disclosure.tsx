import type { ReactNode } from 'react';
import styles from './Disclosure.module.css';

type Props = {
  label: string;
  /** Short hint on the right, e.g. "4 steps" */
  hint?: string;
  className?: string;
  children: ReactNode;
};

/*
  Progressive disclosure: detail that matters, kept one click away.
  A native <details>, so it works with the keyboard, screen readers and
  find-in-page without any script.
*/
export function Disclosure({ label, hint, className, children }: Props) {
  return (
    <details className={[styles.details, className].filter(Boolean).join(' ')}>
      <summary className={`${styles.summary} t-label`}>
        <span className={styles.label}>{label}</span>
        {hint && <span className="mute">{hint}</span>}
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
