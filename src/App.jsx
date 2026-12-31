import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Check } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import CertificationsAchievements from './components/CertificationsAchievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LivePreviewModal from './components/LivePreviewModal';
import ResumeModal from './components/ResumeModal';
import DevAmbientBackground from './components/DevAmbientBackground';
import { NAV_ITEMS } from './data/portfolioData';
import { EASE_EDITORIAL } from './components/MotionPrimitives';

const VALID_PAGES = new Set(NAV_ITEMS.map((item) => item.id));

function getInitialPage() {
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [previewProject, setPreviewProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const mainRef = useRef(null);

  useEffect(() => {
    const checkScroll = () => {
      const winY = window.scrollY || document.documentElement.scrollTop || 0;
      const mainY = mainRef.current?.scrollTop || 0;
      setShowBackToTop(Math.max(winY, mainY) > 220);
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    const mainEl = mainRef.current;
    mainEl?.addEventListener('scroll', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      mainEl?.removeEventListener('scroll', checkScroll);
    };
  }, [activePage]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateTo = useCallback((pageId) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'home';
    setActivePage(target);
    if (window.location.hash !== `#${target}`) {
      window.history.pushState(null, '', `#${target}`);
    }
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashOrPop = () => {
      const next = getInitialPage();
      setActivePage(next);
      if (mainRef.current) {
        mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  const handlePreviewProject = useCallback((project) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    if (isMobile && project?.liveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setPreviewProject(project);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__kkToastTimer);
    window.__kkToastTimer = window.setTimeout(() => setToast(''), 2600);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <About onNavigate={navigateTo} />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects onPreviewProject={handlePreviewProject} />;
      case 'experience':
        return <Experience />;
      case 'certifications':
        return (
          <div className="flex flex-col">
            <CertificationsAchievements />
            <Education />
          </div>
        );
      case 'contact':
        return <Contact onToast={showToast} />;
      case 'home':
      default:
        return (
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            onNavigate={navigateTo}
          />
        );
    }
  };

  return (
    <div className="relative min-h-[100svh] lg:h-[100svh] flex flex-col bg-cream text-navy lg:overflow-hidden">
      {/* Subtle global software-development background animation */}
      <DevAmbientBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-navy focus:text-cream focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* 1. Top Navigation Bar (stable, flex-shrink-0) */}
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* 2. Main Content Area (flex-1, fills remaining viewport height) */}
      <main
        id="main-content"
        ref={mainRef}
        className="relative z-10 flex-1 min-h-0 overflow-y-auto overflow-x-hidden flex flex-col"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="flex-1 flex flex-col w-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Compact Bottom Footer (stable, flex-shrink-0) */}
      <Footer onNavigate={navigateTo} />

      <LivePreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Mobile-only Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            title="Back to top"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="md:hidden fixed bottom-16 right-4 z-40 w-11 h-11 rounded-full bg-orangebrand text-softwhite shadow-[0_10px_24px_-6px_rgba(242,107,56,0.55)] border border-softwhite/30 flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-16 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-2.5 bg-navy text-cream text-sm font-medium shadow-editorial border-l-[3px] border-l-orangebrand"
          >
            <Check className="w-4 h-4 text-orangebrand shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
