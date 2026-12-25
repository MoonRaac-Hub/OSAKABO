import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SITE_CONFIG } from '../../data/site';
import { HeroEmbers } from './HeroEmbers';
import { ActionButton } from '../ui/ActionButton';
import { CINEMATIC_EASE } from '../motion/motionConfig';

export function HeroSection() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const watermarkY = useTransform(scrollY, [0, 800], [0, 140]);
  const artY = useTransform(scrollY, [0, 800], [0, 90]);

  return (
    <section
      aria-label="Pembuka OSAKABO Hub & Connect"
      className="relative"
    >
      <HeroEmbers />

      {/* Refined curved geometric arc + minimal bottom-right warm accent ribbon */}
      <motion.div
        style={{ y: reduce ? 0 : artY }}
        className="fade-bottom pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
        aria-hidden="true"
      >
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroRibbon" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9A3400" stopOpacity="0.6" />
            <stop offset="52%" stopColor="#FF690D" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FF9A43" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="heroArc" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5F5F3" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F5F5F3" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <path
          d="M1110 -40 C985 170 865 445 730 720"
          fill="none"
          stroke="url(#heroArc)"
          strokeWidth="1"
        />
        {/* Selective warm ribbon at bottom right edge */}
        <path
          d="M1125 720 C1210 615 1280 515 1375 495 C1410 488 1430 495 1440 505 L1440 720 Z"
          fill="url(#heroRibbon)"
          opacity="0.78"
        />
        <path
          d="M1230 720 C1295 655 1355 595 1440 580 L1440 720 Z"
          fill="#08090B"
          fillOpacity="0.62"
        />
      </svg>
      </motion.div>

      {/* Watermark Typography — WAJIB dipisah OSA / KABO, BUKAN OSAK / ABO */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.0, ease: CINEMATIC_EASE }}
        style={{ y: reduce ? 0 : watermarkY }}
        className="pointer-events-none select-none absolute hidden lg:flex -right-3 sm:right-2 lg:right-4 top-1/2 -translate-y-1/2 flex-col items-end font-display font-bold italic tracking-[-0.055em] leading-[0.82] text-[#F5F5F3]/[0.035] lg:text-[#F5F5F3]/[0.055]"
        aria-hidden="true"
      >
        <span className="text-[clamp(6.8rem,23vw,20rem)]">OSA</span>
        <span className="text-[clamp(6.8rem,23vw,20rem)]">KABO</span>
      </motion.div>

      {/* Main Content: terpusat di HP, dua kolom di desktop */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-[1320px] flex-col justify-center px-5 pb-6 pt-4 sm:px-8 lg:block lg:min-h-0 lg:px-12 lg:pt-28 lg:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 text-center lg:col-span-8 lg:text-left">
            {/* Logo menyala: pusat perhatian di HP */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
              className="relative mx-auto mb-5 flex aspect-square h-[clamp(6rem,calc(100svh-34rem),14rem)] items-center justify-center lg:hidden"
            >
              <span aria-hidden="true" className="flame-glow absolute inset-[-18%] rounded-full" />
              <span aria-hidden="true" className="flame-ring absolute inset-0 rounded-full" />
              <span aria-hidden="true" className="flame-ring flame-ring-reverse absolute inset-[9%] rounded-full opacity-50" />
              <img
                src="/assets/logos/osakabo-hero.webp"
                width={340}
                height={400}
                alt=""
                fetchPriority="high"
                className="relative h-[72%] w-auto drop-shadow-[0_8px_24px_rgba(255,105,13,0.45)]"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: CINEMATIC_EASE }}
              className="mb-3 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF9A43] sm:text-xs lg:mb-6 lg:tracking-[0.28em]"
            >
              {SITE_CONFIG.shortOrg}
              <span className="hidden lg:inline text-[#A5A5A5]">
                {' '}
                • PERIODE {SITE_CONFIG.period}
              </span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.16, ease: CINEMATIC_EASE }}
              className="display-editorial select-text"
            >
              <span className="block text-[clamp(3.4rem,17.5vw,7.5rem)] text-[#F5F5F3] lg:text-[clamp(3.15rem,11.2vw,6.85rem)]">
                OSAKABO<span className="text-[#FF9A43]">.</span>
              </span>
              <span className="mt-1 block text-[clamp(1.9rem,9.6vw,4.2rem)] text-[#FF690D] sm:mt-1.5 lg:text-[clamp(2.35rem,8.4vw,5.45rem)]">
                HUB &amp; CONNECT.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: CINEMATIC_EASE }}
              className="mx-auto mt-4 max-w-[30ch] font-body text-[15px] leading-relaxed text-[#F5F5F3]/82 sm:max-w-lg sm:text-lg lg:mx-0 lg:mt-8"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.34, ease: CINEMATIC_EASE }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#FF690D]/40 bg-[#FF690D]/10 px-4 py-2 font-body text-xs font-semibold text-[#F5F5F3] lg:hidden [@media(max-height:680px)]:hidden"
            >
              <Flame aria-hidden="true" className="h-3.5 w-3.5 text-[#FF9A43]" />
              {SITE_CONFIG.theme} • {SITE_CONFIG.period}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.42, ease: CINEMATIC_EASE }}
              className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3 lg:hidden"
            >
              <Link
                to="/tentang"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#FF690D] px-4 font-body text-sm font-bold text-[#08090B] shadow-[0_10px_28px_rgba(255,105,13,0.35)] active:scale-95"
              >
                Kenali Kami
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                to="/tentang#kepengurusan"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/20 bg-white/[0.05] px-4 font-body text-sm font-semibold text-[#F5F5F3] backdrop-blur-md active:scale-95"
              >
                Lihat Pengurus
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.32, ease: CINEMATIC_EASE }}
              className="mt-11 hidden flex-wrap items-center gap-6 lg:flex"
            >
              <ActionButton
                to="/tentang"
                label="Jelajahi Lebih Lanjut"
                variant="circle-arrow"
              />
            </motion.div>
          </div>

          {/* Right editorial motto column (Desktop & Tablet) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: CINEMATIC_EASE }}
            className="hidden lg:flex lg:col-span-4 lg:justify-end"
          >
            <div className="border-l border-white/15 pl-7 py-2 max-w-[260px]">
              <span className="block h-[2px] w-10 bg-[#FF690D] mb-5" aria-hidden="true" />
              <div className="space-y-1.5 font-body text-[13px] font-medium tracking-[0.24em] uppercase text-[#F5F5F3]/90">
                {SITE_CONFIG.heroMotto.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <p className="mt-6 font-body text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5]">
                Tema: {SITE_CONFIG.theme}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
