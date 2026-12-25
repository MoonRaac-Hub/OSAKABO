import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Satu latar untuk seluruh halaman. Cahaya hangatnya bergeser dengan kecepatan berbeda
 * saat digulir (parallax), sehingga tidak ada garis atau potongan warna antar bagian.
 */
export function Backdrop() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const slow = useTransform(scrollYProgress, [0, 1], ['0vh', '38vh']);
  const rise = useTransform(scrollYProgress, [0, 1], ['18vh', '-55vh']);
  const low = useTransform(scrollYProgress, [0, 1], ['40vh', '-30vh']);
  const dots = useTransform(scrollYProgress, [0, 1], ['0px', '-160px']);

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
        className="glow absolute -right-[42vmax] top-[30vh] h-[76vmax] w-[76vmax] opacity-70"
      />
      <motion.div
        style={{ y: reduce ? 0 : low }}
        className="glow absolute -left-[36vmax] top-[62vh] h-[66vmax] w-[66vmax] opacity-55"
      />
    </div>
  );
}
