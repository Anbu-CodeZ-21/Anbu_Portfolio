import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Pause,
  Play,
  Radio,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectPreviewMockup } from './CustomVisuals';
import { TechIcon } from './TechIcons';
import TiltCard from './TiltCard';
import './Projects.css';

export default function Projects() {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [reelPlaying, setReelPlaying] = useState(true);

  const activeProject = PROJECTS.find((p) => p.id === selectedId) || PROJECTS[0];

  return (
    <section id="projects" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#00D4FF]">
              INTERACTIVE SHOWCASE
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
              My <span className="text-gradient-blue-rose">Projects</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setReelPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/35 bg-[#0B0D14] px-4 py-1.5 font-mono-code text-xs font-semibold text-[#F8FAFC] transition hover:border-[#FF2E88]"
          >
            {reelPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#FF2E88]" />
                <span>Pause Motion Reel</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#00D4FF]" />
                <span>Play Motion Reel</span>
              </>
            )}
          </button>
        </div>

        {/* Non-scroll Interactive Project Deck */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Selector List */}
          <div className="space-y-3 lg:col-span-5">
            {PROJECTS.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all duration-250 ${
                    isSelected
                      ? 'border-[#FF2E88]/70 bg-gradient-to-r from-[#00D4FF]/15 via-[#0B0D14] to-[#FF2E88]/15 shadow-[0_0_24px_-8px_rgba(255,46,136,0.5)]'
                      : 'border-[#00D4FF]/20 bg-[#0B0D14]/85 hover:border-[#00D4FF]/55'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-bold text-[#00D4FF]">
                      PROJECT {project.number}
                    </span>
                    <span className="project-badge-status rounded-full px-2.5 py-0.5 text-[10px] font-semibold">
                      {project.status}
                    </span>
                  </div>
                  <div className="mt-1.5 font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
                    {project.name}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#06070B] px-2 py-0.5 font-mono-code text-[10px] text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Animated Motion Preview & Details */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <TiltCard className="h-full" innerClassName="p-5 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold text-[#00D4FF]">
                        <Radio className={`h-3.5 w-3.5 text-[#FF2E88] ${reelPlaying ? 'animate-pulse' : ''}`} />
                        {reelPlaying ? 'LIVE MOTION PREVIEW' : 'PREVIEW PAUSED'}
                      </span>
                      <span className="font-mono-code text-xs text-[#94A3B8]">
                        {activeProject.category}
                      </span>
                    </div>

                    <ProjectPreviewMockup projectId={activeProject.id} playing={reelPlaying} />

                    <h3 className="mt-5 font-display text-2xl font-extrabold text-[#F8FAFC]">
                      {activeProject.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {activeProject.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {activeProject.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-[#F8FAFC]/90 sm:text-sm">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#00D4FF]/20 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="project-tech-tag rounded-md px-2.5 py-1 font-mono-code text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-neon-blue inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                      >
                        <TechIcon id="github" className="h-3.5 w-3.5 text-[#00D4FF]" />
                        <span>GitHub</span>
                      </a>

                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-neon-rose inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
