import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';

/*
  Motion follows the visitor's reduced-motion setting. Wrap only the pages
  that use motion components, so pages without them never load the library.
*/
export function MotionScope({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
