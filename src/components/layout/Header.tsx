import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { DesktopNavigation } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? 'bg-[#08090B]/92 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-[#08090B]/70 backdrop-blur-sm border-b border-white/[0.05]'
        }`}
      >
        <div className="mx-auto flex h-[72px] sm:h-[80px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <BrandMark />

          <DesktopNavigation />

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/kontak"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[#FF690D]/75 px-5 py-2 font-body text-[13px] font-medium text-[#F5F5F3] transition duration-300 hover:border-[#FF690D] hover:bg-[#FF690D]/12"
            >
              <span>Ikuti Kami</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF9A43]" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              className="flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111316]/90 text-[#F5F5F3] transition-colors active:scale-95 hover:border-[#FF690D]/60"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
