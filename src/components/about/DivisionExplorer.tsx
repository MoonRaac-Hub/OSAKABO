import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import type { DepartmentItem } from '../../types';
import { MemberCarousel } from './MemberCarousel';
import { CINEMATIC_EASE } from '../motion/motionConfig';

interface DivisionExplorerProps {
  departments: DepartmentItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onBack: () => void;
}

// `transform` utuh (bukan `x`) dijalankan langsung oleh GPU, tetap mulus walau HP sedang sibuk.
const SLIDE = {
  enter: (direction: number) => ({
    transform: direction > 0 ? 'translateX(100%)' : 'translateX(-35%)',
    opacity: 0,
  }),
  center: { transform: 'translateX(0%)', opacity: 1 },
  exit: (direction: number) => ({
    transform: direction > 0 ? 'translateX(-35%)' : 'translateX(100%)',
    opacity: 0,
  }),
};

const caption = (dept: DepartmentItem) =>
  dept.isCore ? 'Pimpinan' : dept.group === 'MPK' ? `Komisi ${dept.code}` : `Sekbid ${dept.code}`;

/** Daftar nama divisi; saat dipilih, layar bergeser ke samping menampilkan pengurusnya. */
export function DivisionExplorer({ departments, selectedId, onSelect, onBack }: DivisionExplorerProps) {
  const selected = departments.find((dept) => dept.id === selectedId) ?? null;
  const next = selected
    ? departments[(departments.indexOf(selected) + 1) % departments.length]
    : null;
  const direction = selected ? 1 : -1;
  const topRef = useRef<HTMLDivElement>(null);
  const previousRef = useRef(selected?.id ?? null);

  useEffect(() => {
    const previous = previousRef.current;
    const current = selected?.id ?? null;
    previousRef.current = current;
    if (previous === current) return;

    if (current) topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const timer = window.setTimeout(() => {
      const target = document.getElementById(current ? `judul-${current}` : `divisi-${previous}`);
      target?.focus({ preventScroll: true });
      if (!current) target?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 420);
    return () => window.clearTimeout(timer);
  }, [selected?.id]);

  return (
    <div ref={topRef} className="relative -mx-5 scroll-mt-4 overflow-x-clip px-5 py-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:scroll-mt-28 lg:px-0">
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.div
          key={selected?.id ?? 'daftar'}
          custom={direction}
          variants={SLIDE}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
          className="w-full"
        >
          {selected && next ? (
            <div>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] pl-4 pr-5 font-body text-sm font-medium text-[#F5F5F3] transition hover:border-[#FF690D]/70 active:scale-[0.98]"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                Semua divisi
              </button>

              <p className="mt-6 font-body text-xs font-semibold text-[#FF9A43]">{caption(selected)}</p>
              <h3
                id={`judul-${selected.id}`}
                tabIndex={-1}
                className="mt-1 font-title text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#F5F5F3] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9A43]"
              >
                {selected.name}
              </h3>
              <p className="mt-2 mb-6 max-w-2xl font-body text-sm leading-[1.75] text-[#ADADAD]">
                {selected.description}
              </p>

              <MemberCarousel members={selected.members} label={`Pengurus ${selected.name}`} />

              <button
                type="button"
                onClick={() => onSelect(next.id)}
                className="mt-6 flex w-full min-h-[60px] items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-5 text-left transition hover:border-[#FF690D]/50 active:scale-[0.99] sm:w-auto sm:min-w-[320px]"
              >
                <span className="min-w-0">
                  <span className="block font-body text-[11px] text-[#A5A5A5]">Selanjutnya</span>
                  <span className="block truncate font-title text-base font-extrabold text-[#F5F5F3]">
                    {next.shortName}
                  </span>
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#FF9A43]" />
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">
              {departments.map((dept, idx) => (
                <motion.li
                  key={dept.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx % 3) * 0.05, duration: 0.4, ease: CINEMATIC_EASE }}
                  className={dept.isCore ? 'sm:col-span-2 lg:col-span-3' : ''}
                >
                  <button
                    type="button"
                    id={`divisi-${dept.id}`}
                    onClick={() => onSelect(dept.id)}
                    className={`spotlight group flex w-full min-h-[68px] scroll-mb-28 items-center gap-3.5 rounded-2xl border px-3.5 py-3 text-left transition duration-200 hover:border-[#FF690D]/55 active:scale-[0.98] ${
                      dept.isCore
                        ? 'border-[#FF690D]/35 bg-[#FF690D]/[0.09]'
                        : 'border-white/[0.08] bg-white/[0.035]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#08090B]/70 font-title text-xs font-extrabold text-[#FF9A43]"
                    >
                      {dept.code}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-title text-[15px] font-extrabold leading-snug text-[#F5F5F3]">
                        {dept.shortName === `Komisi ${dept.code}` || dept.isCore ? dept.name : dept.shortName}
                      </span>
                      <span className="block font-body text-xs text-[#A5A5A5]">{caption(dept)}</span>
                    </span>
                    <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[#A5A5A5] transition-transform group-hover:translate-x-0.5 group-hover:text-[#FF9A43]" />
                  </button>
                </motion.li>
              ))}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
