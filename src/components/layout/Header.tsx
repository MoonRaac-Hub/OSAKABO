import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { DesktopNavigation } from './DesktopNavigation';

interface HeaderProps {
  hidden: boolean;
  scrolled: boolean;
}

export function Header({ hidden, scrolled }: HeaderProps) {
  const heroHasBrand = useLocation().pathname === '/' && !scrolled;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[translate] duration-300 has-[:focus-visible]:translate-y-0 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="mx-auto max-w-[1320px] lg:px-6 lg:pt-3">
        <div
          className={`flex h-16 items-center justify-between gap-4 px-5 sm:px-8 lg:h-[66px] lg:rounded-full lg:border lg:pl-6 lg:pr-3 transition-colors duration-300 ${
            scrolled
              ? 'bg-[#08090B]/75 backdrop-blur-xl lg:border-white/12 lg:bg-[#14161A]/70'
              : 'bg-transparent lg:border-white/[0.07] lg:bg-[#14161A]/30'
          }`}
        >
          <div
            className={`transition-opacity duration-300 focus-within:opacity-100 ${
              heroHasBrand ? 'max-lg:opacity-0' : 'opacity-100'
            }`}
          >
            <BrandMark />
          </div>

          <DesktopNavigation />

          <Link
            to="/kontak"
            className="hidden lg:inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#FF690D]/75 px-5 py-2.5 font-body text-[13px] font-medium text-[#F5F5F3] transition duration-300 hover:border-[#FF690D] hover:bg-[#FF690D]/12"
          >
            <span>Ikuti Kami</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-[#FF9A43]" />
          </Link>
        </div>
      </div>
    </header>
  );
}
