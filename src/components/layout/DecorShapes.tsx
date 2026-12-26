import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface Shape {
  position: string;
  /** Kecepatan tambahan saat digulir: positif = lebih lambat dari isi halaman. */
  speed: number;
  viewBox: string;
  path: string;
  color: string;
}

const SHAPES: Shape[] = [
  {
    position: 'right-[-4%] top-[9%] w-[34vw] max-w-[360px]',
    speed: 0.18,
    viewBox: '0 0 400 140',
    path: 'M0 70 C 60 10, 150 10, 210 60 S 330 120, 400 40 L 400 140 L 0 140 Z',
    color: '#F9C7AE',
  },
  {
    position: 'hidden sm:block left-[-5%] top-[38%] w-[24vw] max-w-[260px]',
    speed: -0.1,
    viewBox: '0 0 200 100',
    path: 'M0 100 A100 100 0 0 1 200 100 Z',
    color: '#F4B9C9',
  },
  {
    position: 'right-[5%] top-[70%] w-[30vw] max-w-[320px]',
    speed: 0.22,
    viewBox: '0 0 200 120',
    path: 'M8 96 Q 100 -14 192 96 Q 100 150 8 96 Z',
    color: '#F7D3A6',
  },
  {
    position: 'left-[6%] top-[92%] w-[22vw] max-w-[240px]',
    speed: 0.12,
    viewBox: '0 0 300 120',
    path: 'M0 80 C 80 20, 160 20, 230 70 S 290 110, 300 60 L 300 120 L 0 120 Z',
    color: '#F9B8A3',
  },
];

function DecorShape({ shape }: { shape: Shape }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) => value * shape.speed);
  const [, , vw, vh] = shape.viewBox.split(' ').map(Number);

  return (
    <motion.svg
      viewBox={shape.viewBox}
      style={{ y: reduce ? 0 : y, aspectRatio: `${vw} / ${vh}` }}
      className={`absolute h-auto ${shape.position}`}
    >
      <path d={shape.path} fill={shape.color} />
    </motion.svg>
  );
}

/** Bidang pastel solid yang menempel pada isi halaman: ikut naik saat digulir, dengan sedikit parallax. */
export function DecorShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {SHAPES.map((shape) => (
        <DecorShape key={shape.color} shape={shape} />
      ))}
    </div>
  );
}
