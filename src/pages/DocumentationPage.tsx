import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { DOCUMENTATION_ACTIVITIES, DOCUMENTATION_CATEGORIES } from '../data/documentation';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { DocumentationGallery } from '../components/docs/DocumentationGallery';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { CINEMATIC_EASE } from '../components/motion/motionConfig';

const ALL = 'Semua';

export function DocumentationPage() {
  useDocumentTitle('Dokumentasi');
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const hasData = DOCUMENTATION_ACTIVITIES.length > 0;

  // Saat sudah ada data, hanya kategori yang terisi yang ditampilkan.
  const categories = DOCUMENTATION_CATEGORIES.filter(
    (name) => !hasData || DOCUMENTATION_ACTIVITIES.some((item) => item.category === name),
  );
  const category = categories.find((name) => name === searchParams.get('kategori')) ?? ALL;

  const update = (next: { q?: string; kategori?: string }) => {
    const q = next.q ?? query;
    const kategori = next.kategori ?? category;
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (kategori !== ALL) params.set('kategori', kategori);
    setSearchParams(params, { replace: true });
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = DOCUMENTATION_ACTIVITIES.filter((item) => {
    const text = `${item.title} ${item.date} ${item.shortDescription} ${item.category}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const results = category === ALL ? matches : matches.filter((item) => item.category === category);

  const groups =
    category === ALL
      ? categories
          .map((name) => ({ name, items: results.filter((item) => item.category === name) }))
          .filter((group) => group.items.length > 0)
      : [{ name: category, items: results }];

  const emptyText = !hasData
    ? 'Dokumentasi kegiatan segera diunggah.'
    : `Tidak ada kegiatan yang cocok${query ? ` dengan “${query}”` : ''}. Coba kata lain atau pilih Semua.`;

  return (
    <PageTransition>
      <section>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-8 pb-6 sm:pt-20 lg:pt-24">
          <SectionHeading
            as="h1"
            eyebrow="Dokumentasi Kegiatan"
            title="Arsip visual"
            accent="per kegiatan."
            description="Cari nama kegiatan atau pilih kategorinya."
          />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20">
          <div role="search" className="relative max-w-xl">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 z-10 h-4.5 w-4.5 -translate-y-1/2 text-[#A5A5A5]" />
            <input
              type="search"
              name="q"
              value={query}
              onChange={(event) => update({ q: event.target.value })}
              onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              aria-label="Cari dokumentasi"
              placeholder="Cari kegiatan…"
              className="h-13 w-full rounded-full border border-white/12 bg-white/[0.05] pl-11 pr-13 font-body text-base text-[#F5F5F3] backdrop-blur-md transition-colors placeholder:text-[#8C8C8C] focus:border-[#FF690D] [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => update({ q: '' })}
                aria-label="Hapus pencarian"
                className="absolute right-1.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#A5A5A5] hover:text-[#F5F5F3]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Pilih kategori dokumentasi"
            className="swipe-row -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {[ALL, ...categories].map((name) => {
              const active = name === category;
              const count =
                name === ALL ? matches.length : matches.filter((item) => item.category === name).length;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ kategori: name })}
                  className={`relative flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 font-body text-[13px] font-semibold transition-colors active:scale-95 ${
                    active
                      ? 'border-transparent text-[#08090B]'
                      : 'border-white/12 bg-white/[0.035] text-[#D5D5D3] hover:border-[#FF690D]/60'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="doc-category-pill"
                      transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
                      className="absolute inset-0 rounded-full bg-[#FF690D]"
                    />
                  )}
                  <span className="relative">{name}</span>
                  {hasData && <span className="relative text-[11px] tabular-nums opacity-70">{count}</span>}
                </button>
              );
            })}
          </div>

          <p role="status" className="sr-only">
            {results.length} kegiatan ditampilkan
          </p>

          <div className="mt-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: CINEMATIC_EASE }}
                className="space-y-10"
              >
                {results.length === 0 ? (
                  <p className="rounded-2xl bg-white/[0.035] px-5 py-10 text-center font-body text-sm text-[#A5A5A5]">
                    {emptyText}
                  </p>
                ) : (
                  groups.map((group) => (
                    <section key={group.name} aria-label={group.name}>
                      <h2 className="mb-4 flex items-baseline gap-3 font-display text-xl font-bold text-[#F5F5F3]">
                        {group.name}
                        <span className="font-body text-xs font-medium text-[#A5A5A5]">
                          {group.items.length} kegiatan
                        </span>
                      </h2>
                      <DocumentationGallery activities={group.items} />
                    </section>
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
