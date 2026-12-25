import { FolderKanban } from 'lucide-react';
import { DOCUMENTATION_ACTIVITIES } from '../data/documentation';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { DocumentationGallery } from '../components/docs/DocumentationGallery';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export function DocumentationPage() {
  useDocumentTitle('Dokumentasi');
  const filledCount = DOCUMENTATION_ACTIVITIES.filter((d) => !d.isPlaceholder).length;

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#08090B]">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-80 w-96 opacity-28"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(255, 105, 13, 0.32) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              as="h1"
              eyebrow="Dokumentasi Kegiatan"
              title="Arsip visual"
              accent="per kegiatan."
              description="Dokumentasi dikelompokkan berdasarkan nama kegiatan. Pilih salah satu kegiatan untuk melihat foto pilihan dan tautan menuju album Google Drive lengkap."
            />
            <div className="inline-flex items-center gap-3 self-start lg:self-end border border-white/[0.1] bg-[#111316] px-4 py-3">
              <FolderKanban aria-hidden="true" className="h-4.5 w-4.5 text-[#FF9A43]" />
              <div className="font-body text-xs">
                <p className="text-[#F5F5F3] font-semibold">
                  {DOCUMENTATION_ACTIVITIES.length} Kegiatan
                </p>
                <p className="text-[#A5A5A5]">
                  {filledCount > 0
                    ? `${filledCount} kegiatan terpublikasi`
                    : 'Dokumentasi segera diunggah'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery of 16 activity slots */}
      <section className="bg-[#0B0C0F]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          {DOCUMENTATION_ACTIVITIES.length > 0 ? (
            <DocumentationGallery activities={DOCUMENTATION_ACTIVITIES} />
          ) : (
            <p className="py-10 text-center font-body text-sm text-[#A5A5A5]">
              Dokumentasi kegiatan segera diunggah.
            </p>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
