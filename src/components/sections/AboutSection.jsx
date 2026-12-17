import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, GraduationCap, MapPin, User } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import TiltCard from '../common/TiltCard';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#22D3EE]">
            INTRODUCTION
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            About <span className="text-gradient-violet-cyan">Me</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* 3D Tilting Glassmorphism Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mx-auto w-full max-w-sm lg:col-span-5"
          >
            <TiltCard tiltMax={10} innerClassName="p-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#22D3EE]/30 bg-[#0A0F2C]">
                {!imgError ? (
                  <img
                    src={PROFILE.profileImage}
                    onError={() => setImgError(true)}
                    loading="lazy"
                    alt="Anbu A portrait"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-white/70">
                    <User className="h-16 w-16 text-[#22D3EE]" />
                    <span className="mt-2 font-mono-code text-xs">Anbu A</span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A0F2C] via-[#0A0F2C]/70 to-transparent p-4">
                  <div className="font-display text-lg font-bold text-white">{PROFILE.name}</div>
                  <div className="font-mono-code text-xs text-[#22D3EE]">{PROFILE.role}</div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Concise Bio & Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-5 lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                {PROFILE.aboutSummary}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#7C3AED]/30 bg-[#0A0F2C]/75 p-4">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-[#22D3EE]">
                    <GraduationCap className="h-4 w-4" />
                    Education
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-white">
                    {PROFILE.education.degree}
                  </div>
                  <div className="mt-0.5 text-xs text-white/70">{PROFILE.education.duration}</div>
                </div>

                <div className="rounded-2xl border border-[#22D3EE]/30 bg-[#0A0F2C]/75 p-4">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-[#22D3EE]">
                    <Building2 className="h-4 w-4" />
                    Institution
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-white">
                    {PROFILE.education.college}
                  </div>
                  <div className="mt-0.5 text-xs text-white/70">{PROFILE.education.university}</div>
                </div>

                <div className="rounded-2xl border border-[#7C3AED]/30 bg-[#0A0F2C]/75 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-[#22D3EE]">
                    <MapPin className="h-4 w-4" />
                    Location &amp; Focus
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-white">
                    {PROFILE.location} — Focused on React.js, C#, ASP.NET MVC &amp; SQL Server
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
