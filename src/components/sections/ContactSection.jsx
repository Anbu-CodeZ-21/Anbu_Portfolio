import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useSceneCapabilities } from '../../utils/webgl';
import CanvasErrorBoundary from '../common/CanvasErrorBoundary';

const ContactObject3D = lazy(() => import('../three/ContactObject3D'));

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact3DFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-[#7C3AED]/35 bg-[#0A0F2C]/80 p-6 text-center">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[#22D3EE]/60 bg-gradient-to-br from-[#7C3AED]/25 via-[#0A0F2C] to-[#22D3EE]/20 shadow-[0_0_28px_rgba(34,211,238,0.35)]">
        <span className="font-display text-4xl font-bold text-white">A</span>
      </div>
      <div className="mt-3 font-mono-code text-xs text-[#22D3EE]">
        Anbu A • Mirror Cube Monogram
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const { webgl, isMobile, reducedMotion, ready } = useSceneCapabilities();

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ state: 'submitting', message: '' });
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `Portfolio Inquiry: ${form.subject.trim()}`,
          subject: form.subject.trim(),
          message: form.message.trim(),
          _captcha: 'false',
        }),
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === true || data.success === 'true');
      if (!ok) {
        throw new Error(data.message || 'Could not deliver via FormSubmit right now.');
      }
      setStatus({
        state: 'success',
        message: 'Message sent successfully! Thank you for reaching out.',
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        state: 'error',
        message: err?.message || `Unable to deliver automatically. Email me directly at ${PROFILE.email}.`,
      });
    }
  };

  const show3D = ready && webgl && !reducedMotion;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.26em] text-[#22D3EE]">
            GET IN TOUCH
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            Contact <span className="text-gradient-violet-cyan">Me</span>
          </h2>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Floating 3D Object + Direct Contact Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-card relative h-64 w-full overflow-hidden rounded-3xl sm:h-72">
              {show3D ? (
                <CanvasErrorBoundary fallback={<Contact3DFallback />}>
                  <Suspense fallback={<Contact3DFallback />}>
                    <ContactObject3D isMobile={isMobile} />
                  </Suspense>
                </CanvasErrorBoundary>
              ) : (
                <Contact3DFallback />
              )}
            </div>

            <div className="glass-card space-y-3 rounded-3xl p-5 sm:p-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-sm text-white/90 transition hover:text-[#22D3EE]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 text-sm text-white/90 transition hover:text-[#22D3EE]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span>{PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-white/80">
                <MapPin className="h-4 w-4 shrink-0 text-[#7C3AED]" />
                <span>{PROFILE.location}</span>
              </div>
              <div className="flex gap-3 pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-cyan inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-cyan inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Validated Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card flex h-full flex-col justify-between space-y-5 rounded-3xl p-6 sm:p-8"
            >
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block font-mono-code text-xs text-white/80">
                      Name
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#7C3AED]/40 bg-[#0A0F2C]/85 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#22D3EE]"
                    />
                    {errors.name && <p className="mt-1 text-xs text-[#22D3EE]">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block font-mono-code text-xs text-white/80">
                      Email
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#7C3AED]/40 bg-[#0A0F2C]/85 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#22D3EE]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#22D3EE]">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-subject" className="mb-1.5 block font-mono-code text-xs text-white/80">
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Opportunity or collaboration"
                    className="w-full rounded-xl border border-[#7C3AED]/40 bg-[#0A0F2C]/85 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#22D3EE]"
                  />
                  {errors.subject && <p className="mt-1 text-xs text-[#22D3EE]">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="c-message" className="mb-1.5 block font-mono-code text-xs text-white/80">
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    className="w-full resize-y rounded-xl border border-[#7C3AED]/40 bg-[#0A0F2C]/85 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#22D3EE]"
                  />
                  {errors.message && <p className="mt-1 text-xs text-[#22D3EE]">{errors.message}</p>}
                </div>
              </div>

              {status.state === 'success' && (
                <div className="flex items-center gap-2 rounded-xl border border-[#22D3EE]/45 bg-[#22D3EE]/15 p-3.5 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div className="flex flex-col gap-2 rounded-xl border border-[#7C3AED]/55 bg-[#7C3AED]/15 p-3.5 text-xs text-white">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      form.subject || 'Portfolio Contact'
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
                    )}`}
                    className="w-fit font-semibold text-[#22D3EE] underline"
                  >
                    Send using Email App instead
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status.state === 'submitting'}
                className="btn-primary-violet inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm disabled:opacity-60 sm:w-auto"
              >
                {status.state === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
