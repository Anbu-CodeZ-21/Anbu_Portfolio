import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { SKILLS_LIST } from '../../data/portfolioData';
import { useSceneCapabilities } from '../../utils/webgl';
import CanvasErrorBoundary from '../common/CanvasErrorBoundary';

const SkillsSphere3D = lazy(() => import('../three/SkillsSphere3D'));

function SkillsFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#7C3AED]/30 bg-[#0A0F2C]/80 p-6 text-center">
      <div className="font-mono-code text-xs text-[#22D3EE]">
        Interactive Tech Stack Overview
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { webgl, isMobile, reducedMotion, ready } = useSceneCapabilities();
  const show3DSphere = ready && webgl && !reducedMotion;

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#22D3EE]">
            TECHNICAL EXPERTISE
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            My <span className="text-gradient-violet-cyan">Skills</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/70 sm:text-base">
            Drag to rotate the 3D sphere or explore technologies across Frontend, .NET Backend, and SQL Server.
          </p>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* 3D Rotating Sphere of Technology Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="glass-card relative h-[320px] w-full overflow-hidden rounded-3xl sm:h-[420px]">
              {show3DSphere ? (
                <CanvasErrorBoundary fallback={<SkillsFallback />}>
                  <Suspense fallback={<SkillsFallback />}>
                    <SkillsSphere3D isMobile={isMobile} />
                  </Suspense>
                </CanvasErrorBoundary>
              ) : (
                <SkillsFallback />
              )}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#22D3EE]/30 bg-[#0A0F2C]/85 px-3 py-1 font-mono-code text-[10px] text-[#22D3EE]">
                Drag to Rotate 3D Sphere
              </div>
            </div>
          </motion.div>

          {/* Clean Categorized Badges (No fake percentages) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6"
          >
            {SKILLS_LIST.map((skill) => (
              <div
                key={skill.name}
                className="glass-card flex items-center justify-between rounded-2xl px-4 py-3.5 transition hover:border-[#22D3EE]/60"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: skill.color,
                      boxShadow: `0 0 12px ${skill.color}`,
                    }}
                  />
                  <span className="font-display text-sm font-semibold text-white sm:text-base">
                    {skill.name}
                  </span>
                </div>
                <span className="rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-2.5 py-0.5 font-mono-code text-[10px] text-[#22D3EE]">
                  {skill.category}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
