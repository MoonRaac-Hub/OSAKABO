import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { formatDateID, HAS_SAMPLE_INFORMATION, SORTED_INFORMATION } from '../../lib/content';
import { ScrollReveal } from '../motion/ScrollReveal';
import { SectionHeading } from '../ui/SectionHeading';
import { CategoryBadge, StatusBadge } from '../ui/CategoryBadge';

export function InformationPreview() {
  const latest = SORTED_INFORMATION.slice(0, 4);

  return (
    <section
      aria-labelledby="info-preview-heading"
      className="border-b border-white/[0.08] bg-[#0B0C0F]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal>
            <SectionHeading
              id="info-preview-heading"
              eyebrow="03 / Pusat Informasi"
              title="Kabar terbaru dalam"
              accent="satu kanal."
              description="Pengumuman sekolah, agenda kegiatan, informasi kelas, dan pembaruan organisasi ditampilkan dengan kode warna kategori agar mudah dipindai."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="shrink-0">
            <Link
              to="/informasi"
              className="group inline-flex items-center gap-2 font-body text-sm font-semibold text-[#FF9A43] transition-colors hover:text-[#FF690D]"
            >
              <span>Buka Pusat Informasi</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </ScrollReveal>
        </div>

        {HAS_SAMPLE_INFORMATION && (
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#14161A] px-3.5 py-1.5 font-body text-[11px] text-[#A5A5A5]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF9A43]" aria-hidden="true" />
            Entri berlabel [CONTOH] adalah data contoh, bukan pengumuman resmi sekolah.
          </p>
        )}

        {/* Editorial list with hairline dividers */}
        <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {latest.length === 0 && (
            <p className="py-8 font-body text-sm text-[#A5A5A5]">Belum ada pengumuman.</p>
          )}
          {latest.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.05}>
              <Link
                to={`/informasi/${item.slug}`}
                className="group flex flex-col gap-4 py-6 sm:py-7 md:grid md:grid-cols-12 md:items-center md:gap-6 transition-colors hover:bg-white/[0.02]"
              >
                <div className="md:col-span-3 flex flex-wrap items-center gap-2">
                  <CategoryBadge category={item.category} compact />
                  {item.status && <StatusBadge status={item.status} />}
                </div>

                <div className="md:col-span-6 min-w-0">
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#F5F5F3] transition-colors group-hover:text-[#FF9A43]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-body text-sm text-[#A5A5A5] line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4">
                  <span className="font-body text-xs text-[#A5A5A5] whitespace-nowrap">
                    {formatDateID(item.publishedAt, 'short')}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#A5A5A5] transition duration-300 group-hover:border-[#FF690D] group-hover:bg-[#FF690D] group-hover:text-[#08090B]">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
