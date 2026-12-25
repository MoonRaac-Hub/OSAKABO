import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { INFORMATION_CATEGORIES } from '../data/information';
import {
  HAS_SAMPLE_INFORMATION,
  SORTED_INFORMATION as INFORMATION_ITEMS,
} from '../lib/content';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  InformationFilters,
  type FilterValue,
} from '../components/info/InformationFilters';
import { InformationItem } from '../components/info/InformationItem';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import { CINEMATIC_EASE } from '../components/motion/motionConfig';

const PAGE_SIZE = 4;

export function InformationPage() {
  useDocumentTitle('Pusat Informasi');
  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('kategori') ?? '';
  const filter: FilterValue = Object.hasOwn(INFORMATION_CATEGORIES, param)
    ? (param as FilterValue)
    : 'all';
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const importantItems = useMemo(
    () => INFORMATION_ITEMS.filter((item) => item.isImportant),
    [],
  );

  const counts = useMemo<Record<FilterValue, number>>(
    () => ({
      all: INFORMATION_ITEMS.length,
      'event-agenda': INFORMATION_ITEMS.filter((i) => i.category === 'event-agenda')
        .length,
      'info-kelas': INFORMATION_ITEMS.filter((i) => i.category === 'info-kelas')
        .length,
      'pengumuman-sekolah': INFORMATION_ITEMS.filter(
        (i) => i.category === 'pengumuman-sekolah',
      ).length,
      'info-organisasi': INFORMATION_ITEMS.filter(
        (i) => i.category === 'info-organisasi',
      ).length,
    }),
    [],
  );

  const filteredItems = useMemo(() => {
    if (filter === 'all') return INFORMATION_ITEMS;
    return INFORMATION_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleItems.length < filteredItems.length;

  const handleFilterChange = (next: FilterValue) => {
    setSearchParams(next === 'all' ? {} : { kategori: next }, { replace: true });
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#08090B]">
        <div
          className="pointer-events-none absolute -top-24 left-0 h-80 w-96 opacity-25"
          style={{
            background:
              'radial-gradient(circle at 20% 25%, rgba(255, 105, 13, 0.35) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <SectionHeading
            as="h1"
            eyebrow="Pusat Informasi"
            title="Satu pusat,"
            accent="empat kategori."
            description="Seluruh agenda kegiatan, informasi kelas, pengumuman sekolah, dan pembaruan organisasi dalam satu halaman terstruktur dengan kode warna kategori."
          />

          {HAS_SAMPLE_INFORMATION && (
          <div className="mt-8 flex items-start gap-3 max-w-2xl border border-[#FF9A43]/30 bg-[#FF690D]/[0.06] px-4 py-3.5 text-xs sm:text-sm text-[#F5F5F3]/88">
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9A43]" />
            <p className="font-body leading-relaxed">
              <strong className="font-semibold text-[#FF9A43]">Catatan Data Contoh:</strong>{' '}
              Seluruh entri yang tampil saat ini merupakan data dummy (ditandai{' '}
              <span className="font-semibold">[CONTOH]</span>) untuk memperlihatkan alur
              fitur, bukan pengumuman resmi dari SMK Negeri 2 Bojonegoro.
            </p>
          </div>
          )}
        </div>
      </section>

      {/* Important Announcements */}
      {importantItems.length > 0 && (
        <section className="border-b border-white/[0.08] bg-[#0B0C0F]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
            <p className="font-body text-[11px] font-semibold tracking-[0.24em] uppercase text-[#FF9A43] mb-6">
              Sorotan / Pengumuman Penting
            </p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {importantItems.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 0.06}>
                  <InformationItem item={item} featured />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filter & List */}
      <section className="bg-[#08090B]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="flex flex-col gap-6 pb-8 border-b border-white/[0.08]">
            <div>
              <p className="font-body text-[11px] font-semibold tracking-[0.24em] uppercase text-[#A5A5A5] mb-2">
                Filter Kategori
              </p>
              <InformationFilters
                active={filter}
                onChange={handleFilterChange}
                counts={counts}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: CINEMATIC_EASE }}
              className="divide-y divide-white/[0.08] border-b border-white/[0.08]"
            >
              {visibleItems.length === 0 && (
                <p className="py-10 text-center font-body text-sm text-[#A5A5A5]">
                  Belum ada informasi di kategori ini.
                </p>
              )}
              {visibleItems.map((item) => (
                <InformationItem key={item.id} item={item} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Load More / Pagination control */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="font-body text-xs text-[#A5A5A5]">
              Menampilkan{' '}
              <span className="text-[#F5F5F3] font-semibold">
                {visibleItems.length}
              </span>{' '}
              dari{' '}
              <span className="text-[#F5F5F3] font-semibold">
                {filteredItems.length}
              </span>{' '}
              informasi
            </p>

            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex items-center justify-center rounded-full border border-[#FF690D]/70 bg-transparent px-7 py-3 min-h-[44px] font-body text-sm font-semibold text-[#F5F5F3] transition duration-300 hover:border-[#FF690D] hover:bg-[#FF690D] hover:text-[#08090B] active:scale-[0.98]"
              >
                Muat Lebih Banyak
              </button>
            ) : (
              filteredItems.length > PAGE_SIZE && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(PAGE_SIZE)}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-2.5 min-h-[42px] font-body text-xs font-medium text-[#A5A5A5] transition-colors hover:border-white/30 hover:text-[#F5F5F3]"
                >
                  Tampilkan Lebih Sedikit
                </button>
              )
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
