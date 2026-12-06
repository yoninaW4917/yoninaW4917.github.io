import { useEffect, useRef } from 'react';
import s from './RoboticsPage.module.css';

/*
  A drafting-table detail: the pointer's position in page coordinates, read
  out in the corner like a CAD status bar. Decorative, so hidden from
  assistive technology, and only shown with a fine pointer.
*/
export function CursorReadout() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const pad = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, '0');
    const paint = () => {
      raf = 0;
      el.textContent = `X ${pad(x)}  Y ${pad(y)}`;
    };
    const onMove = (e: PointerEvent) => {
      x = e.pageX;
      y = e.pageY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className={s.readout} aria-hidden="true" />;
}
