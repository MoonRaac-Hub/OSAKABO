import { ArrowUpRight, Globe, Instagram, Mail, Play } from 'lucide-react';
import { CONTACT_LINKS, OFFICIAL_LOGOS, SITE_CONFIG } from '../../data/site';
import { ScrollReveal } from '../motion/ScrollReveal';

const CHANNELS = [
  {
    key: 'instagram',
    icon: Instagram,
    data: CONTACT_LINKS.instagram,
    accent: 'text-[#FF9A43]',
    external: true,
    actionLabel: 'Buka Instagram',
  },
  {
    key: 'tiktok',
    icon: Play,
    data: CONTACT_LINKS.tiktok,
    accent: 'text-[#FF9A43]',
    external: true,
    actionLabel: 'Buka TikTok',
  },
  {
    key: 'email',
    icon: Mail,
    data: CONTACT_LINKS.email,
    accent: 'text-[#FF9A43]',
    external: false,
    actionLabel: 'Kirim Email',
  },
  {
    key: 'website',
    icon: Globe,
    data: CONTACT_LINKS.website,
    accent: 'text-[#FF9A43]',
    external: true,
    actionLabel: 'Kunjungi Website',
  },
] as const;

export function ContactSection() {
  return (
    <section>
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pb-14 pt-2 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Identity panel */}
          <ScrollReveal from="left" className="hidden space-y-6 lg:col-span-4 lg:block">
            <div className="rounded-3xl border border-white/[0.08] bg-[#111316]/75 p-7 sm:p-8">
              <div className="flex items-center gap-3.5 pb-6 border-b border-white/[0.08]">
                <img
                  src={OFFICIAL_LOGOS.osakabo.src}
                  width={OFFICIAL_LOGOS.osakabo.width}
                  height={OFFICIAL_LOGOS.osakabo.height}
                  alt={OFFICIAL_LOGOS.osakabo.alt}
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <div>
                  <h2 className="capitalize font-title text-xl font-extrabold text-[#F5F5F3]">
                    {SITE_CONFIG.fullName}
                  </h2>
                  <p className="font-body text-xs tracking-[0.16em] uppercase text-[#FF9A43]">
                    Periode {SITE_CONFIG.period}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4 font-body text-sm text-[#A5A5A5] leading-relaxed">
                <p>
                  Seluruh komunikasi publik, informasi kegiatan, dan koordinasi
                  resmi {SITE_CONFIG.organization} diarahkan melalui kanal yang
                  tercantum di halaman ini.
                </p>
                <p className="text-xs border-l-2 border-[#FF690D] pl-3.5 text-[#F5F5F3]/80">
                  Website ini tidak menggunakan formulir pesan internal maupun
                  penyimpanan data pengunjung. Silakan hubungi kami langsung
                  melalui kanal resmi di samping.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-[#111316]/75 p-6">
              <p className="font-body text-[10px] font-semibold tracking-[0.22em] uppercase text-[#A5A5A5] mb-3">
                Identitas Resmi
              </p>
              <img
                src={OFFICIAL_LOGOS.osisPill.src}
                width={OFFICIAL_LOGOS.osisPill.width}
                height={OFFICIAL_LOGOS.osisPill.height}
                alt={OFFICIAL_LOGOS.osisPill.alt}
                className="w-full max-w-[280px] rounded-full bg-white p-1.5 object-contain"
              />
            </div>
          </ScrollReveal>

          {/* Direct contact channels */}
          <div className="lg:col-span-8 divide-y divide-white/[0.08]">
            {CHANNELS.map(({ key, icon: Icon, data, external, actionLabel }, idx) => (
              <ScrollReveal key={key} delay={idx * 0.06}>
                <a
                  href={data.url}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:py-8 transition-colors hover:bg-white/[0.02] px-2 sm:px-4"
                >
                  <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#14161A] text-[#FF9A43] transition-colors group-hover:border-[#FF690D] group-hover:bg-[#FF690D] group-hover:text-[#08090B]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-body text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A5A5A5]">
                        {data.platform}
                      </p>
                      <h3 className="mt-1 font-title text-[15px] min-[400px]:text-lg sm:text-2xl font-extrabold tracking-[-0.02em] text-[#F5F5F3] transition-colors group-hover:text-[#FF9A43] break-all sm:break-normal">
                        {data.handle}
                      </h3>
                      <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-[#A5A5A5]">
                        {data.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-[#111316] px-4 py-2.5 min-h-[42px] font-body text-xs font-semibold text-[#F5F5F3] transition duration-300 group-hover:border-[#FF690D] group-hover:bg-[#FF690D]/12 group-hover:text-[#FF9A43] self-start sm:self-center">
                    <span>{actionLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
