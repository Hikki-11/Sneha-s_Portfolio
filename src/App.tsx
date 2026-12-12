import { useCallback, useRef, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { PortfolioCustomizationProvider } from './context/PortfolioMediaContext';
import { SectionId } from './data/portfolioData';
import { CinematicIntro } from './components/CinematicIntro';
import { NavigationBar } from './components/NavigationBar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { PortfolioScrollPage } from './pages/PortfolioScrollPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ResumePage } from './pages/ResumePage';

function PortfolioShell({
  onReplayIntro,
  introComplete,
}: {
  onReplayIntro: () => void;
  introComplete: boolean;
}) {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const location = useLocation();
  const navigate = useNavigate();
  const scrollLockUntilRef = useRef<number>(0);

  const handleScrollSpyChange = useCallback((sectionId: SectionId) => {
    if (Date.now() < scrollLockUntilRef.current) return;
    setActiveSection(sectionId);
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: SectionId) => {
      // Lock scroll-spy briefly so the black slider snaps directly to the touched item
      scrollLockUntilRef.current = Date.now() + 750;
      setActiveSection(sectionId);

      const isOnScrollPortfolio =
        location.pathname !== '/resume' &&
        !location.pathname.startsWith('/projects/');

      if (isOnScrollPortfolio) {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      } else {
        navigate('/');
        window.setTimeout(() => {
          if (sectionId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
      }
    },
    [location.pathname, navigate]
  );

  return (
    <motion.div
      initial={false}
      animate={
        introComplete
          ? { opacity: 1, y: 0 }
          : { opacity: 0.94, y: 12 }
      }
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen flex flex-col bg-[#F1F2F5] text-[#0A0A0A]"
    >
      <NavigationBar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />
      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <PortfolioScrollPage
                onActiveSectionChange={handleScrollSpyChange}
                onScrollToSection={handleNavigateSection}
              />
            }
          />
          <Route
            path="/about"
            element={
              <PortfolioScrollPage
                initialSection="about"
                onActiveSectionChange={handleScrollSpyChange}
                onScrollToSection={handleNavigateSection}
              />
            }
          />
          <Route
            path="/experience"
            element={
              <PortfolioScrollPage
                initialSection="experience"
                onActiveSectionChange={handleScrollSpyChange}
                onScrollToSection={handleNavigateSection}
              />
            }
          />
          <Route
            path="/projects"
            element={
              <PortfolioScrollPage
                initialSection="projects"
                onActiveSectionChange={handleScrollSpyChange}
                onScrollToSection={handleNavigateSection}
              />
            }
          />
          <Route
            path="/skills"
            element={
              <PortfolioScrollPage
                initialSection="skills"
                onActiveSectionChange={handleScrollSpyChange}
                onScrollToSection={handleNavigateSection}
              />
            }
          />
          <Route
            path="/achievements"
            element={
              <PortfolioScrollPage
                initialSection="achievements"
                onActiveSectionChange={handleScrollSpyChange}
                onScrollToSection={handleNavigateSection}
              />
            }
          />
          <Route
            path="/contact"
            element={
              <PortfolioScrollPage
                initialSection="contact"
                onActiveSectionChange={handleScrollSpyChange}
                onScrollToSection={handleNavigateSection}
              />
            }
          />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer
        onReplayIntro={onReplayIntro}
        onNavigateSection={handleNavigateSection}
      />
    </motion.div>
  );
}

export default function App() {
  // Always display the cinematic intro (name + portrait) first on every page refresh
  const [showIntro, setShowIntro] = useState<boolean>(true);

  const handleIntroComplete = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioCustomizationProvider>
        <BrowserRouter>
          <CustomCursor />
          <AnimatePresence>
            {showIntro && (
              <CinematicIntro
                key="cinematic-intro"
                onComplete={handleIntroComplete}
              />
            )}
          </AnimatePresence>
          <PortfolioShell
            onReplayIntro={handleReplayIntro}
            introComplete={!showIntro}
          />
        </BrowserRouter>
      </PortfolioCustomizationProvider>
    </MotionConfig>
  );
}
