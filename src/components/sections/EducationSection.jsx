import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, Landmark } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import TiltCard from '../common/TiltCard';

export default function EducationSection() {
  const { education } = PROFILE;
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 40%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section id="education" ref={containerRef} className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#22D3EE]">
            ACADEMIC JOURNEY
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            My <span className="text-gradient-violet-cyan">Education</span>
          </h2>
        </motion.div>

        <div className="relative pl-9 sm:pl-14">
          {/* Glowing 3D Scroll-Animated Vertical Rail */}
          <motion.div
            style={{ scaleY: lineScale, originY: 0 }}
            className="absolute left-3.5 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-[#7C3AED] via-[#22D3EE] to-[#7C3AED] shadow-[0_0_22px_rgba(34,211,238,0.7)] sm:left-6"
          />

          {/* Glowing 3D Node Orb */}
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: 'spring', stiffness: 240, damping: 18 }}
            className="absolute left-0.5 top-8 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#22D3EE] bg-[#0A0F2C] shadow-[0_0_24px_rgba(124,58,237,0.9)] sm:left-3"
          >
            <span className="h-2.5 w-2.5 animate-ping rounded-full bg-[#22D3EE]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <TiltCard tiltMax={6} innerClassName="p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/45 bg-[#22D3EE]/10 px-4 py-1.5 font-mono-code text-xs font-semibold text-[#22D3EE]">
                  <Calendar className="h-3.5 w-3.5" />
                  {education.duration}
                </span>
                <span className="rounded-full border border-[#7C3AED]/50 bg-[#7C3AED]/20 px-3.5 py-1 text-xs font-semibold text-white">
                  Undergraduate Degree
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#7C3AED]/50 bg-[#7C3AED]/20 text-[#22D3EE] shadow-[0_0_22px_rgba(124,58,237,0.35)]">
                  <GraduationCap className="h-7 w-7" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {education.degree}
                  </h3>
                  <div className="mt-4 space-y-2.5 text-sm sm:text-base">
                    <div className="flex items-center gap-2.5 text-white/90">
                      <BookOpen className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                      <span>{education.college}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-white/75">
                      <Landmark className="h-4 w-4 shrink-0 text-[#7C3AED]" />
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
