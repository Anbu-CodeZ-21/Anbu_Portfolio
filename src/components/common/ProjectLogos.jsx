import React from 'react';
import { motion } from 'framer-motion';

function LogoSvg({ id }) {
  switch (id) {
    case 'spark':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M16 46 C22 40, 26 38, 30 34 M34 30 C38 26, 42 24, 48 18"
            stroke="#7C3AED"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <circle cx="15" cy="47" r="5" fill="#0A0F2C" stroke="#22D3EE" strokeWidth="2.4" />
          <circle cx="15" cy="47" r="2" fill="#22D3EE" />
          <circle cx="49" cy="17" r="5" fill="#0A0F2C" stroke="#22D3EE" strokeWidth="2.4" />
          <circle cx="49" cy="17" r="2" fill="#22D3EE" />
          <path
            d="M35 13 L23 32 H32 L28 51 L42 30 H33 L35 13 Z"
            fill="#7C3AED"
            fillOpacity="0.32"
            stroke="#22D3EE"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'smart-store':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M23 22 V18 C23 13 27 9.5 32 9.5 C37 9.5 41 13 41 18 V22"
            stroke="#22D3EE"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M15 22 H49 L52 51 C52.2 53 50.6 54.5 48.6 54.5 H15.4 C13.4 54.5 11.8 53 12 51 L15 22 Z"
            fill="#7C3AED"
            fillOpacity="0.25"
            stroke="#7C3AED"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Recycle arrows inside bag */}
          <path
            d="M25 36 C25.8 32 29.2 29.5 33.2 30 C35.2 30.2 37 31.3 38.2 32.8"
            stroke="#22D3EE"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M35.5 33.4 L39.2 33.6 L38.8 29.8"
            stroke="#22D3EE"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M39 40 C38.2 44 34.8 46.5 30.8 46 C28.8 45.8 27 44.7 25.8 43.2"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M28.5 42.6 L24.8 42.4 L25.2 46.2"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'money-track':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M32 8 L51 15 V30 C51 42.5 42.8 51.4 32 56 C21.2 51.4 13 42.5 13 30 V15 L32 8 Z"
            fill="#7C3AED"
            fillOpacity="0.24"
            stroke="#7C3AED"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Rupee symbol */}
          <path
            d="M21 23 H31 M21 28 H30 M24 23 C27.5 23 29 25 29 27.5 C29 30.5 26.8 32.5 23 32.5 H21 L29.5 41"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Rising chart */}
          <path
            d="M31 44 L36.5 38 L40 40.5 L45.5 32"
            stroke="#22D3EE"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M41.5 32 H45.8 V36.3"
            stroke="#22D3EE"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'student-management-system':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          {/* Desktop Monitor */}
          <rect
            x="10"
            y="21"
            width="44"
            height="27"
            rx="4"
            fill="#7C3AED"
            fillOpacity="0.22"
            stroke="#7C3AED"
            strokeWidth="2.3"
          />
          <path d="M27 48 V54 M37 48 V54 M21 54 H43" stroke="#22D3EE" strokeWidth="2.3" strokeLinecap="round" />
          {/* Monitor screen line */}
          <path d="M18 39 H34 M18 43 H28" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          {/* Graduation Cap on Monitor */}
          <path
            d="M32 10 L48 17 L32 24 L16 17 L32 10 Z"
            fill="#0A0F2C"
            stroke="#22D3EE"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M23 20.2 V27 C23 29.2 27 31 32 31 C37 31 41 29.2 41 27 V20.2"
            stroke="#22D3EE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M46 18 V27" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="46" cy="28" r="1.6" fill="#22D3EE" />
        </svg>
      );

    case 'student-management-web':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className="h-9 w-9" aria-hidden="true">
          {/* Browser Window */}
          <rect
            x="9"
            y="12"
            width="46"
            height="40"
            rx="5"
            fill="#7C3AED"
            fillOpacity="0.2"
            stroke="#7C3AED"
            strokeWidth="2.3"
          />
          <path d="M9 22 H55" stroke="#7C3AED" strokeWidth="2" />
          <circle cx="15.5" cy="17" r="1.6" fill="#22D3EE" />
          <circle cx="21" cy="17" r="1.6" fill="#7C3AED" />
          <circle cx="26.5" cy="17" r="1.6" fill="#FFFFFF" fillOpacity="0.75" />
          {/* Graduation Cap Inside Browser */}
          <path
            d="M32 27 L46 33 L32 39 L18 33 L32 27 Z"
            fill="#0A0F2C"
            stroke="#22D3EE"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M24 35.8 V42 C24 44 27.6 45.5 32 45.5 C36.4 45.5 40 44 40 42 V35.8"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M44 34 V42" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function ProjectLogo({ id }) {
  return (
    <motion.div
      whileHover={{ rotateY: 18, rotateX: -12, scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 280, damping: 18 }}
      style={{ transformStyle: 'preserve-3d', perspective: 600 }}
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#22D3EE]/35 bg-gradient-to-br from-[#7C3AED]/25 via-[#0A0F2C] to-[#22D3EE]/20 shadow-[0_0_24px_rgba(124,58,237,0.35)]"
    >
      <LogoSvg id={id} />
    </motion.div>
  );
}
