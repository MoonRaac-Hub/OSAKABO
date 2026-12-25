import { useDocumentTitle } from '../lib/useDocumentTitle';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ContactSection } from '../components/contact/ContactSection';

export function ContactPage() {
  useDocumentTitle('Kontak');

  return (
    <PageTransition>
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#08090B]">
        <div
          className="pointer-events-none absolute -top-24 left-0 h-80 w-96 opacity-25"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(255, 105, 13, 0.35) 0%, transparent 72%)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <SectionHeading
            as="h1"
            eyebrow="Kontak & Media Sosial"
            title="Terhubung langsung"
            accent="dengan OSAKABO."
            description="Seluruh informasi resmi, publikasi kegiatan, dan korespondensi OSIS & MPK SMK Negeri 2 Bojonegoro periode 2026/2027 tersedia melalui kanal resmi berikut."
          />
        </div>
      </section>

      <ContactSection />
    </PageTransition>
  );
}
