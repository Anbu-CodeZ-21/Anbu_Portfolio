import React from 'react';
import { Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import './Footer.css';

export default function Footer() {
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="portfolio-footer relative py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className="font-display text-2xl font-extrabold text-gradient-blue-rose"
            >
              Anbu
            </a>
            <p className="mt-1 font-mono-code text-xs text-[#94A3B8]">
              Anbu – Full Stack Developer
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-xs font-medium text-[#94A3B8] transition hover:text-[#00D4FF] sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anbu GitHub"
              className="footer-social-btn flex h-10 w-10 items-center justify-center rounded-xl"
            >
              <TechIcon id="github" className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anbu LinkedIn"
              className="footer-social-btn flex h-10 w-10 items-center justify-center rounded-xl"
            >
              <TechIcon id="linkedin" className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Anbu"
              className="footer-social-btn flex h-10 w-10 items-center justify-center rounded-xl"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-[#94A3B8] sm:flex-row">
          <p className="font-mono-code text-[#00D4FF]">Created by Anbu-CodeZ 21</p>
          <p>Copyright &copy; 2026 Anbu. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
