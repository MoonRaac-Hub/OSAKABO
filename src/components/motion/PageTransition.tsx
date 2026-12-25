import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { PAGE_TRANSITION } from './motionConfig';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={PAGE_TRANSITION}
      className="min-w-0"
    >
      {children}
    </motion.div>
  );
}
