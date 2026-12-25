import { motion } from 'framer-motion';
import { INFORMATION_CATEGORY_LIST } from '../../data/information';
import type { InformationCategory } from '../../types';
import { CINEMATIC_EASE } from '../motion/motionConfig';

export type FilterValue = 'all' | InformationCategory;

interface InformationFiltersProps {
  active: FilterValue;
  onChange: (value: FilterValue) => void;
  counts: Record<FilterValue, number>;
}

export function InformationFilters({
  active,
  onChange,
  counts,
}: InformationFiltersProps) {
  const options: {
    id: FilterValue;
    label: string;
    dotColor?: string;
    activeBorder?: string;
    activeBg?: string;
    activeText?: string;
  }[] = [
    {
      id: 'all',
      label: 'Semua',
      activeBorder: '#FF690D',
      activeBg: 'rgba(255, 105, 13, 0.16)',
      activeText: '#FF9A43',
    },
    ...INFORMATION_CATEGORY_LIST.map((cat) => ({
      id: cat.id as FilterValue,
      label: cat.label,
      dotColor: cat.color,
      activeBorder: cat.color,
      activeBg: cat.softBg,
      activeText: cat.text,
    })),
  ];

  return (
    <div
      className="swipe-row -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:px-0"
      role="group"
      aria-label="Filter kategori informasi"
    >
      {options.map((opt) => {
        const isActive = active === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.id)}
            className={`relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 min-h-[44px] font-body text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap ${
              isActive
                ? 'border-transparent'
                : 'border-white/12 bg-white/[0.035] text-[#A5A5A5] hover:border-white/25 hover:text-[#F5F5F3]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="info-filter-active"
                transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
                className="absolute inset-0 rounded-full border"
                style={{
                  borderColor: opt.activeBorder,
                  backgroundColor: opt.activeBg,
                }}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              {opt.dotColor && (
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: opt.dotColor }}
                  aria-hidden="true"
                />
              )}
              <span style={isActive ? { color: opt.activeText } : undefined}>
                {opt.label}
              </span>
              <span
                className={`text-[11px] tabular-nums ${
                  isActive ? 'opacity-90' : 'text-[#A5A5A5]/70'
                }`}
                style={isActive ? { color: opt.activeText } : undefined}
              >
                {counts[opt.id]}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
