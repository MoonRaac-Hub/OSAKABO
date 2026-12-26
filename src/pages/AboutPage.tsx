import { useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { AnimatePresence, motion } from 'framer-motion';
import { MPK_DEPARTMENTS, OSIS_DEPARTMENTS } from '../data/organization';
import type { OrganizationGroup } from '../types';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AboutIntro } from '../components/about/AboutIntro';
import { VisionMission } from '../components/about/VisionMission';
import { OrganizationSwitcher } from '../components/about/OrganizationSwitcher';
import { DivisionExplorer } from '../components/about/DivisionExplorer';
import { Ribbon } from '../components/motion/Ribbon';
import { ParallaxWord } from '../components/motion/ParallaxWord';
import { CINEMATIC_EASE } from '../components/motion/motionConfig';

export function AboutPage() {
  const location = useLocation();
  useDocumentTitle('Tentang & Kepengurusan');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const activeGroup: OrganizationGroup =
    searchParams.get('org') === 'mpk' ? 'MPK' : 'OSIS';
  const selectedId = searchParams.get('divisi');
  const fromList = Boolean((location.state as { fromList?: boolean } | null)?.fromList);

  useEffect(() => {
    // tautan langsung ke satu divisi: gulir ke daftar pengurusnya
    if (location.hash !== '#kepengurusan' && !selectedId) return;
    const timer = window.setTimeout(() => {
      document
        .getElementById(selectedId ? 'pengurus' : 'kepengurusan')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  // hash selalu dipertahankan supaya halaman tidak melompat ke atas
  const goTo = (
    group: OrganizationGroup,
    divisi: string | null,
    options: { replace: boolean; state?: unknown },
  ) => {
    const params = new URLSearchParams();
    if (group === 'MPK') params.set('org', 'mpk');
    if (divisi) params.set('divisi', divisi);
    const search = params.toString();
    navigate({ search: search ? `?${search}` : '', hash: location.hash }, options);
  };

  // Membuka divisi menambah riwayat, jadi tombol "kembali" di HP menutupnya.
  const handleSelect = (id: string) =>
    goTo(activeGroup, id, {
      replace: Boolean(selectedId),
      state: { fromList: selectedId ? fromList : true },
    });

  const handleBack = () => {
    if (fromList) navigate(-1);
    else goTo(activeGroup, null, { replace: true });
  };

  const departments =
    activeGroup === 'OSIS' ? OSIS_DEPARTMENTS : MPK_DEPARTMENTS;

  return (
    <PageTransition>
      {/* Page Hero */}
      <section className="relative">
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <SectionHeading
            as="h1"
            eyebrow="Tentang & Kepengurusan"
            title="Mengenal OSAKABO"
            accent="lebih dekat."
            description="Profil, visi misi, dan pengurus OSIS & MPK periode 2026/2027."
          />
        </div>
      </section>

      <AboutIntro />
      <Ribbon side="right" tone="pink" />
      <VisionMission />

      <ParallaxWord text="KEPENGURUSAN" />

      <section id="kepengurusan" className="scroll-mt-20 lg:scroll-mt-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Struktur Kepengurusan"
              title="Kenali setiap"
              accent="divisi."
              description="Ketuk satu divisi untuk melihat pengurusnya."
            />
            <OrganizationSwitcher
              active={activeGroup}
              onChange={(group) => goTo(group, null, { replace: true })}
              osisCount={OSIS_DEPARTMENTS.length}
              mpkCount={MPK_DEPARTMENTS.length}
            />
          </div>

          <div id="pengurus" className="mt-8 scroll-mt-4 sm:mt-12 lg:scroll-mt-28">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeGroup}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
              >
                <DivisionExplorer
                  departments={departments}
                  selectedId={selectedId}
                  onSelect={handleSelect}
                  onBack={handleBack}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
