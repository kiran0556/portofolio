import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { EASE_EDITORIAL } from './MotionPrimitives';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xljnvvbz';

const FLOATING_DOTS = [
  { x: '8%', y: '18%', size: 6, duration: 9, delay: 0 },
  { x: '24%', y: '78%', size: 5, duration: 11, delay: 1.2 },
  { x: '42%', y: '14%', size: 4, duration: 10, delay: 0.6 },
  { x: '68%', y: '86%', size: 6, duration: 12, delay: 1.8 },
  { x: '88%', y: '22%', size: 5, duration: 8.5, delay: 0.4 },
  { x: '93%', y: '66%', size: 4, duration: 13, delay: 2.1 },
];

export default function Contact({ onToast }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    _gotcha: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [copiedKey, setCopiedKey] = useState('');
  const submittingRef = useRef(false);

  const handleCopy = async (value, key, label) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onToast(`${label} copied to clipboard`);
      window.setTimeout(() => setCopiedKey(''), 2200);
    } catch {
      onToast(`Unable to copy ${label.toLowerCase()}`);
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || status === 'sending') return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Honeypot spam check: silently ignore automated bot submissions
    if (form._gotcha.trim() !== '') {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '', _gotcha: '' });
      return;
    }

    submittingRef.current = true;
    setStatus('sending');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _replyto: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          _gotcha: form._gotcha,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '', _gotcha: '' });
      onToast?.(
        "Thank you! Your message has been sent successfully. I'll get back to you soon."
      );
    } catch {
      setStatus('error');
      onToast?.(
        'Something went wrong while sending your message. Please try again.'
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === 'sent' || status === 'error') setStatus('idle');
  };

  return (
    <section
      id="contact"
      className="relative flex-1 w-full py-8 sm:py-10 bg-navy text-cream overflow-hidden flex items-center"
    >
      {/* Animated Abstract Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        {/* Soft drifting gradient washes */}
        <motion.div
          animate={{ x: [0, 42, -18, 0], y: [0, -28, 22, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-orangebrand/[0.16] blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -36, 20, 0], y: [0, 30, -20, 0], scale: [1, 0.94, 1.06, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -right-24 w-[32rem] h-[32rem] rounded-full bg-orangebrand-muted/[0.14] blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-cream/[0.04] blur-3xl"
        />

        {/* Subtle architectural grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(248,245,238,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(248,245,238,0.08) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
          }}
        />

        {/* Gentle rotating abstract outline ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="hidden lg:block absolute -top-20 right-[12%] w-72 h-72 rounded-full border border-dashed border-orangebrand/20"
        />

        {/* Floating delicate particles */}
        {FLOATING_DOTS.map((dot, idx) => (
          <motion.span
            key={idx}
            initial={{ y: 0, opacity: 0.25 }}
            animate={{ y: [-14, 14, -14], opacity: [0.2, 0.65, 0.2] }}
            transition={{
              duration: dot.duration,
              delay: dot.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: dot.x,
              top: dot.y,
              width: dot.size,
              height: dot.size,
            }}
            className="absolute rounded-full bg-orangebrand-muted"
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Introduction & Interactive Contact Details */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orangebrand/15 border border-orangebrand/35 font-mono text-[10.5px] uppercase tracking-[0.18em] text-orangebrand font-semibold mb-4"
            >
              <Sparkles className="w-3 h-3" />
              <span>Contact</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: EASE_EDITORIAL }}
              className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.08] tracking-tight text-cream"
            >
              Let&apos;s Build Something{' '}
              <span className="font-editorial italic font-medium text-orangebrand">
                Great Together.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_EDITORIAL }}
              className="mt-4 text-[14.5px] sm:text-[15.5px] text-cream/75 leading-relaxed max-w-md"
            >
              I&apos;m always interested in discussing new opportunities, creative ideas, and
              meaningful projects. Have something in mind? Let&apos;s connect and make it happen.
            </motion.p>

            {/* Contact Info Tiles */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_EDITORIAL }}
              className="mt-6 space-y-2.5"
            >
              {/* Email */}
              <div className="group flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-cream/[0.06] border border-cream/12 hover:border-orangebrand/60 transition-colors">
                <a
                  href={PERSONAL_INFO.emailHref}
                  className="flex items-center gap-3 min-w-0 flex-1"
                >
                  <span className="w-9 h-9 rounded-lg bg-orangebrand/15 text-orangebrand flex items-center justify-center shrink-0 group-hover:bg-orangebrand group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[9.5px] uppercase tracking-wider text-cream/55">
                      Email Address
                    </div>
                    <div className="text-sm font-medium text-cream truncate">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email', 'Email')}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-md text-cream/60 hover:text-orangebrand hover:bg-cream/10 transition-colors shrink-0"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-orangebrand" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Animated "Ready to Connect" Orbit Visual replacing Location / Social cards */}
              <div
                aria-hidden="true"
                className="relative mt-4 h-36 sm:h-40 rounded-2xl bg-cream/[0.03] border border-cream/10 overflow-hidden flex items-center justify-center"
              >
                {/* Expanding soft signal waves */}
                {[0, 0.9, 1.8].map((delay) => (
                  <motion.span
                    key={delay}
                    initial={{ scale: 0.35, opacity: 0.55 }}
                    animate={{ scale: 2.1, opacity: 0 }}
                    transition={{ duration: 3.4, delay, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute w-24 h-24 rounded-full border border-orangebrand/45"
                  />
                ))}

                {/* Orbiting dashed ring with glowing dot */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-28 h-28 rounded-full border border-dashed border-cream/25"
                >
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-orangebrand shadow-[0_0_12px_rgba(242,107,56,0.9)]" />
                </motion.div>

                {/* Reverse-orbiting subtle ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-40 h-40 rounded-full border border-orangebrand-muted/20"
                >
                  <span className="absolute bottom-1 right-4 w-2 h-2 rounded-full bg-orangebrand-muted" />
                </motion.div>

                {/* Center minimal indicator */}
                <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy border border-orangebrand/40 shadow-lg">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orangebrand opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orangebrand" />
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-cream/90">
                    Open to Connect
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Soft White Animated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.52, delay: 0.14, ease: EASE_EDITORIAL }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-softwhite text-navy rounded-2xl p-6 sm:p-8 shadow-editorial border-t-[4px] border-t-orangebrand"
            >
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-navy/10">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy">
                    Send a Message
                  </h3>
                  <p className="text-xs text-slatebrand mt-0.5">
                    Send a direct message — I&apos;ll reply to your email soon.
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-orangebrand-tint text-orangebrand flex items-center justify-center shrink-0">
                  <Send className="w-4 h-4" />
                </span>
              </div>

              {/* Honeypot field for Formspree spam protection */}
              <input
                type="text"
                name="_gotcha"
                value={form._gotcha}
                onChange={handleChange('_gotcha')}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-navy mb-1.5">
                    Full Name <span className="text-orangebrand">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    disabled={status === 'sending'}
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your full name"
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-cream border text-sm text-navy placeholder:text-slatebrand/60 focus:outline-none focus:border-orangebrand focus:ring-2 focus:ring-orangebrand/15 transition-all disabled:opacity-60 ${
                      errors.name ? 'border-orangebrand' : 'border-navy/15'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-orangebrand">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-navy mb-1.5">
                    Email Address <span className="text-orangebrand">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    disabled={status === 'sending'}
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-cream border text-sm text-navy placeholder:text-slatebrand/60 focus:outline-none focus:border-orangebrand focus:ring-2 focus:ring-orangebrand/15 transition-all disabled:opacity-60 ${
                      errors.email ? 'border-orangebrand' : 'border-navy/15'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-orangebrand">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-navy mb-1.5">
                  Subject <span className="text-orangebrand">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  disabled={status === 'sending'}
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Opportunity / Project idea / Collaboration"
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-cream border text-sm text-navy placeholder:text-slatebrand/60 focus:outline-none focus:border-orangebrand focus:ring-2 focus:ring-orangebrand/15 transition-all disabled:opacity-60 ${
                    errors.subject ? 'border-orangebrand' : 'border-navy/15'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-orangebrand">{errors.subject}</p>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-navy mb-1.5">
                  Message <span className="text-orangebrand">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  disabled={status === 'sending'}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Share a quick note about your idea or role…"
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-cream border text-sm text-navy placeholder:text-slatebrand/60 focus:outline-none focus:border-orangebrand focus:ring-2 focus:ring-orangebrand/15 transition-all resize-y disabled:opacity-60 ${
                    errors.message ? 'border-orangebrand' : 'border-navy/15'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-orangebrand">{errors.message}</p>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={status === 'sending' ? undefined : { scale: 1.02 }}
                    whileTap={status === 'sending' ? undefined : { scale: 0.98 }}
                    className="group inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-orangebrand text-softwhite text-sm font-semibold hover:bg-navy transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message…</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </div>

                <AnimatePresence mode="wait">
                  {status === 'sent' && (
                    <motion.div
                      key="contact-sent"
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-[13px] font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        Thank you! Your message has been sent successfully. I&apos;ll get back to
                        you soon.
                      </span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      key="contact-error"
                      role="alert"
                      aria-live="assertive"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-[13px] font-medium"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>
                        Something went wrong while sending your message. Please try again.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
