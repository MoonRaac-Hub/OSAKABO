import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Paperclip } from 'lucide-react';
import type { InformationItem as InformationEntry } from '../../types';
import { CategoryBadge, StatusBadge } from '../ui/CategoryBadge';
import { formatDateID } from '../../lib/content';

interface InformationItemProps {
  item: InformationEntry;
  featured?: boolean;
}

export function InformationItem({ item, featured = false }: InformationItemProps) {
  if (featured) {
    return (
      <Link
        to={`/informasi/${item.slug}`}
        className="group flex h-full flex-col justify-between border border-white/[0.1] bg-[#111316] p-6 sm:p-8 transition duration-300 hover:border-[#FF690D]/55 hover:bg-[#14171C]"
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={item.category} />
            {item.status && <StatusBadge status={item.status} />}
            {item.isSample && (
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-body text-[10px] font-medium tracking-[0.08em] uppercase text-[#A5A5A5]">
                Data Contoh
              </span>
            )}
          </div>

          <h3 className="mt-5 font-title text-xl sm:text-2xl font-extrabold tracking-[-0.02em] leading-snug text-[#F5F5F3] transition-colors group-hover:text-[#FF9A43]">
            {item.title}
          </h3>
          <p className="mt-3 font-body text-sm leading-relaxed text-[#A5A5A5]">
            {item.summary}
          </p>
        </div>

        <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-xs text-[#A5A5A5]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
              {formatDateID(item.publishedAt)}
            </span>
            {item.attachments && item.attachments.length > 0 && (
              <span className="inline-flex items-center gap-1">
                <Paperclip aria-hidden="true" className="h-3.5 w-3.5" />
                {item.attachments.length} lampiran
              </span>
            )}
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#F5F5F3] transition duration-300 group-hover:border-[#FF690D] group-hover:bg-[#FF690D] group-hover:text-[#08090B]">
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/informasi/${item.slug}`}
      className="group grid grid-cols-1 gap-4 py-6 sm:py-7 md:grid-cols-12 md:items-center md:gap-6 transition-colors hover:bg-white/[0.02]"
    >
      <div className="md:col-span-3 flex flex-wrap items-center gap-2">
        <CategoryBadge category={item.category} compact />
        {item.status && <StatusBadge status={item.status} />}
      </div>

      <div className="md:col-span-6 min-w-0">
        <h3 className="font-title text-lg sm:text-xl font-extrabold tracking-[-0.02em] leading-snug text-[#F5F5F3] transition-colors group-hover:text-[#FF9A43]">
          {item.title}
        </h3>
        <p className="mt-1.5 font-body text-sm leading-relaxed text-[#A5A5A5] line-clamp-2">
          {item.summary}
        </p>
        <p className="mt-2 font-body text-[11px] text-[#A5A5A5]/80">
          Sumber: {item.source}
          {item.isSample && ' • Data Contoh'}
        </p>
      </div>

      <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
        <div className="flex flex-col md:items-end gap-1">
          <span className="font-body text-xs text-[#A5A5A5] whitespace-nowrap">
            {formatDateID(item.publishedAt)}
          </span>
          {item.attachments && item.attachments.length > 0 && (
            <span className="inline-flex items-center gap-1 font-body text-[11px] text-[#FF9A43]/85">
              <Paperclip aria-hidden="true" className="h-3 w-3" />
              Lampiran tersedia
            </span>
          )}
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#A5A5A5] transition duration-300 group-hover:border-[#FF690D] group-hover:bg-[#FF690D] group-hover:text-[#08090B]">
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
