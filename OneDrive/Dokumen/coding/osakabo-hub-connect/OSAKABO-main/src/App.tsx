import { useEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { SiteLayout } from './components/layout/SiteLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { InformationPage } from './pages/InformationPage';
import { InformationDetailPage } from './pages/InformationDetailPage';
import { DocumentationPage } from './pages/DocumentationPage';
import { DocumentationDetailPage } from './pages/DocumentationDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/tentang" element={<AboutPage />} />
        <Route path="/informasi" element={<InformationPage />} />
        <Route path="/informasi/:slug" element={<InformationDetailPage />} />
        <Route path="/dokumentasi" element={<DocumentationPage />} />
        <Route path="/dokumentasi/:slug" element={<DocumentationDetailPage />} />
        <Route path="/kontak" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <SiteLayout>
          <AnimatedRoutes />
        </SiteLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
