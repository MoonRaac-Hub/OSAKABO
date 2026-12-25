import { OFFICIAL_LOGOS, SITE_CONFIG } from '../../data/site';
import { ScrollReveal } from '../motion/ScrollReveal';

export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-intro-heading"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-10 sm:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ScrollReveal from="left" className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="halo flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#14161A] p-2">
                <img
                  src={OFFICIAL_LOGOS.osakabo.src}
                  width={OFFICIAL_LOGOS.osakabo.width}
                  height={OFFICIAL_LOGOS.osakabo.height}
                  alt={OFFICIAL_LOGOS.osakabo.alt}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#F5F5F3]">
                  {SITE_CONFIG.fullName}
                </p>
                <p className="font-body text-xs tracking-[0.16em] uppercase text-[#FF9A43]">
                  Periode {SITE_CONFIG.period} • {SITE_CONFIG.theme}
                </p>
              </div>
            </div>

            <h2
              id="about-intro-heading"
              className="font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#F5F5F3]"
            >
              Satu wadah untuk <span className="text-[#FF690D]">berkarya</span> dan
              menyuarakan aspirasi.
            </h2>

            <p className="font-body text-sm sm:text-[15px] leading-[1.75] text-[#ADADAD]">
              OSAKABO merupakan identitas bersama OSIS dan MPK SMK Negeri 2
              Bojonegoro pada periode {SITE_CONFIG.period}.
              <span className="hidden sm:inline">{' '}Melalui portal Hub &amp;
              Connect ini, siswa dapat mengenal organisasi lebih dekat, memantau
              informasi penting, serta menelusuri arsip kegiatan dengan mudah.</span>
            </p>
          </ScrollReveal>

          <div className="swipe-row -mx-5 flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto px-5 scroll-px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:col-span-7">
            <ScrollReveal
              from="zoom"
              delay={0.08}
              className="spotlight flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#111316]/75 p-6 sm:w-auto sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43]">
                    OSIS
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#181A1F] p-1.5">
                    <img
                      src={OFFICIAL_LOGOS.osis.src}
                      width={OFFICIAL_LOGOS.osis.width}
                      height={OFFICIAL_LOGOS.osis.height}
                      alt={OFFICIAL_LOGOS.osis.alt}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-[#F5F5F3]">
                  Organisasi Siswa Intra Sekolah
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#A5A5A5]">
                  Wadah resmi siswa sebagai penggerak kegiatan sekolah, pembinaan
                  karakter, pengembangan minat bakat, dan ruang kolaborasi yang
                  menaungi seluruh elemen siswa melalui Pengurus Inti dan 10 Sekbid.
                </p>
              </div>
              <p className="mt-5 font-body text-xs font-medium text-[#FF9A43]">
                Peran utama: Perencanaan &amp; pelaksanaan kegiatan siswa
              </p>
            </ScrollReveal>

            <ScrollReveal
              from="zoom"
              delay={0.14}
              className="spotlight flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#111316]/75 p-6 sm:w-auto sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43]">
                    MPK
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#181A1F] p-1.5">
                    <img
                      src={OFFICIAL_LOGOS.mpk.src}
                      width={OFFICIAL_LOGOS.mpk.width}
                      height={OFFICIAL_LOGOS.mpk.height}
                      alt={OFFICIAL_LOGOS.mpk.alt}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-[#F5F5F3]">
                  Majelis Perwakilan Kelas
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#A5A5A5]">
                  Organisasi perwakilan siswa yang mengemban fungsi legislasi,
                  penampungan serta penyaluran aspirasi, dan pengawasan terhadap
                  OSIS melalui Pengurus Inti dan 3 Komisi.
                </p>
              </div>
              <p className="mt-5 font-body text-xs font-medium text-[#FF9A43]">
                Peran utama: Legislasi, aspirasi &amp; pengawasan OSIS
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Purpose statement strip */}
        <ScrollReveal
          delay={0.16}
          className="mt-10 border-l-2 border-[#FF690D] pl-5 sm:pl-7 py-1"
        >
          <p className="font-body text-[10px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43]">
            Tujuan Bersama
          </p>
          <p className="mt-2 max-w-3xl font-body text-sm sm:text-base leading-relaxed text-[#F5F5F3]/85">
            Menciptakan lingkungan SMK Negeri 2 Bojonegoro yang disiplin, aktif,
            terbuka terhadap aspirasi, serta kolaboratif tanpa sekat antara pengurus,
            ekstrakurikuler, guru, dan seluruh siswa.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
