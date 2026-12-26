import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Satu latar untuk seluruh halaman: cahaya, garis lengkung, dan gelombang yang bergeser
 * dengan kecepatan berbeda saat digulir (parallax). Tidak ada garis pemisah antar bagian.
 */
export function Backdrop() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const slow = useTransform(scrollYProgress, [0, 1], ['0vh', '38vh']);
  const rise = useTransform(scrollYProgress, [0, 1], ['18vh', '-55vh']);
  const low = useTransform(scrollYProgress, [0, 1], ['40vh', '-30vh']);
  const dots = useTransform(scrollYProgress, [0, 1], ['0px', '-160px']);
  const waveFar = useTransform(scrollYProgress, [0, 1], ['0vh', '-16vh']);
  const waveNear = useTransform(scrollYProgress, [0, 1], ['0vh', '-44vh']);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={{ y: reduce ? 0 : dots }}
        className="bg-grain absolute inset-x-0 top-0 h-[calc(100%+180px)] opacity-60"
      />
      <motion.div
        style={{ y: reduce ? 0 : slow }}
        className="glow absolute -left-[38vmax] -top-[34vmax] h-[80vmax] w-[80vmax] opacity-100"
      />
      <motion.div
        style={{ y: reduce ? 0 : rise }}
        className="glow-fire absolute -right-[42vmax] top-[30vh] h-[76vmax] w-[76vmax] opacity-80"
      />
      <motion.div
        style={{ y: reduce ? 0 : low }}
        className="glow absolute -left-[36vmax] top-[62vh] h-[66vmax] w-[66vmax] opacity-55"
      />

      <motion.svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ y: reduce ? 0 : waveFar }}
        className="absolute -inset-y-[12%] inset-x-0 h-[124%] w-full"
      >
        <defs>
          <linearGradient id="bg-wave-fill" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#FF690D" stopOpacity="0" />
            <stop offset="0.55" stopColor="#FF690D" stopOpacity="0.13" />
            <stop offset="1" stopColor="#FF3B1F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 560 C 200 400, 430 700, 760 540 S 1250 330, 1500 480 L 1500 900 L -60 900 Z"
          fill="url(#bg-wave-fill)"
        />
        <path
          d="M-60 600 C 220 440, 460 720, 790 575 S 1270 380, 1500 520"
          fill="none"
          stroke="#FF690D"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>

      <motion.svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ y: reduce ? 0 : waveNear }}
        className="absolute -inset-y-[12%] inset-x-0 h-[124%] w-full"
      >
        <path
          d="M-60 240 C 300 120, 520 360, 860 220 S 1300 60, 1500 190"
          fill="none"
          stroke="#FF3B1F"
          strokeOpacity="0.24"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M-60 272 C 300 152, 530 392, 865 252 S 1305 92, 1500 222"
          fill="none"
          stroke="#FF690D"
          strokeOpacity="0.16"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>
    </div>
  );
}
