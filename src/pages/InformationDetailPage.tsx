import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Paperclip,
  UserCheck,
} from 'lucide-react';
import { INFORMATION_ITEMS } from '../data/information';
import { PageTransition } from '../components/motion/PageTransition';
import { BackLink } from '../components/ui/BackLink';
import { CategoryBadge, StatusBadge } from '../components/ui/CategoryBadge';
import { InformationThumb } from '../components/info/InformationThumb';
import { NotFoundPage } from './NotFoundPage';
import { formatDateID } from '../lib/content';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export function InformationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const item = INFORMATION_ITEMS.find((entry) => entry.slug === slug);

  const [failedImage, setFailedImage] = useState<string | null>(null);

  useDocumentTitle(item?.title ?? 'Halaman tidak ditemukan');

  if (!item) {
    return <NotFoundPage />;
  }

  return (
    <PageTransition>
      <article className="bg-[#08090B]">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <BackLink to="/informasi" label="Kembali ke Pusat Informasi" />

          <header className="mt-8 pb-2">
            {item.image && failedImage !== item.image ? (
              <img
                src={item.image}
                alt=""
                width={1200}
                height={675}
                onError={() => setFailedImage(item.image ?? null)}
                className="mb-6 aspect-video w-full rounded-2xl border border-white/10 object-cover"
              />
            ) : (
              <InformationThumb item={{ ...item, image: undefined }} className="mb-5 h-16 w-16" />
            )}
            <div className="flex flex-wrap items-center gap-2.5">
              <CategoryBadge category={item.category} />
              {item.status && <StatusBadge status={item.status} />}
              {item.isSample && (
                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-body text-[10px] font-semibold tracking-[0.12em] uppercase text-[#A5A5A5]">
                  Data Contoh
                </span>
              )}
            </div>

            <h1 className="mt-5 font-title text-[clamp(1.85rem,4.5vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F5F5F3]">
              {item.title}
            </h1>

            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-body text-xs sm:text-sm text-[#A5A5A5]">
              <div className="inline-flex items-center gap-2">
                <Calendar aria-hidden="true" className="h-4 w-4 text-[#FF9A43]" />
                <dt className="sr-only">Tanggal publikasi</dt>
                <dd>Dipublikasikan {formatDateID(item.publishedAt)}</dd>
              </div>
              {item.eventDate && (
                <div className="inline-flex items-center gap-2">
                  <Calendar aria-hidden="true" className="h-4 w-4 text-[#A5A5A5]" />
                  <dt className="sr-only">Tanggal kegiatan</dt>
                  <dd>Agenda: {formatDateID(item.eventDate)}</dd>
                </div>
              )}
              <div className="inline-flex items-center gap-2">
                <UserCheck aria-hidden="true" className="h-4 w-4 text-[#FF9A43]" />
                <dt className="sr-only">Sumber informasi</dt>
                <dd>{item.source}</dd>
              </div>
            </dl>
          </header>

          {item.isSample && (
            <div className="mt-8 flex items-start gap-3 border border-[#FF9A43]/30 bg-[#FF690D]/[0.06] px-4 py-3.5 text-xs sm:text-sm text-[#F5F5F3]/85">
              <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9A43]" />
              <p className="font-body leading-relaxed">
                Halaman ini menampilkan data contoh (dummy) untuk menguji tata letak
                detail informasi, bukan pengumuman resmi SMK Negeri 2 Bojonegoro.
              </p>
            </div>
          )}

          <div className="mt-9 space-y-5 font-body text-[15px] sm:text-base leading-[1.8] text-[#F5F5F3]/85">
            <p className="text-[#F5F5F3] font-medium">{item.summary}</p>
            {item.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {item.attachments && item.attachments.length > 0 && (
            <section className="mt-12">
              <h2 className="inline-flex items-center gap-2 font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#FF9A43] mb-4">
                <Paperclip aria-hidden="true" className="h-3.5 w-3.5" />
                Lampiran
              </h2>
              <ul className="space-y-3">
                {item.attachments.map((att) => (
                  <li key={att.label}>
                    <a
                      href={att.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 border border-white/[0.1] bg-[#111316] px-5 py-4 transition-colors hover:border-[#FF690D]/60"
                    >
                      <div>
                        <span className="block font-title text-sm sm:text-base font-extrabold text-[#F5F5F3] group-hover:text-[#FF9A43]">
                          {att.label}
                        </span>
                        <span className="font-body text-[11px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                          {att.type}
                        </span>
                      </div>
                      <ArrowUpRight aria-hidden="true" className="h-4.5 w-4.5 shrink-0 text-[#A5A5A5] transition group-hover:text-[#FF9A43] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </PageTransition>
  );
}
