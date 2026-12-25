import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { REVEAL_TRANSITION, VIEWPORT_CONFIG } from './motionConfig';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ ...REVEAL_TRANSITION, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
