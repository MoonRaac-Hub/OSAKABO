import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/site';
import { CINEMATIC_EASE } from '../motion/motionConfig';

export function DesktopNavigation() {
  return (
    <motion.nav layoutRoot className="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `relative rounded-full px-3.5 xl:px-4 py-2.5 font-body text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
              isActive ? 'text-[#F5F5F3]' : 'text-[#A5A5A5] hover:text-[#F5F5F3]'
            }`
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="desktop-nav-indicator"
                  transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
                  className="absolute inset-0 rounded-full border border-[#FF690D]/40 bg-[#FF690D]/15"
                />
              )}
              <span className="relative">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </motion.nav>
  );
}
