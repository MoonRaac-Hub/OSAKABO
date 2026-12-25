import { useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { CONTACT_LINKS, NAV_ITEMS, OFFICIAL_LOGOS, SITE_CONFIG } from '../../data/site';
import { CINEMATIC_EASE } from '../motion/motionConfig';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    dialogRef.current?.querySelector('button')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button');
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !dialogRef.current.contains(active);
      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => desktop.matches && onCloseRef.current();
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);

    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
      opener?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-nav-backdrop"
          ref={dialogRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 lg:hidden bg-[#08090B]/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: CINEMATIC_EASE }}
            className="flex h-full flex-col justify-between px-6 pt-5 pb-8 overflow-y-auto overscroll-contain"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <img
                  src={OFFICIAL_LOGOS.osakabo.src}
                  width={OFFICIAL_LOGOS.osakabo.width}
                  height={OFFICIAL_LOGOS.osakabo.height}
                  alt={OFFICIAL_LOGOS.osakabo.alt}
                  className="h-9 w-9 object-contain"
                />
                <div className="leading-none">
                  <p className="font-display text-[17px] font-bold text-[#F5F5F3]">
                    {SITE_CONFIG.name}
                  </p>
                  <p className="mt-1 font-body text-[9px] tracking-[0.2em] uppercase text-[#FF9A43]">
                    {SITE_CONFIG.subtitle} • {SITE_CONFIG.period}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup menu navigasi"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111316] text-[#F5F5F3] transition-colors active:scale-95 hover:border-[#FF690D]/60"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            {/* Links */}
            <nav className="my-auto py-8" aria-label="Navigasi seluler">
              <ul className="divide-y divide-white/[0.08]">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + idx * 0.045,
                      duration: 0.32,
                      ease: CINEMATIC_EASE,
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4.5 min-h-[56px] transition-colors ${
                          isActive ? 'text-[#FF690D]' : 'text-[#F5F5F3] active:text-[#FF9A43]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-baseline gap-4">
                            <span className="font-body text-[11px] font-semibold tracking-[0.18em] text-[#A5A5A5]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="font-display text-2xl font-bold tracking-[-0.025em]">
                              {item.label}
                            </span>
                          </div>
                          {isActive ? (
                            <span className="h-2 w-2 rounded-full bg-[#FF690D]" />
                          ) : (
                            <ArrowUpRight aria-hidden="true" className="h-4.5 w-4.5 text-[#A5A5A5]" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  to="/kontak"
                  onClick={onClose}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF690D] px-6 py-3.5 min-h-[48px] font-body text-sm font-semibold text-[#08090B] transition-transform active:scale-[0.98]"
                >
                  <span>Ikuti Kami</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </nav>

            {/* Bottom info */}
            <div className="border-t border-white/10 pt-5 space-y-2 text-xs text-[#A5A5A5]">
              <p className="font-medium text-[#F5F5F3]">{SITE_CONFIG.organization}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                <a
                  href={CONTACT_LINKS.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF9A43] transition-colors"
                >
                  Instagram {CONTACT_LINKS.instagram.handle}
                </a>
                <a
                  href={CONTACT_LINKS.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF9A43] transition-colors"
                >
                  TikTok {CONTACT_LINKS.tiktok.handle}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
