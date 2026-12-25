import { Link } from 'react-router-dom';
import { ArrowUpRight, FolderOpen, Images } from 'lucide-react';
import type { DocumentationActivity } from '../../types';
import { ScrollReveal } from '../motion/ScrollReveal';

interface DocumentationGalleryProps {
  activities: DocumentationActivity[];
}

export function DocumentationGallery({ activities }: DocumentationGalleryProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {activities.map((activity, idx) => (
        <ScrollReveal key={activity.id} delay={(idx % 4) * 0.05}>
          <Link
            to={`/dokumentasi/${activity.slug}`}
            className="group flex h-full flex-col overflow-hidden border border-white/[0.08] bg-[#111316] transition duration-300 hover:border-[#FF690D]/55"
          >
            {/* Thumbnail / Editorial Placeholder */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#181B20] via-[#111316] to-[#0A0B0E]">
              {activity.thumbnailUrl ? (
                <img
                  src={activity.thumbnailUrl}
                  alt={activity.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
              ) : (
                <div className="flex h-full flex-col justify-between p-4 sm:p-5 bg-grain">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[11px] font-bold tracking-[0.18em] uppercase text-[#FF9A43]">
                      SLOT {String(activity.slotNumber).padStart(2, '0')}
                    </span>
                    <FolderOpen aria-hidden="true" className="h-4 w-4 text-[#A5A5A5]/60 transition-colors group-hover:text-[#FF9A43]" />
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="font-display text-4xl font-bold italic leading-none tracking-[-0.04em] text-[#F5F5F3]/[0.09]">
                      #{String(activity.slotNumber).padStart(2, '0')}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#08090B]/70 px-2 py-0.5 font-body text-[9px] font-semibold tracking-[0.12em] uppercase text-[#A5A5A5]">
                      Segera Hadir
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Meta */}
            <div className="flex flex-1 flex-col justify-between border-t border-white/[0.06] p-4 sm:p-5">
              <div>
                <h2 className="font-display text-base sm:text-lg font-bold tracking-[-0.015em] text-[#F5F5F3] transition-colors group-hover:text-[#FF9A43]">
                  {activity.title}
                </h2>
                <p className="mt-1 font-body text-xs text-[#A5A5A5]">
                  {activity.date}
                </p>
                <p className="mt-2.5 font-body text-xs leading-relaxed text-[#A5A5A5]/85 line-clamp-2">
                  {activity.shortDescription}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-body text-[11px] text-[#A5A5A5]">
                  <Images aria-hidden="true" className="h-3.5 w-3.5 text-[#FF9A43]/80" />
                  {activity.photos.length > 0
                    ? `${activity.photos.length} foto pilihan`
                    : activity.driveUrl
                    ? 'Album Google Drive'
                    : 'Belum ada foto'}
                </span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#A5A5A5] transition duration-300 group-hover:text-[#FF9A43] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </Link>
        </ScrollReveal>
      ))}
    </div>
  );
}
