import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Tulisan besar samar yang bergeser ke samping saat digulir; penghubung antar bagian. */
export function ParallaxWord({ text, reverse = false }: { text: string; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-22%', '12%'] : ['12%', '-22%']);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none -my-4 select-none overflow-x-clip whitespace-nowrap py-1 text-center font-display text-[clamp(4rem,17vw,12rem)] font-bold italic leading-none tracking-[-0.05em] text-[#F5F5F3]/[0.045]"
    >
      <motion.span style={{ x: reduce ? 0 : x }} className="inline-block pr-4">
        {text}
      </motion.span>
    </div>
  );
}
