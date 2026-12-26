import { useId, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const TONES = {
  peach: ['#F9C7AE', '#F7D3A6'],
  pink: ['#F4B9C9', '#F9C7AE'],
  apricot: ['#F7D3A6', '#F9B8A3'],
} as const;

interface RibbonProps {
  /** Sisi layar tempat pita keluar. Ujung satunya meruncing dan memudar. */
  side: 'left' | 'right';
  tone?: keyof typeof TONES;
}

/** Pita lengkung pastel di sela antar bagian, bergeser pelan saat digulir. */
export function Ribbon({ side, tone = 'peach' }: RibbonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const gradient = useId();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const [main, accent] = TONES[tone];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none relative -z-10 -my-8 flex overflow-x-clip py-3 lg:-my-14"
    >
      <motion.div
        style={{ y: reduce ? 0 : y }}
        className={`w-[68%] max-w-[560px] shrink-0 ${
          side === 'right' ? 'ml-auto -mr-[4%]' : '-ml-[4%] -scale-x-100'
        }`}
      >
        <svg viewBox="0 0 400 140" className="block aspect-[400/140] h-auto w-full">
          <defs>
            {[main, accent].map((color, index) => (
              <linearGradient
                key={index}
                id={`${gradient}-${index}`}
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="400"
              >
                <stop offset="0" stopColor={color} stopOpacity="0" />
                <stop offset="0.6" stopColor={color} stopOpacity="1" />
              </linearGradient>
            ))}
          </defs>
          <path
            d="M6 96 C 90 40, 160 40, 230 72 S 340 100, 400 40 L 400 82 C 340 138, 290 124, 220 96 S 90 62, 6 96 Z"
            fill={`url(#${gradient}-0)`}
          />
          <path
            d="M40 70 C 110 18, 180 16, 250 46 S 350 62, 400 12 L 400 22 C 350 76, 300 70, 240 54 S 120 28, 40 70 Z"
            fill={`url(#${gradient}-1)`}
          />
        </svg>
      </motion.div>
    </div>
  );
}
