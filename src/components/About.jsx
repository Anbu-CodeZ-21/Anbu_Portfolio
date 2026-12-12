import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Building2,
  Code2,
  Compass,
  GraduationCap,
  MapPin,
  Target,
  Trophy,
  User,
} from 'lucide-react';
import { ACHIEVEMENTS, PROFILE } from '../data/portfolioData';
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
  const [subTab, setSubTab] = useState('profile');

  return (
    <section className="relative w-full py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#00D4FF]">
              GET TO KNOW ME
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
              About <span className="text-gradient-blue-rose">Me</span>
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-[#00D4FF]/30 bg-[#0B0D14] p-1">
            {[
              { id: 'profile', label: 'Profile & Goals' },
              { id: 'achievements', label: 'Achievements' },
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
          {subTab === 'profile' ? (
            <motion.div
              key="about-profile"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-6 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-6">
                <TiltCard innerClassName="p-5 sm:p-6" tiltMax={3}>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-3 py-1 font-mono-code text-[11px] font-semibold text-[#00D4FF]">
                    Professional Introduction
                  </div>
                  <p className="text-sm leading-relaxed text-[#F8FAFC]/90">
                    {PROFILE.aboutIntro}
                  </p>
                </TiltCard>

                <div className="space-y-3">
                  {FOCUS_PILLARS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="about-info-card rounded-2xl p-4">
                        <div className="flex items-start gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#00D4FF]/10 text-[#FF2E88]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <h3 className="font-display text-sm font-bold text-[#F8FAFC] sm:text-base">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                              {item.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {PERSONAL_INFO_CARDS.map((card) => {
                    const Icon = card.icon;
                    return (
                      <div key={card.label} className="about-info-card rounded-2xl p-4">
                        <div className="flex items-start gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#06070B]"
                            style={{ color: card.accent }}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#94A3B8]">
                              {card.label}
                            </div>
                            <div className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                              {card.value}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <TiltCard innerClassName="p-5 mt-4" tiltMax={3}>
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
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="about-achievements"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-6 md:grid-cols-2"
            >
              {ACHIEVEMENTS.map((item, idx) => (
                <TiltCard
                  key={item.id}
                  className="h-full"
                  innerClassName="p-6 sm:p-8 flex flex-col justify-between"
                  glowColor={idx === 0 ? 'rgba(255, 46, 136, 0.22)' : 'rgba(0, 212, 255, 0.22)'}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00D4FF]/40 bg-[#00D4FF]/10">
                        {idx === 0 ? (
                          <Trophy className="h-7 w-7 text-[#FF2E88]" />
                        ) : (
                          <Award className="h-7 w-7 text-[#00D4FF]" />
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <span className="rounded-full border border-[#FF2E88]/45 bg-[#FF2E88]/15 px-3 py-1 font-mono-code text-xs font-bold text-[#F8FAFC]">
                          {item.badge}
                        </span>
                        <span className="font-mono-code text-xs text-[#94A3B8]">{item.year}</span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-extrabold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <div className="mt-1.5 font-mono-code text-xs font-semibold text-[#00D4FF]">
                      {item.team}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 h-1 w-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#FF2E88] opacity-85" />
                </TiltCard>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
