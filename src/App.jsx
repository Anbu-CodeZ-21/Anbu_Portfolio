import React, { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import BackgroundEffects from './components/BackgroundEffects';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechnicalSkills from './components/TechnicalSkills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveStage = () => {
    switch (activeTab) {
      case 'about':
        return <About />;
      case 'skills':
        return <TechnicalSkills />;
      case 'projects':
        return <Projects />;
      case 'education':
        return <Education />;
      case 'contact':
        return <Contact />;
      case 'home':
      default:
        return <Hero onNavigateTab={handleSelectTab} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-[#06070B] text-[#F8FAFC] selection:bg-[#FF2E88]/35 selection:text-[#00D4FF]">
        <AnimatePresence>{loading && <Loader onComplete={() => setLoading(false)} />}</AnimatePresence>

        <BackgroundEffects />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

          <main className="flex flex-1 items-center py-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 14, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.99 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                {renderActiveStage()}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer activeTab={activeTab} onSelectTab={handleSelectTab} />
        </div>
      </div>
    </MotionConfig>
  );
}
