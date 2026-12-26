import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface ActionButtonProps {
  to: string;
  label: string;
  variant?: 'circle-arrow' | 'outline' | 'primary';
  external?: boolean;
  className?: string;
}

export function ActionButton({
  to,
  label,
  variant = 'outline',
  external = false,
  className = '',
}: ActionButtonProps) {
  if (variant === 'circle-arrow') {
    const content = (
      <>
        <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#FF690D] text-[#08090B] transition duration-300 group-hover:bg-[#FF9A43] group-hover:scale-105">
          <ArrowRight aria-hidden="true" className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
        <span className="font-body text-sm sm:text-[15px] font-semibold tracking-[0.01em] text-[#F5F5F3] transition-colors duration-200 group-hover:text-[#FF9A43]">
          {label}
        </span>
        <span
          className="hidden sm:inline-block h-[1px] w-16 md:w-24 bg-white/30 transition-[width,background-color] duration-300 group-hover:w-28 group-hover:bg-[#FF690D]"
          aria-hidden="true"
        />
      </>
    );

    return external ? (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center gap-4 min-h-[48px] ${className}`}
      >
        {content}
      </a>
    ) : (
      <Link
        to={to}
        className={`group inline-flex items-center gap-4 min-h-[48px] ${className}`}
      >
        {content}
      </Link>
    );
  }

  if (variant === 'primary') {
    const base = `group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF690D] px-6 py-3 min-h-[44px] font-body text-sm font-semibold text-[#08090B] transition duration-300 hover:bg-[#FF9A43] active:scale-[0.98] ${className}`;
    return external ? (
      <a href={to} target="_blank" rel="noopener noreferrer" className={base}>
        <span>{label}</span>
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    ) : (
      <Link to={to} className={base}>
        <span>{label}</span>
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </Link>
    );
  }

  const outlineBase = `group inline-flex items-center justify-center gap-2 rounded-full border border-[#FF690D]/70 bg-transparent px-5 py-2.5 min-h-[42px] font-body text-sm font-medium text-[#F5F5F3] transition duration-300 hover:border-[#FF690D] hover:bg-[#FF690D]/12 active:scale-[0.98] ${className}`;
  return external ? (
    <a href={to} target="_blank" rel="noopener noreferrer" className={outlineBase}>
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#FF9A43] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  ) : (
    <Link to={to} className={outlineBase}>
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#FF9A43] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
