import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Tulisan besar samar yang berorbit mendatar saat digulir, sama di HP dan desktop.
 * Teks diulang beberapa kali agar selalu penuh di layar.
 */
export function ParallaxWord({ text, reverse = false }: { text: string; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-30%', '0%'] : ['0%', '-30%']);
  const loop = Array.from({ length: 4 }, () => text).join(' • ') + ' • ';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none -my-4 select-none overflow-x-clip whitespace-nowrap py-1 font-title text-[9.4vw] lg:text-[clamp(4rem,17vw,12rem)] font-extrabold italic leading-none tracking-[-0.04em] text-fire/[0.1]"
    >
      <motion.span style={{ x: reduce ? 0 : x }} className="inline-block">
        {loop}
      </motion.span>
    </div>
  );
}
