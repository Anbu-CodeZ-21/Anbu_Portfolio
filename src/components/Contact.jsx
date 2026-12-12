import React, { useState } from 'react';
import {
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { TechIcon } from './TechIcons';
import TiltCard from './TiltCard';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedNotice) {
      setSubmittedNotice(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedNotice(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject.trim() || 'Portfolio Contact'
  )}&body=${encodeURIComponent(
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  )}`;

  const handleCopyMessage = async () => {
    const payload = `To: ${PROFILE.email}\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#00D4FF]">
            GET IN TOUCH
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Let&apos;s <span className="text-gradient-blue-rose">Connect</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <TiltCard innerClassName="p-6" tiltMax={3}>
              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                Direct Contact
              </h3>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Open to Full Stack Developer roles across React.js, C#, ASP.NET MVC, and SQL Server.
              </p>

              <div className="mt-5 space-y-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="contact-info-link group flex items-center gap-3.5 rounded-2xl p-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#00D4FF]/10 text-[#00D4FF]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Email
                    </div>
                    <div className="truncate text-sm font-semibold text-[#F8FAFC] group-hover:text-[#00D4FF]">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="contact-info-link group flex items-center gap-3.5 rounded-2xl p-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF2E88]/35 bg-[#FF2E88]/10 text-[#FF2E88]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Phone
                    </div>
                    <div className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#FF2E88]">
                      {PROFILE.phone}
                    </div>
                  </div>
                </a>

                <div className="contact-info-link flex items-center gap-3.5 rounded-2xl p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#00D4FF]/10 text-[#00D4FF]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-[#F8FAFC]">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-[#00D4FF]/20 pt-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon-blue inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <TechIcon id="github" className="h-4 w-4 text-[#00D4FF]" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon-blue inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  <TechIcon id="linkedin" className="h-4 w-4 text-[#FF2E88]" />
                  LinkedIn
                </a>
              </div>
            </TiltCard>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <TiltCard innerClassName="p-6" tiltMax={2}>
              <div className="mb-4 flex items-start gap-3 rounded-2xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 p-3 text-xs leading-relaxed text-[#94A3B8]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                <span>
                  <strong className="text-[#F8FAFC]">Frontend-Only Form:</strong> Sending emails directly requires connecting a backend API or email service (e.g., EmailJS or Formspree). Submitting validates your input and prepares it for your email app.
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#F8FAFC]/85"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="contact-input"
                    />
                    {errors.name && <p className="mt-1 text-xs text-[#FF2E88]">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#F8FAFC]/85"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="contact-input"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#FF2E88]">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#F8FAFC]/85"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Role inquiry or collaboration"
                    className="contact-input"
                  />
                  {errors.subject && <p className="mt-1 text-xs text-[#FF2E88]">{errors.subject}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono-code text-xs uppercase tracking-wider text-[#F8FAFC]/85"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="contact-input resize-y"
                  />
                  {errors.message && <p className="mt-1 text-xs text-[#FF2E88]">{errors.message}</p>}
                </div>

                {submittedNotice && (
                  <div className="rounded-2xl border border-[#00D4FF]/40 bg-[#00D4FF]/10 p-3.5 text-xs text-[#F8FAFC]">
                    <p className="font-semibold text-[#00D4FF]">
                      Message Prepared (No Backend Connected)
                    </p>
                    <p className="mt-1 text-[#94A3B8]">
                      Because this site is frontend-only, use one of these direct options to deliver your message:
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2.5">
                      <a
                        href={mailtoHref}
                        className="btn-neon-rose inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="btn-neon-blue inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#00D4FF]" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#FF2E88]" />
                            Copy Message
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-neon-rose inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-sm sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
