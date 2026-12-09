import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, NavLinkItem } from '../data/portfolio';

interface NavbarProps {
  activeSection: NavLinkItem['id'];
  onNavigate: (sectionId: NavLinkItem['id']) => void;
}

const NAVBAR_HEIGHT = 72;

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Normalized scroll progress: 0 at scrollY=0, 1 when reaching Projects section (past About)
  const scrollProgress = useMotionValue(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const projectsEl = document.getElementById('projects');
      const transitionDistance = projectsEl
        ? Math.max(1, projectsEl.offsetTop - NAVBAR_HEIGHT)
        : 900;
      const progress = Math.min(1, Math.max(0, window.scrollY / transitionDistance));
      scrollProgress.set(progress);
    };

    const handleScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [scrollProgress]);

  // Smoothly interpolate background from pure white (#FFFFFF) to airy pastel pink (#FBCFE8)
  const headerBg = useTransform(scrollProgress, [0, 1], ['#FFFFFF', '#FBCFE8']);
  const headerBorder = useTransform(
    scrollProgress,
    [0, 1],
    ['rgba(244, 114, 182, 0.2)', 'rgba(244, 114, 182, 0.35)']
  );
  const headerShadow = useTransform(
    scrollProgress,
    [0, 0.15, 1],
    [
      '0 0 0 rgba(0, 0, 0, 0)',
      '0 8px 24px -10px rgba(244, 114, 182, 0.16)',
      '0 10px 28px -10px rgba(244, 114, 182, 0.3)',
    ]
  );

  // Keep text and icons dark charcoal (#1F172A) for airy, high-contrast legibility
  const inactiveLinkColor = useTransform(
    scrollProgress,
    [0, 1],
    ['#475569', 'rgba(31, 23, 42, 0.82)']
  );
  const activeLinkColor = useTransform(
    scrollProgress,
    [0, 1],
    ['#BE185D', '#1F172A']
  );

  // Active link pill & mobile button surface interpolation
  const activePillBg = useTransform(
    scrollProgress,
    [0, 1],
    ['rgba(253, 242, 244, 1)', 'rgba(255, 255, 255, 0.72)']
  );
  const activePillBorder = useTransform(
    scrollProgress,
    [0, 1],
    ['rgba(244, 114, 182, 0.28)', 'rgba(244, 114, 182, 0.32)']
  );
  const mobileBtnBg = useTransform(
    scrollProgress,
    [0, 1],
    ['rgba(253, 242, 244, 0.75)', 'rgba(255, 255, 255, 0.65)']
  );
  const mobileBtnBorder = useTransform(
    scrollProgress,
    [0, 1],
    ['rgba(244, 114, 182, 0.25)', 'rgba(244, 114, 182, 0.32)']
  );

  const handleLinkClick = (sectionId: NavLinkItem['id']) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <motion.header
      style={{
        backgroundColor: headerBg,
        borderBottomColor: headerBorder,
        boxShadow: headerShadow,
      }}
      className="sticky top-0 z-50 w-full border-b"
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Brand signature */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex flex-col items-start whitespace-nowrap shrink-0 text-[#1F172A] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EC4899]"
        >
          <span className="font-display text-2xl font-semibold leading-none tracking-tight">
            Nada Ashraf
          </span>
          <span className="mt-1 text-xs font-medium leading-none tracking-widest uppercase opacity-80">
            Web Developer
          </span>
        </a>

        {/* Zone 2: Smooth-scroll links with animated active indicator */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                style={{ color: isActive ? activeLinkColor : inactiveLinkColor }}
                className="relative rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    style={{
                      backgroundColor: activePillBg,
                      borderColor: activePillBorder,
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border"
                  />
                )}
                {link.label}
              </motion.a>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger (keeps mobile sticky bar compact <= 72px) */}
        <motion.button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          style={{
            backgroundColor: mobileBtnBg,
            borderColor: mobileBtnBorder,
          }}
          className="flex h-11 w-11 items-center justify-center rounded-full border text-[#1F172A] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] cursor-pointer"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              backgroundColor: headerBg,
              borderTopColor: headerBorder,
            }}
            aria-label="Mobile Navigation"
            className="border-t px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    style={{
                      color: isActive ? activeLinkColor : '#1F172A',
                      backgroundColor: isActive ? activePillBg : 'transparent',
                    }}
                    className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-80"
                  >
                    <span>{link.label}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
