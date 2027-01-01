import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function Navbar({ activePage, onNavigate, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);

  const lineTargetId = hoveredId ?? activePage;

  const handleClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="shrink-0 z-40 w-full bg-cream/95 backdrop-blur-md border-b border-navy/10">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Personal Brand */}
        <button
          type="button"
          onClick={() => handleClick('home')}
          className="inline-flex items-center gap-3 group shrink-0 text-left"
          aria-label={`${PERSONAL_INFO.name} — Home`}
        >
          <span className="w-9 h-9 rounded-lg overflow-hidden bg-[#0E1A2B] border border-orangebrand/30 flex items-center justify-center shrink-0 shadow-sm">
            <img
              src="./logo-mark.png"
              alt="Kiran Kumar logo"
              className="w-full h-full object-cover"
            />
          </span>
          <span className="font-display font-semibold text-[15px] text-navy tracking-tight group-hover:text-orangebrand transition-colors">
            {PERSONAL_INFO.name}
          </span>
        </button>

        {/* Desktop Navigation — Simple bottom-half cradle + cursor-following line */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredId(null)}
          className="hidden lg:flex items-center gap-2.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            const isHovered = hoveredId === item.id;
            const showLine = lineTargetId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClick(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-4 pt-1 pb-2 text-[13.5px] transition-colors duration-200 ${
                  isActive
                    ? 'text-[#D95624] font-semibold'
                    : isHovered
                    ? 'text-navy font-medium'
                    : 'text-slatebrand font-medium'
                }`}
              >
                {/* Bottom-half U-shaped cradle with subtle inner bottom shadow */}
                <span
                  aria-hidden="true"
                  style={{
                    boxShadow: isActive
                      ? 'inset 0 -6px 10px -5px rgba(242, 107, 56, 0.34)'
                      : isHovered
                      ? 'inset 0 -5px 8px -5px rgba(23, 40, 63, 0.22)'
                      : 'inset 0 -5px 7px -6px rgba(23, 40, 63, 0.14)',
                  }}
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[50%] rounded-b-[14px] border-x border-b border-t-0 transition-all duration-200 ${
                    isActive
                      ? 'border-[#F26B38]/75 bg-gradient-to-t from-[#FDE2D4]/75 to-transparent'
                      : isHovered
                      ? 'border-navy/30 bg-gradient-to-t from-navy/[0.06] to-transparent'
                      : 'border-navy/18 bg-transparent'
                  }`}
                />

                <span className="relative z-10">{item.label}</span>

                {/* Slight line that follows the cursor across buttons */}
                {showLine && (
                  <motion.span
                    layoutId="nav-cursor-line"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className={`absolute left-3.5 right-3.5 -bottom-[1.5px] h-[2px] rounded-full ${
                      isActive
                        ? 'bg-gradient-to-r from-[#F26B38] to-[#E11D48] shadow-[0_1px_8px_rgba(242,107,56,0.5)]'
                        : 'bg-[#F26B38]/85 shadow-[0_1px_6px_rgba(242,107,56,0.3)]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Resume CTA */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy text-cream text-[12.5px] font-semibold hover:bg-orangebrand transition-colors shadow-sm"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-navy/15 bg-softwhite text-navy hover:border-orangebrand transition-colors"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden bg-softwhite border-t border-navy/12"
          >
            <div className="px-5 py-3 divide-y divide-navy/8">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center justify-between py-2.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-orangebrand font-semibold' : 'text-navy hover:text-orangebrand'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 bg-orangebrand" />}
                  </button>
                );
              })}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-navy text-cream text-sm font-semibold hover:bg-orangebrand transition-colors"
                >
                  <span>View &amp; Download Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
