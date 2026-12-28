import { CONTACT_LINKS } from '../../data/site';
import { ScrollReveal } from '../motion/ScrollReveal';
import { ActionButton } from '../ui/ActionButton';

export function ContactCTA() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="relative"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-28">
        <ScrollReveal from="zoom" className="max-w-3xl">
          <p className="inline-flex items-center gap-3 font-body text-[11px] font-semibold tracking-[0.26em] uppercase text-[#FF9A43] mb-4">
            <span className="h-[1px] w-7 bg-[#FF690D]" aria-hidden="true" />
            Terhubung
          </p>
          <h2
            id="contact-cta-heading"
            className="capitalize display-editorial text-[clamp(2rem,1rem+4.6vw,4.9rem)] text-[#F5F5F3]"
          >
            TERHUBUNG LEBIH ERAT BERSAMA{' '}
            <span className="text-fire">OSAKABO.</span>
          </h2>
          <p className="mt-5 max-w-xl font-body text-sm sm:text-base leading-relaxed text-[#A5A5A5]">
            Ikuti kegiatan kami di Instagram{' '}
            <span className="text-[#F5F5F3]">{CONTACT_LINKS.instagram.handle}</span>{' '}
            dan TikTok{' '}
            <span className="text-[#F5F5F3]">{CONTACT_LINKS.tiktok.handle}</span>.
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
