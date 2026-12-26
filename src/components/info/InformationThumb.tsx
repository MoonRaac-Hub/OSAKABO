import { createElement, useState } from 'react';
import { INFORMATION_CATEGORIES } from '../../data/information';
import type { InformationItem } from '../../types';
import { resolveInformationIcon } from './informationIcons';

interface InformationThumbProps {
  item: InformationItem;
  className: string;
  iconClassName?: string;
}

/** Kotak kecil penanda informasi: foto bila ada, selain itu ikon berwarna kategori. */
export function InformationThumb({ item, className, iconClassName = 'h-7 w-7' }: InformationThumbProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const meta = INFORMATION_CATEGORIES[item.category];

  return (
    <span
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl border ${className}`}
      style={{ backgroundColor: meta.softBg, borderColor: meta.border, color: meta.text }}
      aria-hidden="true"
    >
      {item.image && failedSrc !== item.image ? (
        <img
          src={item.image}
          alt=""
          width={112}
          height={112}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(item.image ?? null)}
          className="h-full w-full object-cover"
        />
      ) : (
        createElement(resolveInformationIcon(item.icon, item.category), { className: iconClassName })
      )}
    </span>
  );
}
