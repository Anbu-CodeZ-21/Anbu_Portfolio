import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, Landmark } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import TiltCard from './TiltCard';
import './Education.css';

export default function Education() {
  const { education } = PROFILE;

  return (
    <section id="education" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.28em] text-[#00D4FF]">
            ACADEMIC TIMELINE
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            My <span className="text-gradient-blue-rose">Education</span>
          </h2>
        </motion.div>

        <div className="relative pl-7 sm:pl-12">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="education-timeline-rail absolute left-3 top-2 bottom-2 w-0.5 sm:left-5"
          />

          <div className="education-timeline-node absolute left-0.5 top-8 flex h-6 w-6 items-center justify-center rounded-full sm:left-2.5">
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#00D4FF]" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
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
        </div>
      </div>
    </section>
  );
}
