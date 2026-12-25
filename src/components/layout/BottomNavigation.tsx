import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { House, Images, Mail, Newspaper, Users } from 'lucide-react';
import { NAV_ITEMS } from '../../data/site';
import { CINEMATIC_EASE } from '../motion/motionConfig';

const ICONS: Record<string, typeof House> = {
  '/': House,
  '/tentang': Users,
  '/informasi': Newspaper,
  '/dokumentasi': Images,
  '/kontak': Mail,
};

/** Bilah navigasi mengambang untuk HP dan tablet. */
export function BottomNavigation({ hidden }: { hidden: boolean }) {
  return (
    <motion.nav
      layoutRoot
      aria-label="Navigasi utama"
      className={`fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.625rem)] z-50 mx-auto max-w-md rounded-full border border-white/12 bg-[#14161A]/70 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-[translate] duration-300 has-[:focus-visible]:translate-y-0 lg:hidden ${
        hidden ? 'translate-y-[calc(100%+2rem)]' : 'translate-y-0'
      }`}
    >
      <ul className="grid grid-cols-[1fr_1fr_1fr_1.3fr_1fr]">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.to];
          return (
            <li key={item.to} className="min-w-0">
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-full transition-[color,scale] duration-200 active:scale-95 ${
                    isActive ? 'text-[#FF9A43]' : 'text-[#B9B9B9]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="bottom-nav-indicator"
                        transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
                        className="absolute inset-0 rounded-full bg-[#FF690D]/18"
                      />
                    )}
                    <Icon aria-hidden="true" className="relative h-5 w-5" />
                    <span className="relative font-body text-[10px] font-semibold leading-none">
                      {item.shortLabel ?? item.label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
