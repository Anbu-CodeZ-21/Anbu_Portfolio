import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Loader.css';

export default function Loader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 750);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      key="intro-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="loader-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center px-6"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        className="loader-halo absolute h-48 w-48 rounded-full opacity-35 blur-3xl sm:h-64 sm:w-64"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00D4FF]/50 bg-[#0B0D14] shadow-2xl sm:h-20 sm:w-20"
        >
          <span className="font-display text-3xl font-extrabold tracking-tight text-gradient-blue-rose">
            A
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.3 }}
          className="font-display text-3xl font-extrabold tracking-wider text-[#F8FAFC] sm:text-4xl"
        >
          ANBU
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.14, duration: 0.3 }}
          className="mt-1.5 font-mono-code text-[11px] uppercase tracking-[0.26em] text-[#00D4FF]"
        >
          Full Stack Developer
        </motion.p>

        {/* Fast sleek light-sweep bar (no percentage) */}
        <div className="loader-sweep-track mt-6 h-1 w-48 overflow-hidden rounded-full sm:w-56">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '120%' }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="loader-sweep-bar h-full w-2/3 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
}
