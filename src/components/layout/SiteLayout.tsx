import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Backdrop } from './Backdrop';
import { Ribbon } from '../motion/Ribbon';
import { BottomNavigation } from './BottomNavigation';
import { useHideOnScroll } from '../../lib/useHideOnScroll';
import { useSpotlight } from '../../lib/useSpotlight';

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  const { hidden, scrolled } = useHideOnScroll();
  useSpotlight();

  return (
    <div className="film-grain relative flex min-h-[100svh] flex-col bg-[#08090B] text-[#F5F5F3] overflow-x-clip">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#FF690D] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#08090B]"
      >
        Lompat ke konten
      </a>
      <Backdrop />
      <Header hidden={hidden} scrolled={scrolled} />
      <main id="konten" tabIndex={-1} className="relative z-[1] flex-1 min-w-0 focus:outline-none">
        {children}
        <Ribbon side="left" tone="apricot" />
      </main>
      <Footer />
      <BottomNavigation hidden={hidden} />
    </div>
  );
}
