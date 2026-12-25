import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_STATS } from '../../data/site';
import { ScrollReveal } from '../motion/ScrollReveal';

export function AboutPreview() {
  return (
    <section
      aria-labelledby="about-preview-heading"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0B0C0F]"
    >
      {/* Subtle bottom-right warm ambient echo matching reference band */}
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-96 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 75% 75%, rgba(255, 105, 13, 0.32) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Heading */}
          <ScrollReveal className="lg:col-span-4">
            <p className="font-body text-[11px] font-semibold tracking-[0.26em] uppercase text-[#FF9A43] mb-3">
              01 / Tentang Kami
            </p>
            <h2
              id="about-preview-heading"
              className="font-display text-[clamp(2rem,4vw,3.15rem)] font-bold tracking-[-0.035em] leading-[1.02] text-[#F5F5F3]"
            >
              Mengenal
              <span className="block text-[#FF690D]">
                OSAKABO<span className="text-[#FF9A43]">.</span>
              </span>
            </h2>
          </ScrollReveal>

          {/* Description */}
          <ScrollReveal
            delay={0.08}
            className="lg:col-span-4 lg:border-l lg:border-white/12 lg:pl-8"
          >
            <p className="font-body text-sm sm:text-[15px] leading-relaxed text-[#F5F5F3]/80">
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
            delay={0.16}
            className="lg:col-span-4 grid grid-cols-3 divide-x divide-white/12 lg:border-l lg:border-white/12"
          >
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="px-3 sm:px-5 first:pl-0 lg:first:pl-7 text-left"
              >
                <p
                  className={`font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-none tracking-[-0.03em] ${
                    'isOrange' in stat && stat.isOrange
                      ? 'text-[#FF690D]'
                      : 'text-[#F5F5F3]'
                  }`}
                >
                  {stat.value}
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
