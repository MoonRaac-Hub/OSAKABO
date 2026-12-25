import { useDocumentTitle } from '../lib/useDocumentTitle';
import { PageTransition } from '../components/motion/PageTransition';
import { HeroSection } from '../components/home/HeroSection';
import { AboutPreview } from '../components/home/AboutPreview';
import { LeadershipPreview } from '../components/home/LeadershipPreview';
import { InformationPreview } from '../components/home/InformationPreview';
import { DocumentationPreview } from '../components/home/DocumentationPreview';
import { ContactCTA } from '../components/home/ContactCTA';

export function HomePage() {
  useDocumentTitle();

  return (
    <PageTransition>
      <HeroSection />
      <AboutPreview />
      <LeadershipPreview />
      <InformationPreview />
      <DocumentationPreview />
      <ContactCTA />
    </PageTransition>
  );
}
