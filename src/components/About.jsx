import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Code2,
  Compass,
  GraduationCap,
  MapPin,
  Target,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import TiltCard from './TiltCard';
import './About.css';

const PERSONAL_INFO_CARDS = [
  { icon: User, label: 'Name', value: PROFILE.name, accent: '#00D4FF' },
  { icon: Briefcase, label: 'Role', value: PROFILE.title, accent: '#FF2E88' },
  { icon: GraduationCap, label: 'Degree', value: PROFILE.education.degree, accent: '#00D4FF' },
  { icon: Building2, label: 'College', value: PROFILE.education.college, accent: '#FF2E88' },
  { icon: GraduationCap, label: 'University', value: PROFILE.education.university, accent: '#00D4FF' },
  { icon: MapPin, label: 'Location', value: PROFILE.shortLocation, accent: '#FF2E88' },
];

const FOCUS_PILLARS = [
  {
    icon: Compass,
    title: 'Developer Interests',
    text: 'Building full-stack web applications that bridge crisp React user interfaces with structured .NET and SQL Server backends.',
  },
  {
    icon: Target,
    title: 'Career Goals',
    text: PROFILE.careerGoals,
  },
  {
    icon: Code2,
    title: 'Personal Coding Interests',
    text: PROFILE.codingInterests,
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.28em] text-[#00D4FF]">
            GET TO KNOW ME
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            About <span className="text-gradient-blue-rose">Me</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-4 lg:col-span-6"
          >
            <TiltCard innerClassName="p-6 sm:p-7" tiltMax={3}>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-3 py-1 font-mono-code text-[11px] font-semibold text-[#00D4FF]">
                Professional Introduction
              </div>
              <p className="text-sm leading-relaxed text-[#F8FAFC]/90 sm:text-base">
                {PROFILE.aboutIntro}
              </p>
            </TiltCard>

            <div className="space-y-3.5">
              {FOCUS_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="about-info-card rounded-2xl p-4 sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#00D4FF]/10 text-[#FF2E88]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {PERSONAL_INFO_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="about-info-card rounded-2xl p-4 sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#06070B]"
                        style={{ color: card.accent }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#94A3B8]">
                          {card.label}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-[#F8FAFC] sm:text-base">
                          {card.value}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <TiltCard innerClassName="p-6 mt-5" tiltMax={3}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-mono-code text-xs uppercase tracking-wider text-[#00D4FF]">
                    Academic Batch
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#F8FAFC]">
                    BCA ({PROFILE.education.duration})
                  </div>
                </div>
                <span className="rounded-full border border-[#FF2E88]/45 bg-[#FF2E88]/15 px-4 py-1.5 font-mono-code text-xs font-semibold text-[#F8FAFC]">
                  Open to Opportunities
                </span>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
