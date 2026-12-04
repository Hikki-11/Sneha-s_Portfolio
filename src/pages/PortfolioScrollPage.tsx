import { useEffect } from 'react';
import { NAVIGATION_ITEMS, SectionId } from '../data/portfolioData';
import { HomePage } from './HomePage';
import { AboutPage } from './AboutPage';
import { ExperiencePage } from './ExperiencePage';
import { ProjectsPage } from './ProjectsPage';
import { SkillsPage } from './SkillsPage';
import { AchievementsPage } from './AchievementsPage';
import { ContactPage } from './ContactPage';

interface PortfolioScrollPageProps {
  initialSection?: SectionId;
  onActiveSectionChange: (sectionId: SectionId) => void;
  onScrollToSection: (sectionId: SectionId) => void;
}

export function PortfolioScrollPage({
  initialSection,
  onActiveSectionChange,
  onScrollToSection,
}: PortfolioScrollPageProps) {
  // If navigated directly to a section path (e.g. /about), scroll smoothly to it once mounted
  useEffect(() => {
    if (!initialSection || initialSection === 'home') return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(initialSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [initialSection]);

  // Continuous scroll-spy tracking active section as user scrolls
  useEffect(() => {
    const sectionIds = NAVIGATION_ITEMS.map((item) => item.sectionId);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (reachedBottom) {
        onActiveSectionChange('contact');
        return;
      }

      let current: SectionId = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      onActiveSectionChange(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onActiveSectionChange]);

  return (
    <main>
      <HomePage onScrollToSection={(id) => onScrollToSection(id as SectionId)} />
      <AboutPage />
      <ExperiencePage />
      <ProjectsPage />
      <SkillsPage />
      <AchievementsPage />
      <ContactPage />
    </main>
  );
}
