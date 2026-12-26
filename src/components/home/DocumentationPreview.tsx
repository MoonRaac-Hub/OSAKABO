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
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal from="left">
            <SectionHeading
              id="docs-preview-heading"
              eyebrow="Dokumentasi"
              title="Arsip momen"
              accent="berdasarkan kegiatan."
              description="Foto pilihan tiap kegiatan dan tautan album lengkapnya."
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

        <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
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
              <ScrollReveal key={activity.id} from="zoom" delay={idx * 0.06} className={`${idx === 3 ? 'hidden sm:block' : ''} ${spanClass}`}>
                <Link
                  to={`/dokumentasi/${activity.slug}`}
                  className="spotlight group flex items-center gap-3 overflow-hidden p-2.5 sm:block sm:p-0 rounded-2xl border border-white/[0.08] bg-[#111316]/80 transition-colors duration-300 hover:border-[#FF690D]/50"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:aspect-[16/9] sm:h-auto sm:w-full sm:rounded-none bg-gradient-to-br from-[#17191E] via-[#111316] to-[#0B0C0F]">
                    {activity.thumbnailUrl ? (
                      <img
                        src={activity.thumbnailUrl}
                        alt={activity.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="bg-grain flex h-full flex-col items-center justify-center sm:items-start sm:justify-between sm:p-6">
                        <FolderOpen aria-hidden="true" className="h-5 w-5 text-[#FF9A43]" />
                        <p className="hidden font-body text-xs text-[#A5A5A5] sm:block">Belum ada foto sampul</p>
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 items-center justify-between gap-3 pr-1 sm:gap-4 sm:border-t sm:border-white/[0.06] sm:p-6">
                    <div className="min-w-0">
                      <h3 className="font-title text-lg font-extrabold tracking-[-0.015em] text-[#F5F5F3] transition-colors group-hover:text-[#FF9A43] line-clamp-2 sm:line-clamp-1">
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
