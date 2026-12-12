import React from 'react';
import { Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import './Footer.css';

export default function Footer({ activeTab, onSelectTab }) {
  return (
    <footer className="portfolio-footer relative py-5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="font-display text-lg font-extrabold text-gradient-blue-rose"
            >
              Anbu
            </button>
            <p className="font-mono-code text-[11px] text-[#94A3B8]">
              Anbu – Full Stack Developer
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onSelectTab(link.id)}
                className={`text-xs font-medium transition ${
                  activeTab === link.id
                    ? 'text-[#00D4FF] font-semibold'
                    : 'text-[#94A3B8] hover:text-[#FF2E88]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anbu GitHub"
              className="footer-social-btn flex h-9 w-9 items-center justify-center rounded-xl"
            >
              <TechIcon id="github" className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anbu LinkedIn"
              className="footer-social-btn flex h-9 w-9 items-center justify-center rounded-xl"
            >
              <TechIcon id="linkedin" className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Anbu"
              className="footer-social-btn flex h-9 w-9 items-center justify-center rounded-xl"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-[#94A3B8] sm:flex-row">
          <p className="font-mono-code text-[#00D4FF]">Created by Anbu-CodeZ 21</p>
          <p>Copyright &copy; 2026 Anbu. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
