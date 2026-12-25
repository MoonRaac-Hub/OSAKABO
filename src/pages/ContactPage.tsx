import { useDocumentTitle } from '../lib/useDocumentTitle';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ContactSection } from '../components/contact/ContactSection';

export function ContactPage() {
  useDocumentTitle('Kontak');

  return (
    <PageTransition>
      <section className="relative">
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
          <SectionHeading
            as="h1"
            eyebrow="Kontak & Media Sosial"
            title="Terhubung langsung"
            accent="dengan OSAKABO."
            description="Pilih kanal resmi OSIS & MPK di bawah ini."
          />
        </div>
      </section>

      <ContactSection />
    </PageTransition>
  );
}
