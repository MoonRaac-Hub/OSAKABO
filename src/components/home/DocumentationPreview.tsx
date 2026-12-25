import { Link } from 'react-router-dom';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import { DOCUMENTATION_ACTIVITIES } from '../../data/documentation';
import { ScrollReveal } from '../motion/ScrollReveal';
import { SectionHeading } from '../ui/SectionHeading';

export function DocumentationPreview() {
  if (DOCUMENTATION_ACTIVITIES.length === 0) return null;

  const featured = [...DOCUMENTATION_ACTIVITIES]
    .sort((a, b) => Number(a.isPlaceholder) - Number(b.isPlaceholder))
    .slice(0, 4);

  return (
    <section
      aria-labelledby="docs-preview-heading"
      className="border-b border-white/[0.08] bg-[#08090B]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal>
            <SectionHeading
              id="docs-preview-heading"
              eyebrow="04 / Dokumentasi"
              title="Arsip momen"
              accent="berdasarkan kegiatan."
              description="Foto pilihan dari setiap kegiatan, dengan tautan menuju album lengkap di Google Drive."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="shrink-0">
            <Link
              to="/dokumentasi"
              className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-[#FF9A43] transition-colors hover:text-[#FF690D]"
            >
              <span>Lihat Semua Kegiatan</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {featured.map((activity, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-6'
                : idx === 1
                ? 'lg:col-span-6'
                : idx === 2
                ? 'lg:col-span-5'
                : 'lg:col-span-7';
            return (
              <ScrollReveal key={activity.id} delay={idx * 0.06} className={spanClass}>
                <Link
                  to={`/dokumentasi/${activity.slug}`}
                  className="group block overflow-hidden border border-white/[0.08] bg-[#111316] transition-colors duration-300 hover:border-[#FF690D]/50"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#17191E] via-[#111316] to-[#0B0C0F]">
                    {activity.thumbnailUrl ? (
                      <img
                        src={activity.thumbnailUrl}
                        alt={activity.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full flex-col justify-between p-6 bg-grain">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xs font-semibold tracking-[0.2em] uppercase text-[#FF9A43]">
                            SLOT {String(activity.slotNumber).padStart(2, '0')}
                          </span>
                          <FolderOpen aria-hidden="true" className="h-4.5 w-4.5 text-[#A5A5A5]/60 transition-colors group-hover:text-[#FF9A43]" />
                        </div>
                        <p className="font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold italic leading-none tracking-[-0.04em] text-[#F5F5F3]/[0.07]">
                          #{String(activity.slotNumber).padStart(2, '0')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 p-5 sm:p-6 border-t border-white/[0.06]">
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-[#F5F5F3] transition-colors group-hover:text-[#FF9A43] truncate">
                        {activity.title}
                      </h3>
                      <p className="mt-1 font-body text-xs text-[#A5A5A5]">
                        {activity.date}
                        {activity.driveUrl && ' • Album Google Drive'}
                      </p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="h-4.5 w-4.5 shrink-0 text-[#A5A5A5] transition duration-300 group-hover:text-[#FF9A43] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
