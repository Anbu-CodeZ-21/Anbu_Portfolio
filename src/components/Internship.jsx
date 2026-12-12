import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { INTERNSHIP_TRAINING } from '../data/portfolioData';
import TiltCard from './TiltCard';
import './Education.css';

export default function Internship() {
  return (
    <section id="training" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center sm:mb-14"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.28em] text-[#B7F500]">
            TRAINING &amp; CERTIFICATION
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Focused <span className="text-gradient-lime-blue">Training Program</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#9CA3AF]">
            Practical skill-building training and certification program.
          </p>
        </motion.div>

        <div className="relative pl-7 sm:pl-12">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            style={{ originY: 0 }}
            className="education-timeline-rail absolute left-3 top-2 bottom-2 w-0.5 sm:left-5"
          />

          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="education-timeline-node absolute left-0.5 top-8 flex h-6 w-6 items-center justify-center rounded-full sm:left-2.5"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#155EEF]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <TiltCard innerClassName="p-6 sm:p-9" tiltMax={4}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#155EEF]/45 bg-[#155EEF]/15 px-4 py-1.5 font-mono-code text-xs font-semibold text-[#F8FAFC]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B7F500]" />
                  {INTERNSHIP_TRAINING.type}
                </span>

                <span className="education-card-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono-code text-xs font-semibold">
                  <Calendar className="h-3.5 w-3.5" />
                  {INTERNSHIP_TRAINING.duration} ({INTERNSHIP_TRAINING.year})
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
                {INTERNSHIP_TRAINING.course}
              </h3>

              <div className="mt-3 flex items-center gap-2.5 text-sm font-semibold text-[#B7F500] sm:text-base">
                <Building2 className="h-4 w-4 shrink-0" />
                <span>{INTERNSHIP_TRAINING.organization}</span>
              </div>

              <ul className="mt-6 space-y-3 border-t border-[#155EEF]/25 pt-5">
                {INTERNSHIP_TRAINING.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#9CA3AF]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B7F500]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
