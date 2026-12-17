import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Loader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 1300);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="portfolio-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0F2C] px-6"
    >
      <div
        aria-hidden="true"
        className="absolute h-52 w-52 rounded-full opacity-35 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #7C3AED 0%, #22D3EE 60%, transparent 80%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#22D3EE]/50 bg-[#0A0F2C]/90 shadow-[0_0_28px_rgba(124,58,237,0.55)]"
        >
          <span className="font-display text-3xl font-bold text-gradient-violet-cyan">A</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.35 }}
          className="mt-4 font-display text-2xl font-bold tracking-wider text-white"
        >
          ANBU A
        </motion.div>

        <div className="mt-4 h-1 w-44 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '120%' }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#22D3EE]"
          />
        </div>
      </div>
    </motion.div>
  );
}
