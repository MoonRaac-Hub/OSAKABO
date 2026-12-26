import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Latar untuk seluruh halaman: cahaya hangat dan beberapa garis kecil berwarna pastel
 * yang bergeser pelan saat digulir (parallax). Garis dibuat sedikit agar tidak ramai.
 */
export function Backdrop() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const slow = useTransform(scrollYProgress, [0, 1], ['0vh', '38vh']);
  const rise = useTransform(scrollYProgress, [0, 1], ['18vh', '-55vh']);
  const low = useTransform(scrollYProgress, [0, 1], ['40vh', '-30vh']);
  const dots = useTransform(scrollYProgress, [0, 1], ['0px', '-160px']);
  const lineA = useTransform(scrollYProgress, [0, 1], ['0vh', '-30vh']);
  const lineB = useTransform(scrollYProgress, [0, 1], ['0vh', '-18vh']);
  const lineC = useTransform(scrollYProgress, [0, 1], ['0vh', '-44vh']);

  const lines = [
    {
      position: 'right-[-3%] top-[13%] w-[30vw] max-w-[320px]',
      path: 'M8 120 C 70 18, 150 18, 186 92 S 272 150, 296 40',
      color: '#F9B8A3',
      y: lineA,
    },
    {
      position: 'left-[-2%] top-[47%] w-[20vw] max-w-[220px]',
      path: 'M4 150 L 214 26',
      color: '#F7D3A6',
      y: lineB,
    },
    {
      position: 'right-[8%] top-[80%] w-[22vw] max-w-[240px]',
      path: 'M10 140 Q 130 -24 250 140',
      color: '#F4B9C9',
      y: lineC,
    },
  ];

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

      {lines.map((line) => (
        <motion.svg
          key={line.path}
          viewBox="0 0 300 160"
          fill="none"
          style={{ y: reduce ? 0 : line.y }}
          className={`absolute aspect-[300/160] h-auto ${line.position}`}
        >
          <path
            d={line.path}
            stroke={line.color}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </motion.svg>
      ))}
    </div>
  );
}
