import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { MPK_DEPARTMENTS, OSIS_DEPARTMENTS } from '../../data/organization';
import { OFFICIAL_LOGOS } from '../../data/site';
import { ScrollReveal } from '../motion/ScrollReveal';
import { SectionHeading } from '../ui/SectionHeading';

const GROUPS = [
  {
    name: 'OSIS',
    logo: OFFICIAL_LOGOS.osis,
    role: 'Pelaksana kegiatan siswa',
    unit: 'Sekbid',
    departments: OSIS_DEPARTMENTS,
    query: '?',
    span: 'lg:col-span-7',
    grid: 'grid-cols-2 sm:grid-cols-3',
    from: 'left',
  },
  {
    name: 'MPK',
    logo: OFFICIAL_LOGOS.mpk,
    role: 'Aspirasi dan pengawasan',
    unit: 'Komisi',
    departments: MPK_DEPARTMENTS,
    query: '?org=mpk&',
    span: 'lg:col-span-5',
    grid: 'grid-cols-1',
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

        <div className="mt-8 sm:mt-12 grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
          {GROUPS.map((group) => (
            <ScrollReveal
              key={group.name}
              from={group.from}
              className={`${group.span} spotlight min-w-0 rounded-3xl border border-white/[0.09] bg-gradient-to-b ${group.name === 'MPK' ? 'from-fire/[0.14]' : 'from-[#FF690D]/[0.12]'} via-[#14151A]/90 to-[#111316]/90 p-4 sm:p-7`}
            >
              <div className="flex items-center gap-3.5 px-1">
                <img
                  src={group.logo.src}
                  width={group.logo.width}
                  height={group.logo.height}
                  alt=""
                  loading="lazy"
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-title text-2xl font-extrabold leading-none tracking-[-0.02em] text-[#F5F5F3]">
                    {group.name}
                  </h3>
                  <p className="mt-1.5 font-body text-xs text-[#B5B5B5]">{group.role}</p>
                </div>
                <p className="shrink-0 text-right">
                  <span className="block font-title text-3xl font-extrabold leading-none text-[#FF9A43]">
                    {group.departments.filter((d) => !d.isCore).length}
                  </span>
                  <span className="font-body text-[11px] text-[#B5B5B5]">{group.unit}</span>
                </p>
              </div>

              <ul className={`relative z-[2] mt-5 grid gap-2 ${group.grid}`}>
                {group.departments.map((dept) => (
                  <li key={dept.id} className={dept.isCore ? 'col-span-full' : ''}>
                    <Link
                      to={`/tentang${group.query}divisi=${dept.id}#kepengurusan`}
                      className={
                        dept.isCore
                          ? 'flex min-h-[52px] items-center justify-between gap-3 rounded-2xl bg-[#FF690D] px-4 font-body text-sm font-bold text-[#08090B] transition active:scale-[0.98] hover:bg-[#FF9A43]'
                          : group.name === 'MPK'
                            ? 'flex min-h-[60px] items-center gap-3 rounded-2xl border border-white/[0.09] bg-[#08090B]/70 px-3.5 transition hover:border-[#FF690D]/60 active:scale-[0.98]'
                            : 'flex h-full min-h-[76px] flex-col justify-center gap-1 rounded-2xl border border-white/[0.09] bg-[#08090B]/70 px-3.5 py-3 transition hover:border-[#FF690D]/60 active:scale-[0.97]'
                      }
                    >
                      {dept.isCore ? (
                        <>
                          <span>{dept.name}</span>
                          <ChevronRight aria-hidden="true" className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          <span
                            className={`font-title font-extrabold text-[#FF9A43] ${
                              group.name === 'MPK'
                                ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF690D]/15 text-sm'
                                : 'text-xs'
                            }`}
                          >
                            {dept.code}
                          </span>
                          <span className="font-body text-[13px] font-semibold leading-snug text-[#F5F5F3]">
                            {group.name === 'MPK' ? dept.name : dept.shortName}
                          </span>
                        </>
                      )}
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
