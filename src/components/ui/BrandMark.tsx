import { Link } from 'react-router-dom';
import { OFFICIAL_LOGOS, SITE_CONFIG } from '../../data/site';

interface BrandMarkProps {
  compact?: boolean;
  onClick?: () => void;
}

export function BrandMark({ compact = false, onClick }: BrandMarkProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-3 min-w-0 shrink-0"
      aria-label={`${SITE_CONFIG.fullName} — Beranda`}
    >
      <img
        src={OFFICIAL_LOGOS.osakabo.src}
        width={OFFICIAL_LOGOS.osakabo.width}
        height={OFFICIAL_LOGOS.osakabo.height}
        alt={OFFICIAL_LOGOS.osakabo.alt}
        className={`${
          compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
        } shrink-0 object-contain transition-transform duration-300 group-hover:scale-105`}
      />
      <div className="flex flex-col leading-none min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`font-display font-bold tracking-[0.02em] text-[#F5F5F3] ${
              compact ? 'text-[17px]' : 'text-[18px] sm:text-[20px]'
            }`}
          >
            {SITE_CONFIG.name}
          </span>
          <span className="hidden sm:inline-flex rounded-full border border-[#FF690D]/35 bg-[#FF690D]/10 px-1.5 py-0.5 font-body text-[9px] font-semibold tracking-[0.08em] text-[#FF9A43]">
            {SITE_CONFIG.period}
          </span>
        </div>
        <span className="mt-1 font-body text-[9px] sm:text-[10px] font-medium tracking-[0.22em] uppercase text-[#A5A5A5] whitespace-nowrap">
          {SITE_CONFIG.subtitle}
          <span className="sm:hidden"> • {SITE_CONFIG.period}</span>
        </span>
      </div>
    </Link>
  );
}
