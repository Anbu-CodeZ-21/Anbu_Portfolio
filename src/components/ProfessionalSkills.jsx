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
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center sm:mb-14"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.28em] text-[#B7F500]">
            WHAT I BRING
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Professional <span className="text-gradient-lime-blue">Strengths</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#9CA3AF] sm:text-base">
            Collaboration, communication, and analytical habits that power every build.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROFESSIONAL_SKILLS.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] || Users;
            const isLime = idx % 2 === 0;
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
                  glowColor={isLime ? 'rgba(183, 245, 0, 0.16)' : 'rgba(21, 94, 239, 0.22)'}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#155EEF]/40 bg-[#155EEF]/15">
                        <Icon
                          className="h-5 w-5"
                          style={{ color: isLime ? '#B7F500' : '#155EEF' }}
                        />
                      </div>
                      <span className="font-mono-code text-xs font-semibold text-[#9CA3AF]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                      {skill.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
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
