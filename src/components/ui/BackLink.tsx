import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackLinkProps {
  to: string;
  label: string;
}

export function BackLink({ to, label }: BackLinkProps) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2.5 font-body text-xs sm:text-sm font-medium text-[#A5A5A5] transition-colors duration-200 hover:text-[#F5F5F3]"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-[#111316] transition duration-300 group-hover:border-[#FF690D]/60 group-hover:text-[#FF690D]">
        <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
      </span>
      <span>{label}</span>
    </Link>
  );
}
