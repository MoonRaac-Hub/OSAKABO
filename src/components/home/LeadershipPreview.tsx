import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MPK_DEPARTMENTS, OSIS_DEPARTMENTS } from '../../data/organization';
import { ScrollReveal } from '../motion/ScrollReveal';
import { SectionHeading } from '../ui/SectionHeading';

export function LeadershipPreview() {
  const sekbidCount = OSIS_DEPARTMENTS.filter((d) => !d.isCore).length;
  const komisiCount = MPK_DEPARTMENTS.filter((d) => !d.isCore).length;

  return (
    <section
      aria-labelledby="leadership-preview-heading"
      className="border-b border-white/[0.08] bg-[#08090B]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <ScrollReveal className="lg:col-span-7">
            <SectionHeading
              id="leadership-preview-heading"
              eyebrow="02 / Struktur Kepengurusan"
              title="Dua peran, satu"
              accent="irama kerja."
              description="OSIS bergerak sebagai pelaksana kegiatan siswa melalui Pengurus Inti dan 10 Sekbid, sementara MPK mengemban fungsi legislasi, aspirasi, dan pengawasan melalui Pengurus Inti dan 3 Komisi. Data nama pengurus akan ditampilkan setelah rilis resmi."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-5 lg:text-right">
            <Link
              to="/tentang#kepengurusan"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111316] px-6 py-3 min-h-[46px] font-body text-sm font-medium text-[#F5F5F3] transition duration-300 hover:border-[#FF690D]/70 hover:text-[#FF9A43]"
            >
              <span>Lihat Struktur Lengkap</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </ScrollReveal>
        </div>

        {/* Asymmetric editorial division strip (NO uniform boxy grid) */}
        <div className="mt-12 grid grid-cols-1 gap-px bg-white/[0.08] lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-7 bg-[#111316] p-7 sm:p-10 transition-colors hover:bg-[#14171B]">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <p className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43]">
                  Eksekutif Siswa
                </p>
                <h3
                  className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F3]"
                >
                  OSIS
                </h3>
              </div>
              <p className="font-display text-sm font-semibold text-[#A5A5A5]">
                Pengurus Inti +{' '}
                <span className="text-[#F5F5F3]">{sekbidCount} Sekbid</span>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {OSIS_DEPARTMENTS.filter((d) => !d.isCore).map((dept) => (
                <span
                  key={dept.id}
                  className="border border-white/[0.08] bg-[#08090B]/70 px-3 py-1.5 font-body text-xs text-[#F5F5F3]/80"
                >
                  {dept.shortName}
                </span>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.12}
            className="lg:col-span-5 bg-[#0D0F13] p-7 sm:p-10 transition-colors hover:bg-[#13161B]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <p className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43]">
                  Legislatif &amp; Aspirasi
                </p>
                <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F5F5F3]">
                  MPK
                </h3>
              </div>
              <p className="font-display text-sm font-semibold text-[#A5A5A5]">
                Pengurus Inti +{' '}
                <span className="text-[#F5F5F3]">{komisiCount} Komisi</span>
              </p>
            </div>
            <ul className="mt-6 divide-y divide-white/[0.07]">
              {MPK_DEPARTMENTS.filter((d) => !d.isCore).map((dept) => (
                <li
                  key={dept.id}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <span className="font-body text-[#F5F5F3]/90">{dept.name}</span>
                  <span className="font-body text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A5A5A5]">
                    Komisi {dept.code}
                  </span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>

        {[...OSIS_DEPARTMENTS, ...MPK_DEPARTMENTS].some((d) =>
          d.members.some((m) => m.isPlaceholder),
        ) && (
          <p className="mt-5 font-body text-xs text-[#A5A5A5]">
            * Foto dan nama sebagian pengurus belum diumumkan.
          </p>
        )}
      </div>
    </section>
  );
}
