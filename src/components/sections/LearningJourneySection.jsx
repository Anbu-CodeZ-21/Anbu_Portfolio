import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink } from 'lucide-react';
import { LEARNING_JOURNEY } from '../../data/portfolioData';
import TiltCard from '../common/TiltCard';

export default function LearningJourneySection() {
  return (
    <section id="learning" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-8 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#22D3EE]">
            LEARNING JOURNEY
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
            Class <span className="text-gradient-violet-cyan">Practice</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <TiltCard tiltMax={6} innerClassName="p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#22D3EE]/40 bg-[#7C3AED]/20 text-[#22D3EE]">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                    {LEARNING_JOURNEY.subtitle}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-white">
                    {LEARNING_JOURNEY.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/75">
                    {LEARNING_JOURNEY.description}
                  </p>
                </div>
              </div>

              <a
                href={LEARNING_JOURNEY.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-cyan inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs"
              >
                <span>Visit Practice</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
