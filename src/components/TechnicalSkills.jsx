import React from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Globe,
  HardDrive,
  Layers,
  LayoutGrid,
  Palette,
  Server,
  Table2,
  Wind,
} from 'lucide-react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';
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

export default function TechnicalSkills() {
  return (
    <section id="skills" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.28em] text-[#00D4FF]">
            MY TECH STACK
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Technical <span className="text-gradient-blue-rose">Skills</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            Full stack capabilities spanning responsive React frontends, .NET backend architectures, and SQL Server databases.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {TECHNICAL_SKILLS.map((group, groupIdx) => {
            const CatIcon = CATEGORY_ICONS[group.category] || Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: groupIdx * 0.08 }}
                className={groupIdx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <TiltCard
                  className="h-full"
                  innerClassName="p-6 sm:p-7 flex flex-col justify-between"
                  glowColor="rgba(0, 212, 255, 0.2)"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between border-b border-[#00D4FF]/25 pb-4">
                      <div>
                        <span
                          className="font-mono-code text-xs font-bold uppercase tracking-widest"
                          style={{ color: group.accent }}
                        >
                          {group.category}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
                          {group.subtitle}
                        </h3>
                      </div>
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#00D4FF]/35 bg-[#00D4FF]/10"
                        style={{ color: group.accent }}
                      >
                        <CatIcon className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      {group.skills.map((skill) => {
                        const SkillIcon = SKILL_LUCIDE_ICONS[skill.id] || Code2;
                        return (
                          <div
                            key={skill.id}
                            className="skill-item-card group flex items-center justify-between gap-3 rounded-2xl p-3.5"
                          >
                            <div className="flex min-w-0 items-center gap-3.5">
                              <div className="skill-icon-box flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#00D4FF] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#FF2E88]">
                                <SkillIcon className="h-5 w-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="font-display text-sm font-bold text-[#F8FAFC] sm:text-base">
                                  {skill.name}
                                </div>
                                <div className="truncate text-xs text-[#94A3B8]">
                                  {skill.detail}
                                </div>
                              </div>
                            </div>

                            <span className="hidden shrink-0 rounded-full border border-[#FF2E88]/35 bg-[#FF2E88]/10 px-2.5 py-0.5 font-mono-code text-[10px] font-medium text-[#F8FAFC] sm:inline-block">
                              {skill.tag}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="skill-category-bar mt-6 w-full opacity-85" />
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
