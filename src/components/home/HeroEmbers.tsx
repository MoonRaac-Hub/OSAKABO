import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Percikan bara yang naik pelan di area hero. Kanvas kecil tanpa pustaka tambahan. */
export function HeroEmbers() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || reduce) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let last = 0;

    const spawn = (anywhere: boolean) => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 8,
      r: 0.6 + Math.random() * 1.7,
      speed: 12 + Math.random() * 30,
      sway: 6 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
    });
    let embers: ReturnType<typeof spawn>[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = canvas.clientWidth;
      const nextHeight = canvas.clientHeight;
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      embers = Array.from({ length: width < 768 ? 26 : 55 }, () => spawn(true));
    };

    const draw = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;
      ctx.clearRect(0, 0, width, height);
      embers.forEach((ember, i) => {
        ember.y -= ember.speed * dt;
        ember.phase += dt;
        if (ember.y < -8) embers[i] = spawn(false);
        const x = ember.x + Math.sin(ember.phase) * ember.sway;
        const alpha = Math.min(1, ember.y / (height * 0.7)) * (0.55 + 0.45 * Math.sin(ember.phase * 3));
        if (alpha <= 0) return;
        ctx.fillStyle = `rgba(255, 138, 46, ${alpha * 0.16})`;
        ctx.beginPath();
        ctx.arc(x, ember.y, ember.r * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 170, 90, ${alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(x, ember.y, ember.r, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = window.requestAnimationFrame(draw);
    };

    const sync = () => {
      window.cancelAnimationFrame(frame);
      if (visible && !document.hidden) {
        last = performance.now();
        frame = window.requestAnimationFrame(draw);
      }
    };

    const resizer = new ResizeObserver(resize);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize();
    resizer.observe(canvas);
    watcher.observe(canvas);
    document.addEventListener('visibilitychange', sync);

    return () => {
      window.cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [reduce]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
