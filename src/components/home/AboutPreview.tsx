import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_STATS } from '../../data/site';
import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from '../motion/motionConfig';
import { ScrollReveal } from '../motion/ScrollReveal';

/** Lambang tak hingga yang tergambar sendiri saat terlihat. */
function InfinityMark() {
  return (
    <>
      <span className="sr-only">tak terhingga</span>
      <svg viewBox="0 0 64 32" aria-hidden="true" className="h-[1em] w-[1.6em]" fill="none">
        <motion.path
          d="M32 16C26 8 21 6 15 6C9 6 5 10.5 5 16s4 10 10 10c6 0 11-2 17-10s11-10 17-10c6 0 10 4.500 10 10s-4 10-10 10c-6 0-11-2-17-10Z"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.3, ease: CINEMATIC_EASE }}
        />
      </svg>
    </>
  );
}

export function AboutPreview() {
  return (
    <section
      aria-labelledby="about-preview-heading"
      className="relative"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Heading */}
          <ScrollReveal from="left" className="lg:col-span-4">
            <p className="font-body text-[11px] font-semibold tracking-[0.26em] uppercase text-[#FF9A43] mb-3">
              Tentang Kami
            </p>
            <h2
              id="about-preview-heading"
              className="capitalize font-title text-[clamp(1.75rem,1rem+2.6vw,3.15rem)] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#F5F5F3]"
            >
              Mengenal
              <span className="block text-fire">
                OSAKABO<span className="text-[#FF9A43]">.</span>
              </span>
            </h2>
          </ScrollReveal>

          {/* Description */}
          <ScrollReveal
            delay={0.08}
            className="lg:col-span-4 lg:border-l lg:border-white/12 lg:pl-8"
          >
            <p className="font-body text-sm sm:text-[15px] leading-[1.75] text-[#F5F5F3]/80">
              OSIS dan MPK SMK Negeri 2 Bojonegoro adalah wadah untuk
              berorganisasi, berkolaborasi, dan menyampaikan aspirasi demi
              lingkungan sekolah yang lebih baik.
            </p>
            <Link
              to="/tentang"
              className="group mt-5 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-[#FF9A43] transition-colors hover:text-[#FF690D]"
            >
              <span>Selengkapnya</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </ScrollReveal>

          {/* Stats row */}
          <ScrollReveal
            from="zoom"
            delay={0.16}
            className="lg:col-span-4 grid grid-cols-3 divide-x divide-white/12 lg:border-l lg:border-white/12"
          >
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="px-3 sm:px-5 first:pl-0 lg:first:pl-7 text-left"
              >
                <p
                  className={`font-title text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-none tracking-[-0.03em] ${
                    'isOrange' in stat && stat.isOrange
                      ? 'text-[#FF690D]'
                      : 'text-[#F5F5F3]'
                  }`}
                >
                  {stat.value === '∞' ? <InfinityMark /> : stat.value}
                </p>
                <p className="mt-2 font-body text-[11px] sm:text-xs font-medium text-[#A5A5A5] leading-snug">
                  {stat.label}
                  <span className="block text-[#A5A5A5]/80">{stat.sublabel}</span>
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
