import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

type Props = {
  as?: 'div' | 'li' | 'figure' | 'article' | 'section' | 'ol' | 'ul';
  /** Delay in ms, for gentle staggering of siblings */
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
};

/** True once the element has been on screen. */
export function useInView<T extends Element>(rootMargin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, inView]);
  return [ref, inView] as const;
}

/*
  Content settles into place the first time it is scrolled into view. The
  movement lives in base.css and is switched off for reduced motion.
*/
export function Reveal({ as = 'div', delay = 0, className, style, children, id }: Props) {
  const [ref, inView] = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ref,
      id,
      className,
      'data-reveal': '',
      'data-in': inView ? '' : undefined,
      style: delay ? { ...style, ['--reveal-delay' as string]: `${delay}ms` } : style,
    },
    children,
  );
}
