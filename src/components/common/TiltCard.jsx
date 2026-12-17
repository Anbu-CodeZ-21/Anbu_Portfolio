import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useSceneCapabilities } from '../../utils/webgl';

export default function TiltCard({
  children,
  className = '',
  innerClassName = '',
  tiltMax = 8,
}) {
  const cardRef = useRef(null);
  const { isMobile, reducedMotion } = useSceneCapabilities();
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  // Lighter 3D behavior on mobile / reduced motion
  const allowTilt = !isMobile && !reducedMotion;

  const onMove = (e) => {
    if (!allowTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setRot({
      x: (0.5 - py) * tiltMax * 2,
      y: (px - 0.5) * tiltMax * 2,
    });
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const onLeave = () => {
    setRot({ x: 0, y: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={allowTilt ? { rotateX: rot.x, rotateY: rot.y } : { rotateX: 0, rotateY: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      style={allowTilt ? { transformStyle: 'preserve-3d', perspective: 1000 } : undefined}
      className={`relative rounded-3xl p-[1px] bg-gradient-to-br from-[#7C3AED]/70 via-[#22D3EE]/35 to-[#7C3AED]/40 ${className}`}
    >
      <div className={`glass-card relative h-full w-full overflow-hidden rounded-[calc(1.5rem-1px)] ${innerClassName}`}>
        {allowTilt && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(340px circle at ${spot.x}% ${spot.y}%, rgba(34, 211, 238, 0.16), transparent 70%)`,
            }}
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  );
}
