import type { InformationCategory, InformationStatus } from '../../types';
import { INFORMATION_CATEGORIES } from '../../data/information';

interface CategoryBadgeProps {
  category: InformationCategory;
  compact?: boolean;
}

export function CategoryBadge({ category, compact = false }: CategoryBadgeProps) {
  const meta = INFORMATION_CATEGORIES[category];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border font-body font-semibold tracking-[0.06em] uppercase whitespace-nowrap ${
        compact ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-[11px]'
      }`}
      style={{
        backgroundColor: meta.softBg,
        borderColor: meta.border,
        color: meta.text,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: meta.color }}
        aria-hidden="true"
      />
      {compact ? meta.shortLabel : meta.label}
    </span>
  );
}

interface StatusBadgeProps {
  status: InformationStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const map: Record<InformationStatus, { label: string; className: string }> = {
    mendatang: {
      label: 'Mendatang',
      className: 'border-[#FF9A43]/40 bg-[#FF690D]/12 text-[#FF9A43]',
    },
    berlangsung: {
      label: 'Berlangsung',
      className: 'border-emerald-400/40 bg-emerald-400/12 text-emerald-300',
    },
    berlalu: {
      label: 'Sudah Berlalu',
      className: 'border-white/15 bg-white/5 text-[#A5A5A5]',
    },
  };
  const cfg = map[status];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase whitespace-nowrap ${cfg.className}`}
    >
      {cfg.label}
    </span>
  );
}
