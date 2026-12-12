import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Atom,
  Boxes,
  Braces,
  BrainCircuit,
  Clock,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  Globe,
  HardDrive,
  Layers,
  LayoutGrid,
  MessageSquareText,
  Palette,
  Server,
  Table2,
  Users,
  Wind,
} from 'lucide-react';
import { PROFESSIONAL_SKILLS, TECHNICAL_SKILLS } from '../data/portfolioData';
import TiltCard from './TiltCard';
import './Skills.css';

const CATEGORY_ICONS = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
};

const SKILL_LUCIDE_ICONS = {
  html: FileCode2,
  css: Palette,
  javascript: Braces,
  bootstrap: LayoutGrid,
  tailwind: Wind,
  react: Atom,
  csharp: Cpu,
  aspnetmvc: Layers,
  aspnet: Globe,
  adonet: Boxes,
  sqlserver: HardDrive,
  sql: Table2,
};

const SOFT_ICONS = {
  teamwork: Users,
  motivation: Flame,
  communication: MessageSquareText,
  'time-management': Clock,
  'critical-thinking': BrainCircuit,
};

export default function TechnicalSkills() {
  const [subTab, setSubTab] = useState('technical');

  return (
    <section className="relative w-full py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#00D4FF]">
              MY TECH STACK
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Skills &amp; <span className="text-gradient-blue-rose">Capabilities</span>
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-[#00D4FF]/30 bg-[#0B0D14] p-1">
            {[
              { id: 'technical', label: 'Technical Stack' },
              { id: 'soft', label: 'Professional Strengths' },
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
          {subTab === 'technical' ? (
            <motion.div
              key="skills-tech"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {TECHNICAL_SKILLS.map((group, groupIdx) => {
                const CatIcon = CATEGORY_ICONS[group.category] || Code2;
                return (
                  <TiltCard
                    key={group.category}
                    className={groupIdx === 2 ? 'h-full md:col-span-2 lg:col-span-1' : 'h-full'}
                    innerClassName="p-5 sm:p-6 flex flex-col justify-between"
                    glowColor="rgba(0, 212, 255, 0.2)"
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between border-b border-[#00D4FF]/25 pb-3.5">
                        <div>
                          <span
                            className="font-mono-code text-xs font-bold uppercase tracking-widest"
                            style={{ color: group.accent }}
                          >
                            {group.category}
                          </span>
                          <h3 className="mt-0.5 font-display text-lg font-bold text-[#F8FAFC]">
                            {group.subtitle}
                          </h3>
                        </div>
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#00D4FF]/10"
                          style={{ color: group.accent }}
                        >
                          <CatIcon className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        {group.skills.map((skill) => {
                          const SkillIcon = SKILL_LUCIDE_ICONS[skill.id] || Code2;
                          return (
                            <div
                              key={skill.id}
                              className="skill-item-card group flex items-center justify-between gap-3 rounded-xl p-3"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="skill-icon-box flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#00D4FF] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#FF2E88]">
                                  <SkillIcon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-display text-sm font-bold text-[#F8FAFC]">
                                    {skill.name}
                                  </div>
                                  <div className="truncate text-[11px] text-[#94A3B8]">
                                    {skill.detail}
                                  </div>
                                </div>
                              </div>

                              <span className="hidden shrink-0 rounded-full border border-[#FF2E88]/35 bg-[#FF2E88]/10 px-2 py-0.5 font-mono-code text-[10px] font-medium text-[#F8FAFC] sm:inline-block">
                                {skill.tag}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="skill-category-bar mt-5 w-full opacity-85" />
                  </TiltCard>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="skills-soft"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {PROFESSIONAL_SKILLS.map((skill, idx) => {
                const Icon = SOFT_ICONS[skill.id] || Users;
                const isRose = idx % 2 === 1;
                return (
                  <TiltCard
                    key={skill.id}
                    className={idx === 4 ? 'h-full sm:col-span-2 lg:col-span-1' : 'h-full'}
                    innerClassName="p-6 flex flex-col justify-between"
                    glowColor={isRose ? 'rgba(255, 46, 136, 0.2)' : 'rgba(0, 212, 255, 0.2)'}
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00D4FF]/35 bg-[#00D4FF]/10">
                          <Icon
                            className="h-5 w-5"
                            style={{ color: isRose ? '#FF2E88' : '#00D4FF' }}
                          />
                        </div>
                        <span className="font-mono-code text-xs font-semibold text-[#94A3B8]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                        {skill.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                        {skill.description}
                      </p>
                    </div>

                    <div className="skill-category-bar mt-5 w-16" />
                  </TiltCard>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
