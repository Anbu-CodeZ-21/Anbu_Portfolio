import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function BackgroundEffects() {
  const canvasRef = useRef(null);
  const [mouse, setMouse] = useState({ x: -500, y: -500, visible: false });

  // Smooth 60fps Canvas Motion Field (Neon Blue & Neon Rose particle streams + glowing waveforms)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = width < 768 ? 24 : 46;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: 1.4 + Math.random() * 2.2,
      color: i % 2 === 0 ? '#00D4FF' : '#FF2E88',
    }));

    let t = 0;
    const render = () => {
      t += 0.014;
      ctx.clearRect(0, 0, width, height);

      // Flowing dual neon sine waves (video-like ambient motion)
      for (let w = 0; w < 2; w += 1) {
        ctx.beginPath();
        const isBlue = w === 0;
        ctx.strokeStyle = isBlue ? 'rgba(0, 212, 255, 0.12)' : 'rgba(255, 46, 136, 0.1)';
        ctx.lineWidth = 1.6;
        for (let x = 0; x <= width; x += 24) {
          const y =
            height * (isBlue ? 0.32 : 0.68) +
            Math.sin(x * 0.0045 + t * (isBlue ? 1.1 : -0.9)) * 42 +
            Math.cos(x * 0.002 + t * 0.7) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Moving neon nodes & connections
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              i % 2 === 0
                ? `rgba(0, 212, 255, ${(1 - dist / 135) * 0.16})`
                : `rgba(255, 46, 136, ${(1 - dist / 135) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Desktop-only custom cursor glow
  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY, visible: true });
    };
    const handleMouseLeave = () => {
      setMouse((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-tech-grid opacity-70" />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />

      {/* Desktop cursor spotlight + ring */}
      {mouse.visible && (
        <>
          <div
            className="fixed inset-0 transition-opacity duration-200"
            style={{
              background: `radial-gradient(460px circle at ${mouse.x}px ${mouse.y}px, rgba(0, 212, 255, 0.11), rgba(255, 46, 136, 0.06) 44%, transparent 72%)`,
            }}
          />
          <div
            className="fixed top-0 left-0 h-7 w-7 rounded-full border border-[#00D4FF]/60 shadow-[0_0_14px_rgba(255,46,136,0.45)] transition-transform duration-75"
            style={{
              transform: `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`,
            }}
          />
        </>
      )}

      {/* Ambient Neon Blue & Neon Rose Orbs */}
      <motion.div
        animate={{ x: [0, 45, -25, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-28 h-[280px] w-[280px] rounded-full opacity-20 blur-[110px] sm:h-[440px] sm:w-[440px]"
        style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 72%)' }}
      />
      <motion.div
        animate={{ x: [0, -45, 30, 0], y: [0, 35, -25, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-28 -right-24 h-[280px] w-[280px] rounded-full opacity-20 blur-[110px] sm:h-[440px] sm:w-[440px]"
        style={{ background: 'radial-gradient(circle, #FF2E88 0%, transparent 72%)' }}
      />
    </div>
  );
}
