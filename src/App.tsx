import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { NAV_LINKS, NavLinkItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactFooter } from './components/ContactFooter';

const NAVBAR_HEIGHT = 72;

export default function App() {
  const [activeSection, setActiveSection] = useState<NavLinkItem['id']>('home');

  const scrollToSection = useCallback((sectionId: NavLinkItem['id']) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (!element) return;
    const targetTop = element.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + NAVBAR_HEIGHT + 140;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;

      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      let currentSection: NavLinkItem['id'] = 'home';
      for (const link of NAV_LINKS) {
        const element = document.getElementById(link.id);
        if (element && element.offsetTop <= scrollPosition) {
          currentSection = link.id;
        }
      }
      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#1F172A] selection:bg-[#FCE7F3] selection:text-[#1F172A]">
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
        <main>
          <HeroSection onViewWork={() => scrollToSection('projects')} />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
        </main>
        <ContactFooter onNavigate={scrollToSection} />
      </div>
    </MotionConfig>
  );
}
