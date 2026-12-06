import type { WritingEntry } from '../../content/types';
import s from './Motif.module.css';

/*
  Two atmospheres made from the datum, one per essay.

  passing — rows of dots sliding past at different speeds, as scenery does
            from a train window; one red dot stays still: the passenger.
  clock   — twenty dots in a ring. A red dot moves one place each second, so
            a full turn takes twenty seconds.

  Both are decoration only (aria-hidden), and both stop for reduced motion.
*/
export function Motif({ kind, size = 'preview' }: { kind: NonNullable<WritingEntry['motif']>; size?: 'preview' | 'reader' }) {
  if (kind === 'passing') {
    return (
      <span className={s.passing} data-size={size} aria-hidden="true">
        <span className={s.row} data-row="far" />
        <span className={s.row} data-row="mid" />
        <span className={s.row} data-row="near" />
        <span className={s.passenger} />
      </span>
    );
  }
  return (
    <span className={s.clock} data-size={size} aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} className={s.tick} style={{ ['--k' as string]: i }} />
      ))}
      <span className={s.hand} />
    </span>
  );
}
