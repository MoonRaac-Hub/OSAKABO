import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../../data/site';
import { ActionButton } from '../ui/ActionButton';
import { CINEMATIC_EASE } from '../motion/motionConfig';

export function HeroSection() {
  return (
    <section
      aria-label="Pembuka OSAKABO Hub & Connect"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#08090B]"
    >
      {/* Subtle architectural corner lighting inspired directly by the reference */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-[420px] w-[480px] opacity-40"
        style={{
          background:
            'radial-gradient(circle at 25% 25%, rgba(255, 105, 13, 0.42) 0%, rgba(255, 105, 13, 0.08) 42%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grain opacity-60"
        aria-hidden="true"
      />

      {/* Refined curved geometric arc + minimal bottom-right warm accent ribbon */}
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
        {/* Subtle sweeping dark arc on right */}
        <path
          d="M960 -40 C860 190 920 440 1200 720 L1440 720 L1440 -40 Z"
          fill="#111316"
          fillOpacity="0.45"
        />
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

      {/* Watermark Typography — WAJIB dipisah OSA / KABO, BUKAN OSAK / ABO */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.0, ease: CINEMATIC_EASE }}
        className="pointer-events-none select-none absolute -right-3 sm:right-2 lg:right-4 top-1/2 -translate-y-1/2 flex flex-col items-end font-display font-bold italic tracking-[-0.055em] leading-[0.82] text-[#F5F5F3]/[0.055]"
        aria-hidden="true"
      >
        <span className="text-[clamp(6.8rem,23vw,20rem)]">OSA</span>
        <span className="text-[clamp(6.8rem,23vw,20rem)]">KABO</span>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-28 lg:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Primary typography column */}
          <div className="lg:col-span-8 min-w-0">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
              className="font-body text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#FF9A43] mb-5 sm:mb-6"
            >
              {SITE_CONFIG.shortOrg}
              <span className="hidden sm:inline text-[#A5A5A5]">
                {' '}
                • PERIODE {SITE_CONFIG.period}
              </span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: CINEMATIC_EASE }}
              className="display-editorial select-text"
            >
              <span className="block text-[clamp(3.15rem,11.2vw,6.85rem)] text-[#F5F5F3]">
                OSAKABO<span className="text-[#FF9A43]">.</span>
              </span>
              <span className="mt-1 sm:mt-1.5 block text-[clamp(2.35rem,8.4vw,5.45rem)] text-[#FF690D]">
                HUB &amp; CONNECT.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: CINEMATIC_EASE }}
              className="mt-6 sm:mt-8 max-w-lg font-body text-[15px] sm:text-lg leading-relaxed text-[#F5F5F3]/82"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.32, ease: CINEMATIC_EASE }}
              className="mt-9 sm:mt-11 flex flex-wrap items-center gap-6"
            >
              <ActionButton
                to="/tentang"
                label="Jelajahi Lebih Lanjut"
                variant="circle-arrow"
              />
            </motion.div>

            {/* Mobile-only compact theme indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-10 flex items-center gap-3 lg:hidden border-t border-white/[0.09] pt-5"
            >
              <span className="h-[2px] w-7 bg-[#FF690D] shrink-0" aria-hidden="true" />
              <p className="font-body text-[11px] font-medium tracking-[0.22em] uppercase text-[#A5A5A5]">
                Tema: <span className="text-[#F5F5F3]">{SITE_CONFIG.theme}</span> •{' '}
                {SITE_CONFIG.period}
              </p>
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
