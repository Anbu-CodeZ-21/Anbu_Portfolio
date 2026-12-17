import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#7C3AED]/30 bg-[#0A0F2C]/95 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, 'home')}
              className="font-display text-2xl font-bold text-gradient-violet-cyan"
            >
              {PROFILE.name}
            </a>
            <p className="mt-1 font-mono-code text-xs text-white/70">{PROFILE.role}</p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollTo(e, link.id)}
                className="text-xs font-medium text-white/70 transition hover:text-[#22D3EE] sm:text-sm"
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
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/40 bg-[#0A0F2C] text-white transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anbu LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/40 bg-[#0A0F2C] text-white transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Anbu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/40 bg-[#0A0F2C] text-white transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/65 sm:flex-row">
          <p className="font-mono-code text-[#22D3EE]">Anbu A • {PROFILE.shortLocation}</p>
          <p>Copyright &copy; 2026 Anbu A. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
