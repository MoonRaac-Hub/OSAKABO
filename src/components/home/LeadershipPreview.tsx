import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MPK_DEPARTMENTS, OSIS_DEPARTMENTS } from '../../data/organization';
import { ScrollReveal } from '../motion/ScrollReveal';
import { SectionHeading } from '../ui/SectionHeading';

const GROUPS = [
  {
    name: 'OSIS',
    role: 'Pelaksana kegiatan siswa',
    unit: 'Sekbid',
    departments: OSIS_DEPARTMENTS.filter((d) => !d.isCore),
    query: '?',
    span: 'lg:col-span-7',
    from: 'left',
  },
  {
    name: 'MPK',
    role: 'Aspirasi dan pengawasan',
    unit: 'Komisi',
    departments: MPK_DEPARTMENTS.filter((d) => !d.isCore),
    query: '?org=mpk&',
    span: 'lg:col-span-5',
    from: 'right',
  },
] as const;

export function LeadershipPreview() {
  return (
    <section aria-labelledby="leadership-preview-heading">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <ScrollReveal from="left">
            <SectionHeading
              id="leadership-preview-heading"
              eyebrow="Struktur Kepengurusan"
              title="Dua peran, satu"
              accent="irama kerja."
              description="Ketuk nama sekbid atau komisi untuk melihat pengurusnya."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="shrink-0">
            <Link
              to="/tentang#kepengurusan"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 min-h-[46px] font-body text-sm font-medium text-[#F5F5F3] transition duration-300 hover:border-[#FF690D]/70 hover:text-[#FF9A43]"
            >
              <span>Lihat Struktur Lengkap</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {GROUPS.map((group) => (
            <ScrollReveal
              key={group.name}
              from={group.from}
              className={`${group.span} spotlight min-w-0 rounded-3xl border border-white/[0.08] bg-[#111316]/75 p-5 sm:p-8`}
            >
              <div className="flex items-end justify-between gap-4">
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F3]">
                  {group.name}
                </h3>
                <p className="font-display text-sm font-semibold text-[#FF9A43]">
                  {group.departments.length} {group.unit}
                </p>
              </div>
              <p className="mt-1 font-body text-[13px] text-[#A5A5A5]">{group.role}</p>

              {/* HP: digeser ke samping. Desktop: dibungkus. */}
              <ul className="swipe-row relative z-[2] -mx-5 mt-5 flex snap-x gap-2 overflow-x-auto px-5 py-1 scroll-px-5 sm:-mx-8 sm:px-8 sm:scroll-px-8 lg:flex-wrap lg:overflow-visible">
                {group.departments.map((dept) => (
                  <li key={dept.id} className="shrink-0 snap-start">
                    <Link
                      to={`/tentang${group.query}divisi=${dept.id}#kepengurusan`}
                      className="flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-[#08090B]/60 px-4 font-body text-[13px] text-[#F5F5F3]/90 transition-colors hover:border-[#FF690D]/60 hover:text-[#FF9A43] active:border-[#FF690D]"
                    >
                      {group.name === 'MPK' ? dept.name : dept.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
