import { motion } from 'framer-motion';
import type { OrganizationGroup } from '../../types';
import { CINEMATIC_EASE } from '../motion/motionConfig';

interface OrganizationSwitcherProps {
  active: OrganizationGroup;
  onChange: (group: OrganizationGroup) => void;
  osisCount: number;
  mpkCount: number;
}

export function OrganizationSwitcher({
  active,
  onChange,
  osisCount,
  mpkCount,
}: OrganizationSwitcherProps) {
  const options: { id: OrganizationGroup; label: string; meta: string }[] = [
    {
      id: 'OSIS',
      label: 'OSIS',
      meta: `Inti + ${osisCount - 1} Sekbid`,
    },
    {
      id: 'MPK',
      label: 'MPK',
      meta: `Inti + ${mpkCount - 1} Komisi`,
    },
  ];

  return (
    <div
      className="inline-flex w-full sm:w-auto rounded-full border border-white/12 bg-white/[0.04] p-1.5"
      role="group"
      aria-label="Pilih kelompok organisasi"
    >
      {options.map((opt) => {
        const isSelected = active === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(opt.id)}
            className={`relative flex flex-1 sm:flex-none flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2.5 rounded-full px-3 sm:px-8 py-2.5 sm:py-3 min-h-[52px] transition-colors ${
              isSelected ? 'text-[#08090B]' : 'text-[#A5A5A5] hover:text-[#F5F5F3]'
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId="org-switcher-pill"
                transition={{ duration: 0.34, ease: CINEMATIC_EASE }}
                className="absolute inset-0 rounded-full bg-[#FF690D]"
              />
            )}
            <span className="relative z-10 font-display text-sm sm:text-base font-bold tracking-[0.04em]">
              {opt.label}
            </span>
            <span
              className={`relative z-10 font-body text-[11px] font-medium ${
                isSelected ? 'text-[#08090B]/75' : 'text-[#A5A5A5]/80'
              }`}
            >
              {opt.meta}
            </span>
          </button>
        );
      })}
    </div>
  );
}
