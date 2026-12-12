import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.28em] text-[#00D4FF]">
            ACHIEVEMENTS &amp; RECOGNITION
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Milestones &amp; <span className="text-gradient-blue-rose">Honors</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <TiltCard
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

                  <h3 className="mt-6 font-display text-2xl font-extrabold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <div className="mt-1.5 font-mono-code text-xs font-semibold text-[#00D4FF]">
                    {item.team}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-1 w-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#FF2E88] opacity-85" />
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
