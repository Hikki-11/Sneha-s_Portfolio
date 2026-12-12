import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import {
  NAVIGATION_ITEMS,
  PROFILE,
  SectionId,
} from '../data/portfolioData';

interface NavigationBarProps {
  activeSection: SectionId;
  onNavigateSection: (sectionId: SectionId) => void;
}

export function NavigationBar({
  activeSection,
  onNavigateSection,
}: NavigationBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, activeSection]);

  const isResumeView = location.pathname === '/resume';
  const isProjectPermalink = location.pathname.startsWith('/projects/');

  const handleSectionClick = (sectionId: SectionId) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-[#F1F2F5]/85 backdrop-blur-md border-b border-zinc-300/60">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark with subtle hover underline */}
        <button
          type="button"
          onClick={() => handleSectionClick('home')}
          className="group relative text-base sm:text-lg font-semibold tracking-tight text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-sm cursor-pointer py-0.5"
        >
          <span>{PROFILE.name}</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#0A0A0A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
          />
        </button>

        {/* Desktop Pill-Shaped Navigation Bar with crisp black slider & hover underline */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex relative isolate items-center p-1.5 rounded-full bg-zinc-100 border border-zinc-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          {NAVIGATION_ITEMS.map((item) => {
            const active =
              !isResumeView &&
              (isProjectPermalink
                ? item.sectionId === 'projects'
                : activeSection === item.sectionId);
            return (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleSectionClick(item.sectionId)}
                aria-current={active ? 'location' : undefined}
                className={`group relative z-10 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                  active
                    ? 'text-white'
                    : 'text-zinc-600 hover:text-[#0A0A0A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{
                      type: 'spring',
                      stiffness: 700,
                      damping: 42,
                      mass: 0.4,
                    }}
                    className="absolute inset-0 rounded-full bg-[#0A0A0A] z-0"
                  />
                )}
                <span className="relative z-10 inline-block">
                  {item.label}
                  {!active && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0A0A0A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Desktop Direct Action Link (single clean text action) */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/resume"
            className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors duration-200 whitespace-nowrap shrink-0 ${
              isResumeView
                ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                : 'text-[#0A0A0A] border-zinc-300 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'
            }`}
          >
            Resume
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-zinc-100 border border-zinc-200 text-[#0A0A0A] hover:bg-zinc-200/70 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-zinc-200 bg-[#FAFAFA] px-4 py-4 shadow-lg"
          >
            <div className="flex flex-col gap-1">
              {NAVIGATION_ITEMS.map((item) => {
                const active =
                  !isResumeView &&
                  (isProjectPermalink
                    ? item.sectionId === 'projects'
                    : activeSection === item.sectionId);
                return (
                  <button
                    key={item.sectionId}
                    type="button"
                    onClick={() => handleSectionClick(item.sectionId)}
                    className={`w-full text-left px-4 py-3 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0A] text-white'
                        : 'text-zinc-700 hover:bg-zinc-100 hover:text-[#0A0A0A]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-3 mt-2 border-t border-zinc-200 flex flex-col gap-2">
                <Link
                  to="/resume"
                  className="block w-full text-center px-4 py-3 rounded-full text-sm font-medium bg-zinc-100 text-[#0A0A0A] hover:bg-zinc-200 transition-colors"
                >
                  View 1-Page Resume
                </Link>
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="block w-full text-center px-4 py-3 rounded-full text-sm font-medium border border-zinc-300 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
                >
                  Download Resume (PDF)
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      {/* Minimal Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-[#0A0A0A]/85 origin-left"
      />
    </header>
  );
}
