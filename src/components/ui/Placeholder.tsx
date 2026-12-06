import { useId } from 'react';
import styles from './Placeholder.module.css';

type Props = {
  /** What belongs here, e.g. "Artwork" */
  label: string;
  /** Where the real asset goes */
  hint?: string;
  ratio?: string;
  variant?: 'frame' | 'reel' | 'document';
  className?: string;
};

/*
  A designed stand-in for an asset that hasn't been supplied yet. It is clearly
  marked, so it is never mistaken for real work, and it keeps the layout's
  proportions so swapping in the real file causes no shift.
*/
export function Placeholder({ label, hint, ratio = '4 / 5', variant = 'frame', className }: Props) {
  const id = `hatch${useId().replace(/:/g, '')}`;
  return (
    <div className={[styles.ph, styles[variant], className].filter(Boolean).join(' ')} style={{ aspectRatio: ratio }}>
      <svg className={styles.hatch} aria-hidden="true">
        <defs>
          <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="9" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      <span className={styles.corner} data-pos="tl" />
      <span className={styles.corner} data-pos="tr" />
      <span className={styles.corner} data-pos="bl" />
      <span className={styles.corner} data-pos="br" />
      <span className={styles.caption}>
        <span className="placeholder-flag">Placeholder</span>
        <span className={styles.label}>{label}</span>
        {hint && <span className={styles.hint}>{hint}</span>}
      </span>
    </div>
  );
}
