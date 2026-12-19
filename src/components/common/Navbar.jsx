import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';

export default function Navbar({ onOpenCertificates }) {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const pos = window.scrollY + 150;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3 shadow-2xl shadow-black/40' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => scrollTo(e, 'home')}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#7C3AED]/60 bg-gradient-to-br from-[#7C3AED]/30 to-[#22D3EE]/20 font-display text-lg font-bold text-white shadow-[0_0_18px_rgba(124,58,237,0.4)]">
            A
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-gradient-violet-cyan sm:text-2xl">
            {PROFILE.brand}
          </span>
        </a>

        {/* Desktop Glass Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[#7C3AED]/30 bg-[#0A0F2C]/75 px-2 py-1.5 backdrop-blur-xl md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollTo(e, link.id)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active ? 'font-semibold text-white' : 'text-white/70 hover:text-[#22D3EE]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="glass-nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#22D3EE] shadow-[0_0_18px_rgba(34,211,238,0.4)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCertificates}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/20 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
          >
            <Award className="h-3.5 w-3.5 text-[#22D3EE]" />
            <span>Certificates</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => scrollTo(e, 'contact')}
            className="btn-outline-cyan hidden rounded-full px-4 py-2 text-xs md:inline-flex"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C3AED]/45 bg-[#0A0F2C]/90 text-white transition hover:border-[#22D3EE] hover:text-[#22D3EE] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#22D3EE]/20 bg-[#0A0F2C]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const active = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => scrollTo(e, link.id)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'border border-[#22D3EE]/60 bg-gradient-to-r from-[#7C3AED]/30 to-[#22D3EE]/20 text-white'
                        : 'border border-white/10 text-white/75 hover:text-[#22D3EE]'
                    }`}
                  >
                    {link.label}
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
