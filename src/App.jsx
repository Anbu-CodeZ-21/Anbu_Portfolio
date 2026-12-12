import React, { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import BackgroundEffects from './components/BackgroundEffects';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechnicalSkills from './components/TechnicalSkills';
import ProfessionalSkills from './components/ProfessionalSkills';
import Projects from './components/Projects';
import Education from './components/Education';
import Internship from './components/Internship';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06070B] text-[#F8FAFC] selection:bg-[#FF2E88]/35 selection:text-[#00D4FF]">
        <AnimatePresence>{loading && <Loader onComplete={() => setLoading(false)} />}</AnimatePresence>

        <BackgroundEffects />

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <TechnicalSkills />
            <ProfessionalSkills />
            <Projects />
            <Education />
            <Internship />
            <Achievements />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
