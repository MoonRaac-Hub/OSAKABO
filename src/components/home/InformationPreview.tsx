import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HAS_SAMPLE_INFORMATION, SORTED_INFORMATION } from '../../lib/content';
import { ScrollReveal } from '../motion/ScrollReveal';
import { SectionHeading } from '../ui/SectionHeading';
import { InformationCard } from '../info/InformationCard';

export function InformationPreview() {
  const latest = SORTED_INFORMATION.slice(0, 4);

  return (
    <section
      aria-labelledby="info-preview-heading"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal from="left">
            <SectionHeading
              id="info-preview-heading"
              eyebrow="Pusat Informasi"
              title="Kabar terbaru dalam"
              accent="satu kanal."
              description="Pengumuman, agenda, info kelas, dan kabar organisasi."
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
            Entri berlabel Data Contoh adalah data contoh, bukan pengumuman resmi sekolah.
          </p>
        )}

        <div className="mt-6 space-y-3">
          {latest.length === 0 && (
            <p className="rounded-2xl bg-white/[0.035] px-5 py-8 text-center font-body text-sm text-[#A5A5A5]">Belum ada pengumuman.</p>
          )}
          {latest.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.05}>
              <InformationCard item={item} highlight={item.isImportant} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
