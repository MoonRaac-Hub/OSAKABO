import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { REVEAL_TRANSITION, VIEWPORT_CONFIG } from './motionConfig';

const HIDDEN = {
  up: { opacity: 0, y: 26 },
  left: { opacity: 0, x: -36 },
  right: { opacity: 0, x: 36 },
  zoom: { opacity: 0, scale: 0.92, y: 14 },
} as const;

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: keyof typeof HIDDEN;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  from = 'up',
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={HIDDEN[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ ...REVEAL_TRANSITION, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
