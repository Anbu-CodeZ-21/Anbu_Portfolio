import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Download,
  FileWarning,
  Github,
  Linkedin,
  Mail,
  MapPin,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useSceneCapabilities } from '../../utils/webgl';
import CanvasErrorBoundary from '../common/CanvasErrorBoundary';

const HeroParticlesCanvas = lazy(() =>
  import('../three/HeroScene3D').then((m) => ({ default: m.HeroParticlesCanvas }))
);
const HeroRingCanvas = lazy(() =>
  import('../three/HeroScene3D').then((m) => ({ default: m.HeroRingCanvas }))
);

function useTypingRole(roles) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 55);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 32);
    } else {
      setDeleting(false);
      setRoleIdx((r) => (r + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx, roles]);

  return roles[roleIdx].slice(0, charIdx);
}

export default function HeroSection({ onOpenCertificates }) {
  const typedText = useTypingRole(PROFILE.typingRoles);
  const pointerRef = useRef({ x: 0, y: 0 });
  const { webgl, isMobile, reducedMotion, ready } = useSceneCapabilities();
  const [imgError, setImgError] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [checkingResume, setCheckingResume] = useState(false);

  const onMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  };

  const handleDownloadResume = async () => {
    setCheckingResume(true);
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}Anbu_A_Resume.pdf`);
      const type = res.headers.get('content-type') || '';
      if (res.ok && type.toLowerCase().includes('application/pdf')) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Anbu_A_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } else {
        setResumeModalOpen(true);
      }
    } catch {
      setResumeModalOpen(true);
    } finally {
      setCheckingResume(false);
    }
  };

  const show3D = ready && webgl && !reducedMotion;

  return (
    <section
      id="home"
      onMouseMove={onMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Mouse-Reactive 3D Particle Background */}
      {show3D && (
        <div className="pointer-events-none absolute inset-0 z-0 opacity-85" aria-hidden="true">
          <CanvasErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <HeroParticlesCanvas pointerRef={pointerRef} isMobile={isMobile} />
            </Suspense>
          </CanvasErrorBoundary>
        </div>
      )}

      {/* Subtle Ambient Navy-Violet-Cyan Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full opacity-25 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #7C3AED, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #22D3EE, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Name, Typing Role, Intro & CTAs */}
          <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#7C3AED]/15 px-4 py-1.5 font-mono-code text-xs font-semibold text-[#22D3EE]"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>{PROFILE.shortLocation} • Open to Work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
            >
              <span className="text-gradient-violet-cyan">{PROFILE.name}</span>
            </motion.h1>

            {/* Typing Effect Role */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 flex min-h-[2.2rem] items-center justify-center font-mono-code text-base font-semibold text-[#22D3EE] sm:text-xl lg:justify-start"
            >
              <span>{typedText}</span>
              <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-[#7C3AED]" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base lg:mx-0"
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Buttons: View Projects & Download Resume */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary-violet inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleDownloadResume}
                disabled={checkingResume}
                className="btn-outline-cyan inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm"
              >
                <Download className="h-4 w-4 text-[#22D3EE]" />
                <span>{checkingResume ? 'Checking PDF...' : 'Download Resume'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCertificates}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#22D3EE] hover:bg-[#7C3AED]/35 hover:shadow-[0_10px_26px_-8px_rgba(124,58,237,0.65)]"
              >
                <Award className="h-4 w-4 text-[#22D3EE]" />
                <span>Certificates</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-7 flex items-center justify-center gap-3 lg:justify-start"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/40 bg-[#0A0F2C]/80 px-4 py-2 text-xs font-medium text-white/90 transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/40 bg-[#0A0F2C]/80 px-4 py-2 text-xs font-medium text-white/90 transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Photo inside Floating Glowing 3D Ring */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96"
            >
              {/* 3D Floating Glowing Torus Ring */}
              {show3D ? (
                <div className="pointer-events-none absolute inset-0 z-10">
                  <CanvasErrorBoundary fallback={null}>
                    <Suspense fallback={null}>
                      <HeroRingCanvas pointerRef={pointerRef} isMobile={isMobile} />
                    </Suspense>
                  </CanvasErrorBoundary>
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full border-2 border-[#22D3EE]/60 shadow-[0_0_32px_rgba(124,58,237,0.6)]"
                />
              )}

              {/* Profile Photo */}
              <div className="relative z-0 h-52 w-52 overflow-hidden rounded-full border-2 border-[#7C3AED]/60 bg-[#0A0F2C] shadow-[0_0_45px_rgba(124,58,237,0.45)] sm:h-64 sm:w-64">
                {!imgError ? (
                  <img
                    src={PROFILE.profileImage}
                    onError={() => setImgError(true)}
                    alt="Anbu A - .NET Full Stack Developer"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-white/70">
                    <User className="h-14 w-14 text-[#22D3EE]" />
                    <span className="mt-2 font-mono-code text-xs">Anbu A</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Honest Resume Placeholder Modal (only shown if public/Anbu_A_Resume.pdf is not provided) */}
      <AnimatePresence>
        {resumeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-md rounded-3xl p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-[#7C3AED]/20 text-[#22D3EE]">
                    <FileWarning className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Resume PDF Not Uploaded Yet
                    </h3>
                    <p className="text-xs text-white/65">Placeholder notice — no fake PDF generated</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(false)}
                  aria-label="Close dialog"
                  className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Place your PDF file at{' '}
                <code className="rounded bg-[#7C3AED]/25 px-1.5 py-0.5 font-mono-code text-xs text-[#22D3EE]">
                  public/Anbu_A_Resume.pdf
                </code>{' '}
                to enable direct downloads.
              </p>
              <div className="mt-5 flex justify-end">
                <a
                  href={`mailto:${PROFILE.email}?subject=Resume%20Request`}
                  className="btn-primary-violet inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Request via Email
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
