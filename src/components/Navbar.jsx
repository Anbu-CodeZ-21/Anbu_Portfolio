import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 150;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3 shadow-2xl shadow-black/60' : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group relative flex items-center gap-2.5 focus:outline-none"
        >
          <span className="navbar-logo-badge flex h-8 w-8 items-center justify-center rounded-xl font-display text-base font-extrabold text-[#F8FAFC] transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9 sm:text-lg">
            A
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-gradient-blue-rose sm:text-2xl">
            {PROFILE.logo}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[#00D4FF]/25 bg-[#0B0D14]/85 px-2 py-1.5 backdrop-blur-xl lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'font-bold text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#00D4FF]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="navbar-active-pill absolute inset-0 -z-10 rounded-full"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="navbar-hire-pill hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 sm:inline-flex"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00D4FF]" />
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#0B0D14] text-[#F8FAFC] transition hover:border-[#FF2E88] hover:text-[#FF2E88] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#00D4FF]/25 bg-[#06070B]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'border border-[#FF2E88]/60 bg-gradient-to-r from-[#00D4FF]/20 to-[#FF2E88]/20 font-semibold text-[#F8FAFC]'
                        : 'border border-white/10 bg-[#0B0D14] text-[#94A3B8] hover:text-[#00D4FF]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-[#FF2E88]" />}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
