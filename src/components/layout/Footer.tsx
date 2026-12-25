import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Mail } from 'lucide-react';
import {
  CONTACT_LINKS,
  NAV_ITEMS,
  OFFICIAL_LOGOS,
  SITE_CONFIG,
} from '../../data/site';

const INSTITUTION_LOGOS = [
  OFFICIAL_LOGOS.jatim,
  OFFICIAL_LOGOS.smkn2,
  OFFICIAL_LOGOS.osis,
  OFFICIAL_LOGOS.mpk,
];

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-white/[0.08] bg-[#0B0C0F]">
      {/* Subtle top hairline accent */}
      <div
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#FF690D]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Identity column */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <img
                src={OFFICIAL_LOGOS.osakabo.src}
                width={OFFICIAL_LOGOS.osakabo.width}
                height={OFFICIAL_LOGOS.osakabo.height}
                alt={OFFICIAL_LOGOS.osakabo.alt}
                className="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-2xl font-bold tracking-[-0.02em] text-[#F5F5F3]">
                  {SITE_CONFIG.name}
                </p>
                <p className="font-body text-[11px] font-medium tracking-[0.22em] uppercase text-[#FF9A43]">
                  {SITE_CONFIG.subtitle} • {SITE_CONFIG.period}
                </p>
              </div>
            </Link>

            <p className="max-w-sm font-body text-sm leading-relaxed text-[#A5A5A5]">
              {SITE_CONFIG.organization}. Tema periode{' '}
              <span className="text-[#F5F5F3] font-medium">{SITE_CONFIG.period}</span>:{' '}
              <span className="text-[#FF9A43] font-medium">{SITE_CONFIG.theme}.</span>
            </p>

            {/* 4 Institutional & Organizational Logos + OSAKABO label */}
            <div className="pt-2">
              <p className="font-body text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A5A5A5] mb-3.5">
                Lembaga &amp; Organisasi
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {INSTITUTION_LOGOS.map((logo) => (
                  <div
                    key={logo.label}
                    title={logo.label}
                    className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-xl border border-white/[0.08] bg-[#14161A] p-2 transition-colors hover:border-white/20"
                  >
                    <img
                      src={logo.src}
                      width={logo.width}
                      height={logo.height}
                      alt={logo.alt}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-3">
            <p className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43] mb-4">
              Navigasi
            </p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 py-1 font-body text-sm text-[#A5A5A5] transition-colors hover:text-[#F5F5F3]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Official Links */}
          <div className="lg:col-span-4">
            <p className="font-body text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF9A43] mb-4">
              Terhubung Bersama Kami
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={CONTACT_LINKS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-white/[0.08] pb-3 font-body text-sm text-[#F5F5F3] transition-colors hover:border-[#FF690D]/50"
                >
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A5A5A5]">
                      Instagram
                    </span>
                    <span>{CONTACT_LINKS.instagram.handle}</span>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#A5A5A5] transition group-hover:text-[#FF9A43] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_LINKS.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-white/[0.08] pb-3 font-body text-sm text-[#F5F5F3] transition-colors hover:border-[#FF690D]/50"
                >
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A5A5A5]">
                      TikTok
                    </span>
                    <span>{CONTACT_LINKS.tiktok.handle}</span>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#A5A5A5] transition group-hover:text-[#FF9A43] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_LINKS.email.url}
                  className="group flex items-center justify-between border-b border-white/[0.08] pb-3 font-body text-sm text-[#F5F5F3] transition-colors hover:border-[#FF690D]/50"
                >
                  <div className="min-w-0 pr-2">
                    <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A5A5A5]">
                      Email Resmi
                    </span>
                    <span className="truncate block">{CONTACT_LINKS.email.handle}</span>
                  </div>
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#A5A5A5] transition-colors group-hover:text-[#FF9A43]" />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_LINKS.website.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between pb-1 font-body text-sm text-[#F5F5F3] transition-colors"
                >
                  <div className="min-w-0 pr-2">
                    <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-[#A5A5A5]">
                      Website Sekolah
                    </span>
                    <span className="truncate block">{CONTACT_LINKS.website.handle}</span>
                  </div>
                  <Globe aria-hidden="true" className="h-4 w-4 shrink-0 text-[#A5A5A5] transition-colors group-hover:text-[#FF9A43]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-xs text-[#A5A5A5]">{SITE_CONFIG.copyright}</p>
          <p className="font-body text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5]/80">
            Periode {SITE_CONFIG.period} — {SITE_CONFIG.theme}
          </p>
        </div>
      </div>
    </footer>
  );
}
