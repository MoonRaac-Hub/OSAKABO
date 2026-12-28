import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { MemberItem } from '../../types';
import { SilhouetteAvatar } from '../ui/SilhouetteAvatar';
import { CINEMATIC_EASE } from '../motion/motionConfig';

const arrowClass =
  'flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F5F3] transition hover:border-[#FF690D]/70 active:scale-95 disabled:opacity-30';

/** Pengurus ditampilkan mendatar; digeser dengan jari atau tombol panah. */
export function MemberCarousel({ members, label }: { members: MemberItem[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState({ index: 0, perView: 1, scrollable: false, atEnd: false });

  const step = () => {
    const items = trackRef.current?.children;
    if (!items || items.length < 2) return 1;
    return (items[1] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const atEnd = track.scrollLeft >= max - 4;
      const distance = step();
      const next = {
        index: Math.round(track.scrollLeft / distance),
        perView: Math.max(1, Math.round(track.clientWidth / distance)),
        scrollable: max > 4,
        atEnd,
      };
      // Gambar ulang kartu hanya bila posisi benar-benar berubah, bukan di setiap piksel geseran.
      setPosition((prev) =>
        prev.index === next.index &&
        prev.perView === next.perView &&
        prev.scrollable === next.scrollable &&
        prev.atEnd === next.atEnd
          ? prev
          : next,
      );
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', update);
    };
  }, [members.length]);

  const move = (direction: number) =>
    trackRef.current?.scrollBy({ left: direction * position.perView * step(), behavior: 'smooth' });

  return (
    <div>
      <ul
        ref={trackRef}
        aria-label={label}
        tabIndex={position.scrollable ? 0 : undefined}
        className="swipe-row relative flex snap-x snap-mandatory gap-3 overflow-x-auto py-1"
      >
        {members.map((member, idx) => (
          <motion.li
            key={member.id}
            initial={{ opacity: 0, transform: 'scale(0.9)' }}
            animate={{ opacity: 1, transform: 'scale(1)' }}
            transition={{ delay: 0.1 + idx * 0.05, duration: 0.4, ease: CINEMATIC_EASE }}
            className="spotlight group w-[calc((100%-0.75rem)/2)] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111316] sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-3.75rem)/6)]"
          >
            <SilhouetteAvatar src={member.foto} alt={member.nama} />
            <div className="p-3">
              <p className="font-title text-sm font-extrabold leading-snug text-[#F5F5F3]">
                {member.nama}
              </p>
              {member.isPlaceholder ? (
                <p className="mt-1 font-body text-xs text-[#A5A5A5]">Belum diumumkan</p>
              ) : (
                <>
                  <p className="mt-1 font-body text-xs font-medium text-[#FF9A43]">{member.jabatan}</p>
                  <p className="mt-0.5 font-body text-xs text-[#A5A5A5]">
                    {member.panggilan} • {member.kelas}
                  </p>
                </>
              )}
            </div>
          </motion.li>
        ))}
      </ul>

      {position.scrollable && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="font-body text-xs text-[#A5A5A5]">
            Geser untuk melihat
            <span className="ml-3 font-title text-sm font-extrabold tabular-nums text-[#F5F5F3]">
              {position.index + 1}–{Math.min(position.index + position.perView, members.length)} dari {members.length}
            </span>
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={position.index === 0}
              aria-label="Pengurus sebelumnya"
              className={arrowClass}
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              disabled={position.atEnd}
              aria-label="Pengurus berikutnya"
              className={arrowClass}
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
