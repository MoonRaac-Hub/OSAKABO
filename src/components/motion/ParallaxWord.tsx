import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Tulisan besar samar yang bergeser ke samping saat digulir; penghubung antar bagian. */
export function ParallaxWord({ text, reverse = false }: { text: string; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-22%', '12%'] : ['12%', '-22%']);
  const y = useTransform(scrollYProgress, [0, 1], [22, -22]);
  // Di HP tulisan harus utuh, jadi parallax-nya naik-turun; di desktop bergeser ke samping.
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const update = () => setWide(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none -my-4 select-none overflow-x-clip whitespace-nowrap py-1 text-center font-display text-[9.4vw] lg:text-[clamp(4rem,17vw,12rem)] font-bold italic leading-none tracking-[-0.05em] text-[#F5F5F3]/[0.045]"
    >
      <motion.span
        style={{ x: reduce || !wide ? 0 : x, y: reduce || wide ? 0 : y }}
        className="inline-block pr-[0.1em]"
      >
        {text}
        <span className="hidden lg:inline"> • {text}</span>
      </motion.span>
    </div>
  );
}
