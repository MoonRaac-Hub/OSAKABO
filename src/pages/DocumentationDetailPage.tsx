import { useParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  FolderOpen,
  Image as ImageIcon,
} from 'lucide-react';
import { DOCUMENTATION_ACTIVITIES } from '../data/documentation';
import { PageTransition } from '../components/motion/PageTransition';
import { BackLink } from '../components/ui/BackLink';
import { NotFoundPage } from './NotFoundPage';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export function DocumentationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const activity = DOCUMENTATION_ACTIVITIES.find((item) => item.slug === slug);

  useDocumentTitle(activity?.title ?? 'Halaman tidak ditemukan');

  if (!activity) {
    return <NotFoundPage />;
  }

  const hasDrive = activity.driveUrl.trim().length > 0;

  return (
    <PageTransition>
      <section className="bg-[#08090B]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <BackLink to="/dokumentasi" label="Kembali ke Daftar Dokumentasi" />

          {/* Header */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end border-b border-white/[0.08] pb-10">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-3 font-body text-[11px] font-semibold tracking-[0.24em] uppercase text-[#FF9A43] mb-3">
                <span className="h-[1px] w-7 bg-[#FF690D]" aria-hidden="true" />
                Slot {String(activity.slotNumber).padStart(2, '0')}
              </p>
              <h1 className="font-display text-[clamp(2rem,4.8vw,3.5rem)] font-bold tracking-[-0.03em] leading-[1.04] text-[#F5F5F3]">
                {activity.title}
              </h1>
              <p className="mt-3 inline-flex items-center gap-2 font-body text-sm text-[#A5A5A5]">
                <Calendar aria-hidden="true" className="h-4 w-4 text-[#FF9A43]" />
                {activity.date}
              </p>
              <p className="mt-5 max-w-2xl font-body text-sm sm:text-base leading-relaxed text-[#F5F5F3]/82">
                {activity.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              {hasDrive ? (
                <a
                  href={activity.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#FF690D] px-6 py-3.5 min-h-[48px] font-body text-sm font-semibold text-[#08090B] transition hover:bg-[#FF9A43]"
                >
                  <span>Lihat Album Lengkap</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <div className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/15 bg-[#111316] px-6 py-3.5 min-h-[48px] font-body text-xs sm:text-sm font-medium text-[#A5A5A5]">
                  <FolderOpen aria-hidden="true" className="h-4 w-4 text-[#FF9A43]/80" />
                  <span>Album belum tersedia</span>
                </div>
              )}
            </div>
          </div>

          {/* Primary thumbnail */}
          <div className="mt-10">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/[0.08] bg-[#111316]">
              {activity.thumbnailUrl ? (
                <img
                  src={activity.thumbnailUrl}
                  alt={activity.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center bg-grain">
                  <ImageIcon aria-hidden="true" className="h-10 w-10 text-[#A5A5A5]/45 mb-4" />
                  <p className="font-display text-2xl sm:text-4xl font-bold italic tracking-[-0.03em] text-[#F5F5F3]/25">
                    KEGIATAN #{String(activity.slotNumber).padStart(2, '0')}
                  </p>
                  <p className="mt-2 font-body text-xs sm:text-sm text-[#A5A5A5]">
                    Foto belum tersedia.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Curated selected photos */}
          <section className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F3]">
                Foto Pilihan
              </h2>
              <p className="font-body text-xs text-[#A5A5A5]">
                Seluruh arsip foto resolusi penuh disimpan di Google Drive
              </p>
            </div>

            {activity.photos.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {activity.photos.map((photo, idx) => (
                  <figure
                    key={photo.url + idx}
                    className="overflow-hidden border border-white/[0.08] bg-[#111316]"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={photo.url}
                        alt={photo.caption ?? `${activity.title} foto ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                    {photo.caption && (
                      <figcaption className="border-t border-white/[0.06] px-4 py-3 font-body text-xs text-[#A5A5A5]">
                        {photo.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {[1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className="flex aspect-[4/3] flex-col items-center justify-center border border-dashed border-white/12 bg-[#111316]/60 p-4 text-center"
                  >
                    <ImageIcon aria-hidden="true" className="h-6 w-6 text-[#A5A5A5]/40 mb-2" />
                    <span className="font-body text-[11px] text-[#A5A5A5]">
                      Foto pilihan #{slot}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </section>
    </PageTransition>
  );
}
