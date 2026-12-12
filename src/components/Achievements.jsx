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
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center sm:mb-14"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.28em] text-[#B7F500]">
            ACHIEVEMENTS &amp; RECOGNITION
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Milestones &amp; <span className="text-gradient-blue-lime">Honors</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard
                className="h-full"
                innerClassName="p-6 sm:p-8 flex flex-col justify-between"
                glowColor={idx === 0 ? 'rgba(183, 245, 0, 0.18)' : 'rgba(21, 94, 239, 0.22)'}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#155EEF]/45 bg-[#155EEF]/15">
                      {idx === 0 ? (
                        <Trophy className="h-7 w-7 text-[#B7F500]" />
                      ) : (
                        <Award className="h-7 w-7 text-[#155EEF]" />
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="rounded-full border border-[#B7F500]/40 bg-[#B7F500]/10 px-3 py-1 font-mono-code text-xs font-bold text-[#B7F500]">
                        {item.badge}
                      </span>
                      <span className="font-mono-code text-xs text-[#9CA3AF]">{item.year}</span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-extrabold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <div className="mt-1.5 font-mono-code text-xs font-semibold text-[#155EEF]">
                    {item.team}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-1 w-full rounded-full bg-gradient-to-r from-[#155EEF] to-[#B7F500] opacity-80" />
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
