import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame, Paperclip } from 'lucide-react';
import { INFORMATION_CATEGORIES } from '../../data/information';
import { formatDateID } from '../../lib/content';
import type { InformationItem } from '../../types';
import { CategoryBadge, StatusBadge } from '../ui/CategoryBadge';
import { InformationThumb } from './InformationThumb';

interface InformationCardProps {
  item: InformationItem;
  /** Tampilan sorotan untuk pengumuman penting. */
  highlight?: boolean;
}

export function InformationCard({ item, highlight = false }: InformationCardProps) {
  const meta = INFORMATION_CATEGORIES[item.category];

  return (
    <Link
      to={`/informasi/${item.slug}`}
      className={`spotlight group relative flex h-full gap-4 rounded-2xl p-4 transition-colors sm:gap-5 sm:p-5 ${
        highlight ? 'glass-card glass-card-highlight' : 'glass-card'
      }`}
      style={{ '--tint': meta.softBg } as React.CSSProperties}
    >
      <InformationThumb
        item={item}
        className={highlight ? 'h-20 w-20 sm:h-28 sm:w-28' : 'h-[72px] w-[72px] sm:h-24 sm:w-24'}
        iconClassName={highlight ? 'h-10 w-10' : 'h-7 w-7 sm:h-8 sm:w-8'}
      />

      <span className="flex min-w-0 flex-1 flex-col">
        {highlight && (
          <span className="mb-2 inline-flex items-center gap-1.5 font-body text-xs font-bold text-[#FF9A43]">
            <Flame aria-hidden="true" className="h-3.5 w-3.5 text-fire" />
            Penting
          </span>
        )}
        <span className="flex flex-wrap items-center gap-1.5">
          <CategoryBadge category={item.category} compact />
          {item.status && <StatusBadge status={item.status} />}
        </span>

        <h3
          className={`mt-2 break-words font-title font-extrabold leading-snug tracking-[-0.02em] text-[#F5F5F3] transition-colors group-hover:text-[#FF9A43] ${
            highlight ? 'text-lg sm:text-2xl' : 'text-base sm:text-xl'
          }`}
        >
          {item.title}
        </h3>
        <span className="mt-1 line-clamp-2 break-words font-body text-[13px] leading-relaxed text-[#B9B9B9] sm:text-sm">
          {item.summary}
        </span>

        <span className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 font-body text-[11px] text-[#A5A5A5] sm:text-xs">
          <span className="whitespace-nowrap">{formatDateID(item.publishedAt, 'short')}</span>
          {item.attachments && item.attachments.length > 0 && (
            <span className="inline-flex items-center gap-1">
              <Paperclip aria-hidden="true" className="h-3 w-3" />
              {item.attachments.length} lampiran
            </span>
          )}
          {item.isSample && <span>Data Contoh</span>}
        </span>
      </span>

      <ArrowUpRight
        aria-hidden="true"
        className="hidden h-5 w-5 shrink-0 self-center text-[#A5A5A5] transition-colors group-hover:text-[#FF9A43] sm:block"
      />
    </Link>
  );
}
