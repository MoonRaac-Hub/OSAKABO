import { useEffect, useState } from 'react';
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
import { DepartmentAccordion } from '../components/about/DepartmentAccordion';
import { CINEMATIC_EASE } from '../components/motion/motionConfig';

export function AboutPage() {
  const location = useLocation();
  useDocumentTitle('Tentang & Kepengurusan');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const activeGroup: OrganizationGroup =
    searchParams.get('org') === 'mpk' ? 'MPK' : 'OSIS';
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (location.hash === '#kepengurusan') {
      const target = document.getElementById('kepengurusan');
      if (target) {
        const timer = window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
        return () => window.clearTimeout(timer);
      }
    }
  }, [location.hash]);

  const handleGroupChange = (group: OrganizationGroup) => {
    // hash dipertahankan supaya halaman tidak melompat ke atas
    navigate(
      { search: group === 'MPK' ? '?org=mpk' : '', hash: location.hash },
      { replace: true },
    );
    setExpandedId(null);
  };

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const departments =
    activeGroup === 'OSIS' ? OSIS_DEPARTMENTS : MPK_DEPARTMENTS;

  return (
    <PageTransition>
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#08090B]">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-80 w-96 opacity-30"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(255, 105, 13, 0.35) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <SectionHeading
            as="h1"
            eyebrow="01 / Tentang & Kepengurusan"
            title="Mengenal OSAKABO"
            accent="lebih dekat."
            description="Profil OSIS & MPK SMK Negeri 2 Bojonegoro periode 2026/2027, visi dan misi resmi, serta struktur kepengurusan interaktif."
          />
        </div>
      </section>

      <AboutIntro />
      <VisionMission />

      {/* Interactive Leadership Section */}
      <section id="kepengurusan" className="scroll-mt-24 bg-[#08090B]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="03 / Struktur Kepengurusan"
              title="Kenali setiap"
              accent="divisi."
              description="Pilih OSIS atau MPK, lalu klik salah satu divisi untuk membuka daftar pengurus (foto, nama, panggilan, jabatan, dan kelas)."
            />
            <OrganizationSwitcher
              active={activeGroup}
              onChange={handleGroupChange}
              osisCount={OSIS_DEPARTMENTS.length}
              mpkCount={MPK_DEPARTMENTS.length}
            />
          </div>

          <div className="mt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#FF9A43]">
                    {activeGroup === 'OSIS'
                      ? 'OSIS — Pengurus Inti & 10 Sekbid'
                      : 'MPK — Pengurus Inti & 3 Komisi'}
                  </p>
                  <p className="font-body text-xs text-[#A5A5A5]">
                    Klik baris divisi untuk membuka / menutup daftar pengurus
                  </p>
                </div>

                <DepartmentAccordion
                  departments={departments}
                  expandedId={expandedId}
                  onToggle={handleToggle}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
