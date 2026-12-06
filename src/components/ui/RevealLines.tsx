import { Fragment, useEffect, useRef, useState } from 'react';
import styles from './RevealLines.module.css';

/*
  Typography reveal: each word rises out of a mask when the heading first
  enters the viewport. Used only for page titles. Body text is never animated.
  Screen readers get the plain string.
*/
export function RevealLines({ text, as: Tag = 'span' }: { text: string; as?: 'span' | 'div' }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(' ');
  return (
    <Tag ref={ref as never} className={styles.root} data-shown={shown ? '' : undefined}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          // The space sits outside the inline-block mask, where it is not trimmed
          <Fragment key={i}>
            <span className={styles.mask}>
              <span className={styles.word} style={{ ['--i' as string]: i }}>
                {w}
              </span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
