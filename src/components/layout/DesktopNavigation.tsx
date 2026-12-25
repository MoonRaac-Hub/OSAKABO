import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/site';
import { CINEMATIC_EASE } from '../motion/motionConfig';

export function DesktopNavigation() {
  return (
    <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Navigasi utama">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `relative py-2 font-body text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 whitespace-nowrap ${
              isActive ? 'text-[#F5F5F3]' : 'text-[#A5A5A5] hover:text-[#F5F5F3]'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span>{item.label}</span>
              {isActive && (
                <motion.span
                  layoutId="desktop-nav-indicator"
                  transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
                  className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#FF690D]"
                />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
