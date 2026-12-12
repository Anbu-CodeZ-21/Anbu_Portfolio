import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Landmark,
  Sparkles,
} from 'lucide-react';
import { INTERNSHIP_TRAINING, PROFILE } from '../data/portfolioData';
import TiltCard from './TiltCard';
import './Education.css';

export default function Education() {
  const [subTab, setSubTab] = useState('degree');
  const { education } = PROFILE;

  return (
    <section className="relative w-full py-6 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#00D4FF]">
              ACADEMIC &amp; TRAINING
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
              My <span className="text-gradient-blue-rose">Education</span>
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-[#00D4FF]/30 bg-[#0B0D14] p-1">
            {[
              { id: 'degree', label: 'BCA Degree' },
              { id: 'training', label: 'Training Program' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  subTab === tab.id
                    ? 'bg-gradient-to-r from-[#00D4FF] to-[#FF2E88] text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {subTab === 'degree' ? (
            <motion.div
              key="edu-degree"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative pl-7 sm:pl-12"
            >
              <div className="education-timeline-rail absolute left-3 top-2 bottom-2 w-0.5 sm:left-5" />
              <div className="education-timeline-node absolute left-0.5 top-8 flex h-6 w-6 items-center justify-center rounded-full sm:left-2.5">
                <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#00D4FF]" />
              </div>

              <TiltCard innerClassName="p-6 sm:p-9" tiltMax={4}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="education-card-badge inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono-code text-xs font-semibold">
                    <Calendar className="h-3.5 w-3.5 text-[#FF2E88]" />
                    {education.duration}
                  </div>
                  <span className="rounded-full border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-3.5 py-1 text-xs font-semibold text-[#00D4FF]">
                    Undergraduate Degree
                  </span>
                </div>

                <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#00D4FF]">
                    <GraduationCap className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
                      {education.degree}
                    </h3>

                    <div className="mt-4 space-y-2.5 text-sm sm:text-base">
                      <div className="flex items-center gap-2.5 text-[#F8FAFC]/90">
                        <BookOpen className="h-4 w-4 shrink-0 text-[#FF2E88]" />
                        <span>{education.college}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-[#94A3B8]">
                        <Landmark className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                        <span>{education.university}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ) : (
            <motion.div
              key="edu-training"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative pl-7 sm:pl-12"
            >
              <div className="education-timeline-rail absolute left-3 top-2 bottom-2 w-0.5 sm:left-5" />
              <div className="education-timeline-node absolute left-0.5 top-8 flex h-6 w-6 items-center justify-center rounded-full sm:left-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF2E88]" />
              </div>

              <TiltCard innerClassName="p-6 sm:p-9" tiltMax={4}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-4 py-1.5 font-mono-code text-xs font-semibold text-[#00D4FF]">
                    <Sparkles className="h-3.5 w-3.5 text-[#FF2E88]" />
                    {INTERNSHIP_TRAINING.type}
                  </span>

                  <span className="education-card-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-code text-xs font-semibold">
                    <Calendar className="h-3.5 w-3.5 text-[#FF2E88]" />
                    {INTERNSHIP_TRAINING.duration} ({INTERNSHIP_TRAINING.year})
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
                  {INTERNSHIP_TRAINING.course}
                </h3>

                <div className="mt-3 flex items-center gap-2.5 text-sm font-semibold text-[#00D4FF] sm:text-base">
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>{INTERNSHIP_TRAINING.organization}</span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-[#00D4FF]/25 pt-5">
                  {INTERNSHIP_TRAINING.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#94A3B8]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
