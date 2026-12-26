import type { Transition } from 'framer-motion';

/**
 * Kurva easing sinematik halus untuk seluruh transisi OSAKABO.
 * Menggunakan cubic-bezier eksponensial lembut tanpa memantul berlebihan.
 */
export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PAGE_TRANSITION: Transition = {
  duration: 0.44,
  ease: CINEMATIC_EASE,
};

export const REVEAL_TRANSITION: Transition = {
  duration: 0.58,
  ease: CINEMATIC_EASE,
};

export const ACCORDION_TRANSITION: Transition = {
  duration: 0.38,
  ease: CINEMATIC_EASE,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.14 as const,
};
