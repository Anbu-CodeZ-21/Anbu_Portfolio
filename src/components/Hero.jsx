import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  FileWarning,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { CERTIFICATIONS_COMPACT, PROFILE } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import './Hero.css';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);
  const [checkingResume, setCheckingResume] = useState(false);
  const [imgSrc, setImgSrc] = useState(PROFILE.profileImage);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roleCycle.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = async () => {
    setCheckingResume(true);
    try {
      const response = await fetch('./Anbu_A_Resume.pdf', { method: 'GET' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Anbu_A_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      } else {
        setResumeNoticeOpen(true);
      }
    } catch {
      setResumeNoticeOpen(true);
    } finally {
      setCheckingResume(false);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Identity & CTAs */}
          <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#00D4FF]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF2E88]" />
              <span>{PROFILE.experienceLevel}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="mt-4 font-display text-5xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-6xl md:text-7xl lg:text-8xl"
            >
              <span className="text-gradient-blue-rose">{PROFILE.displayName}</span>
            </motion.h1>

            {/* Animated Developer Role Text */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-3 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <span className="font-mono-code text-base font-bold text-[#FF2E88] sm:text-xl">
                {PROFILE.title}
              </span>
              <span className="text-[#00D4FF]">•</span>
              <div className="relative h-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.roleCycle[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/40 bg-[#0B0D14] px-3 py-0.5 font-mono-code text-xs font-semibold text-[#F8FAFC]"
                  >
                    <Terminal className="h-3 w-3 text-[#00D4FF]" />
                    {PROFILE.roleCycle[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mx-auto mt-4 max-w-2xl text-lg font-semibold leading-snug text-[#F8FAFC] sm:text-2xl lg:mx-0"
            >
              &ldquo;{PROFILE.heroTagline}&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base lg:mx-0"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Location & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#94A3B8] lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#0B0D14] px-3.5 py-1.5 text-[#F8FAFC]">
                <MapPin className="h-3.5 w-3.5 text-[#FF2E88]" />
                {PROFILE.location}
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anbu GitHub"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#0B0D14] px-3.5 py-1.5 text-[#F8FAFC] transition hover:border-[#00D4FF] hover:text-[#00D4FF]"
              >
                <TechIcon id="github" className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Anbu LinkedIn"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#00D4FF]/30 bg-[#0B0D14] px-3.5 py-1.5 text-[#F8FAFC] transition hover:border-[#FF2E88] hover:text-[#FF2E88]"
              >
                <TechIcon id="linkedin" className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="btn-neon-rose inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleDownloadResume}
                disabled={checkingResume}
                className="btn-neon-blue inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold sm:w-auto"
              >
                <Download className="h-4 w-4 text-[#00D4FF]" />
                <span>{checkingResume ? 'Checking PDF...' : 'Download Resume'}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0B0D14] px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition hover:border-[#FF2E88] hover:text-[#FF2E88] sm:w-auto"
              >
                <Mail className="h-4 w-4 text-[#FF2E88]" />
                <span>Contact Me</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Authentic Portrait with Motion Light Sweep */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full opacity-45 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 35% 35%, rgba(0,212,255,0.45), rgba(255,46,136,0.3) 62%, transparent 80%)',
                }}
              />

              <div className="hero-portrait-ring relative mx-auto aspect-[3/4] w-56 sm:w-72 lg:w-[330px]">
                <div className="hero-portrait-inner h-full w-full">
                  <img
                    src={imgSrc}
                    onError={() => {
                      if (imgSrc !== './assets/anbu-profile.jpg') {
                        setImgSrc('./assets/anbu-profile.jpg');
                      }
                    }}
                    alt="Anbu A - Full Stack Developer"
                    className="hero-portrait-img h-full w-full object-cover object-top"
                  />
                  <div className="hero-light-sweep" />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="hero-status-pill relative z-10 mx-auto -mt-5 flex w-fit items-center gap-2 rounded-full px-4 py-2 backdrop-blur-xl"
              >
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#FF2E88]" />
                <span className="font-mono-code text-xs font-semibold text-[#F8FAFC]">
                  React &amp; .NET Full Stack
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Resume Notice Modal */}
      <AnimatePresence>
        {resumeNoticeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setResumeNoticeOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glow-border-wrapper w-full max-w-lg"
            >
              <div className="rounded-[calc(1.5rem-1px)] bg-[#06070B] p-5 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#00D4FF]/45 bg-[#00D4FF]/15 text-[#00D4FF]">
                      <FileWarning className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                        Resume PDF Pending Upload
                      </h3>
                      <p className="text-xs text-[#94A3B8]">
                        Actual PDF file only — no generated resume used
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResumeNoticeOpen(false)}
                    aria-label="Close resume dialog"
                    className="rounded-lg p-1.5 text-[#94A3B8] transition hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  Place your actual resume file at{' '}
                  <code className="rounded bg-[#00D4FF]/15 px-1.5 py-0.5 font-mono-code text-xs text-[#00D4FF]">
                    public/Anbu_A_Resume.pdf
                  </code>{' '}
                  to enable direct PDF download. Meanwhile, here are your verified certifications:
                </p>

                <div className="mt-4 rounded-2xl border border-[#00D4FF]/25 bg-[#0B0D14] p-4">
                  <div className="font-mono-code text-xs uppercase tracking-wider text-[#FF2E88]">
                    Certifications
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[#F8FAFC]/85">
                    {CERTIFICATIONS_COMPACT.map((cert) => (
                      <li key={cert} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex justify-end gap-3">
                  <a
                    href={`mailto:${PROFILE.email}?subject=Resume%20Request%20-%20Anbu%20A`}
                    className="btn-neon-rose inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Request via Email
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
