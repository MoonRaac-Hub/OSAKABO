import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { VISION_MISSION_DATA } from '../../data/visionMission';
import type { OrganizationGroup } from '../../types';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { ScrollReveal } from '../motion/ScrollReveal';
import { CINEMATIC_EASE } from '../motion/motionConfig';

export function VisionMission() {
  const [selected, setSelected] = useState<OrganizationGroup>('OSIS');
  const [showAll, setShowAll] = useState(false);
  const activeEntry =
    VISION_MISSION_DATA.find((item) => item.group === selected) ??
    VISION_MISSION_DATA[0];

  return (
    <section
      id="visi-misi"
      aria-labelledby="vision-mission-heading"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal>
            <SectionHeading
              id="vision-mission-heading"
              eyebrow="Arah Organisasi"
              title="Visi &"
              accent="Misi."
              description="Visi dan misi resmi periode 2026/2027."
            />
          </ScrollReveal>

          {/* Switcher for mobile/compact view & quick toggle */}
          <div
            className="inline-flex w-full sm:w-auto rounded-full border border-white/12 bg-[#111316] p-1 lg:hidden"
            role="group"
            aria-label="Pilih Visi dan Misi"
          >
            {VISION_MISSION_DATA.map((item) => {
              const isActive = item.group === selected;
              return (
                <button
                  key={item.group}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelected(item.group);
                    setShowAll(false);
                  }}
                  className={`relative flex-1 sm:flex-none rounded-full px-5 py-2.5 min-h-[42px] font-body text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                    isActive ? 'text-[#08090B]' : 'text-[#A5A5A5] hover:text-[#F5F5F3]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="vision-tab-indicator"
                      transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
                      className="absolute inset-0 rounded-full bg-[#FF690D]"
                    />
                  )}
                  <span className="relative z-10">{item.group}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop side-by-side layout */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-2 lg:gap-8">
          {VISION_MISSION_DATA.map((entry, idx) => (
            <ScrollReveal
              key={entry.group}
              delay={idx * 0.08}
              className="spotlight flex flex-col rounded-3xl border border-white/[0.08] bg-[#111316]/75 p-9 xl:p-11"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43]">
                    {entry.group} • 2026/2027
                  </span>
                  <h3 className="mt-1 font-title text-2xl font-extrabold text-[#F5F5F3]">
                    {entry.label}
                  </h3>
                </div>
                <span className="rounded-full border border-white/10 bg-[#08090B] px-3 py-1 font-body text-[10px] font-medium text-[#A5A5A5]">
                  {entry.misi.length} Poin Misi
                </span>
              </div>

              <div className="mt-7">
                <p className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#A5A5A5] mb-3">
                  Visi
                </p>
                <blockquote className="border-l-2 border-[#FF690D] pl-5 font-title text-lg xl:text-xl font-extrabold leading-snug text-[#F5F5F3]">
                  “{entry.visi}”
                </blockquote>
              </div>

              <div className="mt-8 flex-1">
                <p className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#A5A5A5] mb-4">
                  Misi
                </p>
                <ol className="space-y-3.5">
                  {entry.misi.map((point, mIdx) => (
                    <li key={point} className="flex gap-4">
                      <span className="font-title text-xs font-extrabold text-[#FF9A43] pt-1 shrink-0 tabular-nums">
                        {String(mIdx + 1).padStart(2, '0')}
                      </span>
                      <p className="font-body text-sm leading-relaxed text-[#F5F5F3]/82">
                        {point}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-8 border-t border-white/[0.08] pt-4 font-body text-[11px] text-[#A5A5A5]">
                {entry.sourceNote}
              </p>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile / Tablet switchable panel */}
        <div className="mt-8 lg:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEntry.group}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
              className="rounded-3xl border border-white/[0.08] bg-[#111316]/75 p-5 sm:p-8"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="font-body text-[10px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43]">
                    {activeEntry.group} • 2026/2027
                  </span>
                  <h3 className="mt-1 font-title text-xl font-extrabold text-[#F5F5F3]">
                    {activeEntry.label}
                  </h3>
                </div>
                <span className="rounded-full border border-white/10 bg-[#08090B] px-2.5 py-1 font-body text-[10px] text-[#A5A5A5]">
                  {activeEntry.misi.length} Misi
                </span>
              </div>

              <div className="mt-6">
                <p className="font-body text-[10px] font-semibold tracking-[0.22em] uppercase text-[#A5A5A5] mb-2.5">
                  Visi
                </p>
                <blockquote className="border-l-2 border-[#FF690D] pl-4 font-title text-base sm:text-lg font-extrabold leading-snug text-[#F5F5F3]">
                  “{activeEntry.visi}”
                </blockquote>
              </div>

              <div className="mt-7">
                <p className="font-body text-[10px] font-semibold tracking-[0.22em] uppercase text-[#A5A5A5] mb-3.5">
                  Misi
                </p>
                <ol className="space-y-3">
                  {activeEntry.misi.slice(0, showAll ? undefined : 2).map((point, mIdx) => (
                    <motion.li
                      key={point}
                      initial={mIdx < 2 ? false : { opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (mIdx - 2) * 0.05, duration: 0.35, ease: CINEMATIC_EASE }}
                      className="flex gap-3"
                    >
                      <span className="font-title text-xs font-extrabold text-[#FF9A43] pt-0.5 shrink-0 tabular-nums">
                        {String(mIdx + 1).padStart(2, '0')}
                      </span>
                      <p className="font-body text-sm leading-relaxed text-[#F5F5F3]/85">
                        {point}
                      </p>
                    </motion.li>
                  ))}
                </ol>
                {activeEntry.misi.length > 2 && (
                  <button
                    type="button"
                    aria-expanded={showAll}
                    onClick={() => setShowAll((value) => !value)}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-5 font-body text-[13px] font-semibold text-[#FF9A43] active:scale-[0.98]"
                  >
                    {showAll ? 'Ringkas misi' : `Lihat semua ${activeEntry.misi.length} misi`}
                    <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>

              <p className="mt-6 border-t border-white/[0.08] pt-4 font-body text-[11px] text-[#A5A5A5]">
                {activeEntry.sourceNote}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
