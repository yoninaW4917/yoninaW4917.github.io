import type { CSSProperties } from 'react';
import styles from './Datum.module.css';

/*
  The datum: the site's one recurring mark. A point of reference in a technical
  drawing, a single data point, a note head, a full stop. It travels between
  chapters on the homepage and anchors every page header.
*/
type Props = {
  size?: string;
  className?: string;
  style?: CSSProperties;
  /** Shared-element name for page transitions */
  transitionName?: string;
  /** Registers this element as a homepage datum anchor */
  anchor?: boolean;
};

export function Datum({ size = '0.22em', className, style, transitionName, anchor }: Props) {
  return (
    <span
      aria-hidden="true"
      className={[styles.datum, className].filter(Boolean).join(' ')}
      data-datum-anchor={anchor ? '' : undefined}
      style={{ width: size, height: size, viewTransitionName: transitionName, ...style }}
    />
  );
}
