import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from 'lucide-react';
import { CERTIFICATES, CERTIFICATE_CATEGORIES } from '../../data/portfolioData';
import TiltCard from './TiltCard';

export default function CertificatesModal({ isOpen, onClose }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [previewCert, setPreviewCert] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeCategory);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (previewCert) setPreviewCert(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, previewCert]);

  const navigateLightbox = (dir) => {
    if (!previewCert) return;
    const idx = filtered.findIndex((c) => c.id === previewCert.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filtered.length) % filtered.length;
    setPreviewCert(filtered[nextIdx]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-lg sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[#7C3AED]/50 shadow-[0_0_60px_rgba(124,58,237,0.35)]"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0A0F2C]/90 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#22D3EE]/45 bg-[#7C3AED]/20 text-[#22D3EE]">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Verified <span className="text-gradient-violet-cyan">Certificates</span>
                  </h2>
                  <p className="font-mono-code text-xs text-white/65">
                    {CERTIFICATES.length} Credentials • Web, Full Stack, Data &amp; Academic
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificates showcase"
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-white/80 transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#0A0F2C]/75 px-5 py-3 sm:px-7">
              {CERTIFICATE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-[#7C3AED] to-[#22D3EE] text-white shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                      : 'border border-white/10 bg-white/5 text-white/70 hover:border-[#22D3EE]/50 hover:text-[#22D3EE]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Scrollable Certificate Cards Grid */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((cert, idx) => (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="flex"
                  >
                    <TiltCard className="w-full" innerClassName="p-4 sm:p-5 flex flex-col justify-between">
                      <div>
                        {/* Preview Area */}
                        <div className="group relative h-44 w-full overflow-hidden rounded-2xl border border-[#7C3AED]/35 bg-[#0A0F2C]">
                          {cert.isPdf ? (
                            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#7C3AED]/25 via-[#0A0F2C] to-[#22D3EE]/20 p-4 text-center">
                              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#22D3EE]/50 bg-[#0A0F2C]/90 text-[#22D3EE]">
                                <FileText className="h-6 w-6" />
                              </div>
                              <div className="mt-2.5 font-display text-sm font-bold text-white">
                                IBM SkillsNetwork PDF
                              </div>
                              <div className="mt-1 font-mono-code text-[10px] text-[#22D3EE]">
                                WD0102EN • SLA Institute
                              </div>
                              <button
                                type="button"
                                onClick={() => setPreviewCert(cert)}
                                className="mt-3 inline-flex items-center gap-1 rounded-full border border-[#22D3EE]/50 bg-[#22D3EE]/15 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[#22D3EE]/30"
                              >
                                <Maximize2 className="h-3 w-3" />
                                Preview PDF
                              </button>
                            </div>
                          ) : (
                            <>
                              <img
                                src={cert.file}
                                loading="lazy"
                                alt={`${cert.title} certificate`}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <button
                                type="button"
                                onClick={() => setPreviewCert(cert)}
                                aria-label={`Enlarge ${cert.title}`}
                                className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                              >
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/60 bg-[#0A0F2C]/90 px-3.5 py-1.5 text-xs font-semibold text-white">
                                  <Maximize2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                                  View Certificate
                                </span>
                              </button>
                            </>
                          )}
                        </div>

                        {/* Metadata & Description */}
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-[#22D3EE]">
                            {cert.category}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-white/65">
                            <Calendar className="h-3 w-3 text-[#7C3AED]" />
                            {cert.date}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-base font-bold text-white sm:text-lg">
                          {cert.title}
                        </h3>
                        <p className="mt-0.5 font-mono-code text-[11px] text-[#22D3EE]">
                          {cert.issuer}
                        </p>

                        <p className="mt-2.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                          {cert.description}
                        </p>
                      </div>

                      <div className="mt-4 space-y-3 border-t border-white/10 pt-3">
                        <div className="flex flex-wrap gap-1.5">
                          {cert.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-[#7C3AED]/35 bg-[#0A0F2C]/85 px-2 py-0.5 font-mono-code text-[10px] text-white/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => setPreviewCert(cert)}
                            className="btn-outline-cyan inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                            <span>Inspect</span>
                          </button>

                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-primary-violet inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs"
                            >
                              <span>Verify</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Fullscreen Lightbox Inspection Overlay */}
          <AnimatePresence>
            {previewCert && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setPreviewCert(null)}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-3 backdrop-blur-xl sm:p-6"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#22D3EE]/50"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0A0F2C] px-5 py-3.5">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-bold text-white sm:text-lg">
                        {previewCert.title}
                      </h3>
                      <p className="truncate font-mono-code text-xs text-[#22D3EE]">
                        {previewCert.issuer} • {previewCert.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigateLightbox(-1)}
                        aria-label="Previous certificate"
                        className="rounded-xl border border-white/15 bg-white/5 p-2 text-white hover:border-[#22D3EE] hover:text-[#22D3EE]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateLightbox(1)}
                        aria-label="Next certificate"
                        className="rounded-xl border border-white/15 bg-white/5 p-2 text-white hover:border-[#22D3EE] hover:text-[#22D3EE]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewCert(null)}
                        aria-label="Close certificate preview"
                        className="rounded-xl border border-white/15 bg-white/5 p-2 text-white hover:border-[#7C3AED] hover:text-[#22D3EE]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 overflow-auto bg-[#06091A] p-4 sm:p-6">
                    {previewCert.isPdf ? (
                      <div className="space-y-4">
                        <iframe
                          title={previewCert.title}
                          src={`${previewCert.file}#view=FitH`}
                          className="h-[55vh] w-full rounded-2xl border border-[#7C3AED]/40 bg-white"
                        />
                        <div className="flex flex-wrap justify-center gap-3">
                          <a
                            href={previewCert.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline-cyan inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            Open Full PDF
                          </a>
                          {previewCert.verifyUrl && (
                            <a
                              href={previewCert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-primary-violet inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs"
                            >
                              <span>Verify on IBM SkillsNetwork</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    ) : (
                      <img
                        src={previewCert.file}
                        alt={previewCert.title}
                        className="mx-auto max-h-[60vh] w-auto rounded-2xl border border-[#7C3AED]/40 object-contain shadow-2xl"
                      />
                    )}
                    <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-white/80 sm:text-sm">
                      {previewCert.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
