import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderOpen, Images } from 'lucide-react';
import type { DocumentationActivity } from '../../types';
import { CINEMATIC_EASE } from '../motion/motionConfig';

interface DocumentationGalleryProps {
  activities: DocumentationActivity[];
}

export function DocumentationGallery({ activities }: DocumentationGalleryProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {activities.map((activity, idx) => (
          <motion.li
            key={activity.id}
            layout
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.4, delay: Math.min(idx, 7) * 0.05, ease: CINEMATIC_EASE }}
            className="min-w-0"
          >
            <Link
              to={`/dokumentasi/${activity.slug}`}
              className="spotlight group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111316]/85 transition-[border-color,box-shadow] duration-300 hover:border-[#FF690D]/55 hover:shadow-[0_18px_40px_rgba(255,105,13,0.14)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#1B1E24] via-[#111316] to-[#0A0B0E]">
                {activity.thumbnailUrl ? (
                  <img
                    src={activity.thumbnailUrl}
                    alt={activity.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="bg-grain flex h-full flex-col items-center justify-center gap-2">
                    <FolderOpen aria-hidden="true" className="h-7 w-7 text-[#FF9A43]" />
                    <span className="font-body text-xs text-[#A5A5A5]">Belum ada foto sampul</span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
                <div>
                  <p className="font-body text-[11px] font-semibold text-[#FF9A43]">
                    {activity.category} • {activity.date}
                  </p>
                  <h3 className="mt-1.5 font-title text-lg font-extrabold leading-snug tracking-[-0.015em] text-[#F5F5F3]">
                    {activity.title}
                  </h3>
                  <p className="mt-1.5 font-body text-[13px] leading-relaxed text-[#A5A5A5] line-clamp-2">
                    {activity.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-body text-[#A5A5A5]">
                    <Images aria-hidden="true" className="h-3.5 w-3.5 text-[#FF9A43]" />
                    {activity.photos.length > 0
                      ? `${activity.photos.length} foto pilihan`
                      : activity.driveUrl
                        ? 'Album Google Drive'
                        : 'Belum ada foto'}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#A5A5A5] transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF9A43]" />
                </div>
              </div>
            </Link>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
