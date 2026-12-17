import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../../data/portfolioData';
import ProjectLogo from '../common/ProjectLogos';
import TiltCard from '../common/TiltCard';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#22D3EE]">
            SELECTED WORK
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            Featured <span className="text-gradient-violet-cyan">Projects</span>
          </h2>

          {/* Filter Buttons */}
          <div className="mt-7 inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#7C3AED]/35 bg-[#0A0F2C]/80 p-1.5 backdrop-blur-md">
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#22D3EE] text-white shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                    : 'text-white/70 hover:text-[#22D3EE]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex"
            >
              <TiltCard className="w-full" innerClassName="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <ProjectLogo id={project.id} />
                    <span className="font-mono-code text-xs font-semibold text-[#22D3EE]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#22D3EE]/30 bg-[#0A0F2C]/80 px-2.5 py-1 font-mono-code text-[11px] text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.liveUrl && (
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-violet inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
