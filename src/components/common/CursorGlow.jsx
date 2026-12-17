import React, { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [cursor, setCursor] = useState({ x: -500, y: -500, active: false });

  useEffect(() => {
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktopPointer || reduced) return undefined;

    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY, active: true });
    const onLeave = () => setCursor((prev) => ({ ...prev, active: false }));

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!cursor.active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      <div
        className="fixed inset-0 transition-opacity duration-200"
        style={{
          background: `radial-gradient(420px circle at ${cursor.x}px ${cursor.y}px, rgba(124, 58, 237, 0.14), rgba(34, 211, 238, 0.06) 45%, transparent 72%)`,
        }}
      />
      <div
        className="fixed top-0 left-0 h-7 w-7 rounded-full border border-[#22D3EE]/60 shadow-[0_0_16px_rgba(124,58,237,0.6)] transition-transform duration-75"
        style={{
          transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%)`,
        }}
      />
    </div>
  );
}
