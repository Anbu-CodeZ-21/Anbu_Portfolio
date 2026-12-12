import React from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Clock,
  Flame,
  MessageSquareText,
  Users,
} from 'lucide-react';
import { PROFESSIONAL_SKILLS } from '../data/portfolioData';
import TiltCard from './TiltCard';
import './Skills.css';

const SKILL_ICONS = {
  teamwork: Users,
  motivation: Flame,
  communication: MessageSquareText,
  'time-management': Clock,
  'critical-thinking': BrainCircuit,
};

export default function ProfessionalSkills() {
  return (
    <section id="strengths" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.28em] text-[#FF2E88]">
            WHAT I BRING
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Professional <span className="text-gradient-rose-blue">Strengths</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            Collaboration, communication, and analytical habits that power every build.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROFESSIONAL_SKILLS.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] || Users;
            const isRose = idx % 2 === 1;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <TiltCard
                  className="h-full"
                  innerClassName="p-6 sm:p-7 flex flex-col justify-between"
                  glowColor={isRose ? 'rgba(255, 46, 136, 0.2)' : 'rgba(0, 212, 255, 0.2)'}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00D4FF]/35 bg-[#00D4FF]/10">
                        <Icon
                          className="h-5 w-5"
                          style={{ color: isRose ? '#FF2E88' : '#00D4FF' }}
                        />
                      </div>
                      <span className="font-mono-code text-xs font-semibold text-[#94A3B8]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                      {skill.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="skill-category-bar mt-6 w-16" />
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
