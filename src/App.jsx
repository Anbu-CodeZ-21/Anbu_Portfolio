import React, { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import CertificatesModal from './components/common/CertificatesModal';
import CursorGlow from './components/common/CursorGlow';
import Loader from './components/common/Loader';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import LearningJourneySection from './components/sections/LearningJourneySection';
import EducationSection from './components/sections/EducationSection';
import ContactSection from './components/sections/ContactSection';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [certificatesOpen, setCertificatesOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0A0F2C] bg-navy-grid text-white selection:bg-[#7C3AED]/45 selection:text-[#22D3EE]">
        <AnimatePresence>{loading && <Loader onComplete={() => setLoading(false)} />}</AnimatePresence>

        <CursorGlow />

        <CertificatesModal
          isOpen={certificatesOpen}
          onClose={() => setCertificatesOpen(false)}
        />

        <div className="relative z-10">
          <Navbar onOpenCertificates={() => setCertificatesOpen(true)} />
          <main>
            <HeroSection onOpenCertificates={() => setCertificatesOpen(true)} />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <LearningJourneySection />
            <EducationSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
