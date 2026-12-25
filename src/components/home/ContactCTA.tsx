import { CONTACT_LINKS } from '../../data/site';
import { ScrollReveal } from '../motion/ScrollReveal';
import { ActionButton } from '../ui/ActionButton';

export function ContactCTA() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="relative overflow-hidden bg-[#08090B]"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-35"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 100%, rgba(255, 105, 13, 0.25) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <ScrollReveal className="max-w-3xl">
          <p className="inline-flex items-center gap-3 font-body text-[11px] font-semibold tracking-[0.26em] uppercase text-[#FF9A43] mb-4">
            <span className="h-[1px] w-7 bg-[#FF690D]" aria-hidden="true" />
            05 / Terhubung
          </p>
          <h2
            id="contact-cta-heading"
            className="display-editorial text-[clamp(2.35rem,6.5vw,4.9rem)] text-[#F5F5F3]"
          >
            TERHUBUNG LEBIH ERAT BERSAMA{' '}
            <span className="text-[#FF690D]">OSAKABO.</span>
          </h2>
          <p className="mt-5 max-w-xl font-body text-sm sm:text-base leading-relaxed text-[#A5A5A5]">
            Ikuti perkembangan kegiatan melalui kanal resmi Instagram{' '}
            <span className="text-[#F5F5F3]">{CONTACT_LINKS.instagram.handle}</span>,
            TikTok{' '}
            <span className="text-[#F5F5F3]">{CONTACT_LINKS.tiktok.handle}</span>,
            atau hubungi kami melalui email organisasi.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ActionButton to="/kontak" label="Buka Halaman Kontak" variant="primary" />
            <ActionButton
              to={CONTACT_LINKS.instagram.url}
              label="Instagram Resmi"
              variant="outline"
              external
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
