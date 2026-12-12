import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ResumePreviewModal } from '../components/ResumePreviewModal';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_onfmvc9';
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_w95dwk4';
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'b0K6ghpE_dSAVAtBD';

export function ContactPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, visible: false });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  useEffect(() => {
    if (submitStatus !== 'success') return;
    const timer = window.setTimeout(() => {
      setSubmitStatus('idle');
      setStatusMessage('');
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [submitStatus]);

  const phoneDisplay = PROFILE.phonePlaceholder;
  const githubHref = PROFILE.githubUrl || 'https://github.com/sneha-cosmo';
  const linkedinHref =
    PROFILE.linkedinUrl || 'https://www.linkedin.com/in/sneha-r-tech';

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, visible: true });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, visible: false }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitStatus === 'sending') return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const senderName = values.name.trim();
    const senderEmail = values.email.trim();
    const subjectLine = values.subject.trim() || 'Portfolio Inquiry';
    const messageBody = values.message.trim();

    setSubmitStatus('sending');
    setStatusMessage('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: senderName,
          from_name: senderName,
          user_name: senderName,
          email: senderEmail,
          from_email: senderEmail,
          user_email: senderEmail,
          reply_to: senderEmail,
          subject: subjectLine,
          title: subjectLine,
          message: messageBody,
          to_name: PROFILE.name,
          to_email: PROFILE.email,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      setSubmitStatus('success');
      setStatusMessage(
        'Your message has been sent successfully. Thank you for reaching out!'
      );
      setValues({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch {
      setSubmitStatus('error');
      setStatusMessage(
        `We couldn't deliver your message right now. Please try again or email ${PROFILE.email} directly.`
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden scroll-mt-16 portfolio-gray-canvas py-16 sm:py-24"
    >
      {/* Subtle Floating Ambient Gray Orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-zinc-400/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -24, 0], y: [0, 20, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-zinc-400/15 blur-3xl"
      />

      {/* Interactive Soft Ambient Spotlight following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.visible ? 1 : 0,
          background: `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 255, 255, 0.72), rgba(226, 229, 236, 0.25) 45%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        {/* Centered Editorial Header with Smooth Scroll Entrance */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="text-center max-w-2xl mx-auto space-y-4 pb-12 sm:pb-14"
        >
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-500">
            06 — Contact
          </p>
          <h2 className="text-[clamp(2.4rem,5vw,3.8rem)] font-semibold tracking-tight leading-[1.08] text-[#0A0A0A]">
            Let&apos;s Connect
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
            Available for Software Engineering internships, AI/ML opportunities,
            and technical collaborations.
          </p>
        </motion.header>

        {/* Two-Column Card Split with Staggered Slide-In & Hover Micro-Interactions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-start">
          {/* Left Column: Contact Info Cards Stack */}
          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            {/* Email Address Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-[#F8F9FB]/95 border border-white/95 px-5 py-4 sm:px-6 sm:py-5 shadow-[0_14px_36px_-14px_rgba(24,24,27,0.12),0_0_20px_-8px_rgba(113,113,122,0.12)] hover:shadow-[0_22px_46px_-14px_rgba(24,24,27,0.18)] flex items-center justify-between gap-4 hover:border-zinc-300/90 transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#E4E7EC] flex items-center justify-center text-[#18181B] shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-500">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block text-[15px] sm:text-base font-semibold text-[#0A0A0A] hover:underline truncate mt-0.5"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copiedEmail ? 'Copied!' : 'Copy email address'}
                className="w-10 h-10 rounded-xl bg-[#ECEEF2] hover:bg-[#E1E4EB] border border-zinc-200/80 flex items-center justify-center text-zinc-700 hover:text-[#0A0A0A] transition-colors cursor-pointer shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-[#0A0A0A]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </motion.button>
            </motion.div>

            {/* Phone Number Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-[#F8F9FB]/95 border border-white/95 px-5 py-4 sm:px-6 sm:py-5 shadow-[0_14px_36px_-14px_rgba(24,24,27,0.12),0_0_20px_-8px_rgba(113,113,122,0.12)] hover:shadow-[0_22px_46px_-14px_rgba(24,24,27,0.18)] flex items-center justify-between gap-4 hover:border-zinc-300/90 transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#E4E7EC] flex items-center justify-center text-[#18181B] shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-500">
                    Phone Number
                  </p>
                  <a
                    href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                    className="block text-[15px] sm:text-base font-semibold text-[#0A0A0A] hover:underline tabular-nums mt-0.5"
                  >
                    {phoneDisplay}
                  </a>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                title={copiedPhone ? 'Copied!' : 'Copy phone number'}
                className="w-10 h-10 rounded-xl bg-[#ECEEF2] hover:bg-[#E1E4EB] border border-zinc-200/80 flex items-center justify-center text-zinc-700 hover:text-[#0A0A0A] transition-colors cursor-pointer shrink-0"
              >
                {copiedPhone ? (
                  <Check className="w-4 h-4 text-[#0A0A0A]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </motion.button>
            </motion.div>

            {/* LinkedIn & GitHub Side-by-Side Cards */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <motion.a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-2xl bg-[#F8F9FB]/95 border border-white/95 px-4 py-4 shadow-[0_14px_36px_-14px_rgba(24,24,27,0.12),0_0_20px_-8px_rgba(113,113,122,0.12)] hover:shadow-[0_20px_42px_-14px_rgba(24,24,27,0.18)] flex items-center gap-3.5 hover:border-zinc-300/90 transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E4E7EC] group-hover:bg-[#18181B] group-hover:text-white flex items-center justify-center text-[#18181B] transition-colors shrink-0">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0A0A0A]">
                    LinkedIn
                  </p>
                  <p className="text-xs font-mono text-zinc-500 truncate mt-0.5">
                    /in/sneha-r-tech
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-2xl bg-[#F8F9FB]/95 border border-white/95 px-4 py-4 shadow-[0_14px_36px_-14px_rgba(24,24,27,0.12),0_0_20px_-8px_rgba(113,113,122,0.12)] hover:shadow-[0_20px_42px_-14px_rgba(24,24,27,0.18)] flex items-center gap-3.5 hover:border-zinc-300/90 transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E4E7EC] group-hover:bg-[#18181B] group-hover:text-white flex items-center justify-center text-[#18181B] transition-colors shrink-0">
                  <Github className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0A0A0A]">GitHub</p>
                  <p className="text-xs font-mono text-zinc-500 truncate mt-0.5">
                    @sneha-cosmo
                  </p>
                </div>
              </motion.a>
            </motion.div>

            {/* Curriculum Vitae Card -> Opens Frosted Resume Modal */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              className="rounded-2xl bg-[#F8F9FB]/95 border border-white/95 px-5 py-4 sm:px-6 sm:py-5 shadow-[0_14px_36px_-14px_rgba(24,24,27,0.12),0_0_20px_-8px_rgba(113,113,122,0.12)] hover:shadow-[0_22px_46px_-14px_rgba(24,24,27,0.18)] flex items-center justify-between gap-4 hover:border-zinc-300/90 transition-shadow duration-300"
            >
              <div className="min-w-0">
                <p className="text-[15px] sm:text-base font-semibold text-[#0A0A0A]">
                  Curriculum Vitae
                </p>
                <p className="text-xs font-mono text-zinc-500 mt-0.5">
                  View or download PDF resume
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#18181B] hover:bg-[#0A0A0A] text-white text-sm font-medium transition-colors shrink-0 shadow-sm cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: Clean Elevated EmailJS Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 rounded-3xl bg-[#F8F9FB]/95 border border-white/95 p-7 sm:p-9 shadow-[0_18px_50px_-14px_rgba(24,24,27,0.13),0_0_24px_-8px_rgba(113,113,122,0.12)] hover:shadow-[0_24px_60px_-16px_rgba(24,24,27,0.17)] transition-shadow duration-300 space-y-6"
          >
            <AnimatePresence mode="wait" initial={false}>
              {submitStatus === 'success' ? (
                <motion.div
                  key="message-delivered"
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -6 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  role="status"
                  className="rounded-2xl bg-[#DEE2E8]/90 border border-zinc-300/80 px-6 py-12 sm:py-16 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#1C1E21] flex items-center justify-center text-white mb-4 shadow-sm">
                    <Check className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#18181B]">
                    Message Delivered
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed">
                    Your message has been sent successfully! I&apos;ll get back
                    to you soon.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="space-y-6"
                >
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs sm:text-[13px] font-mono font-medium text-[#18181B]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="from_name"
                        type="text"
                        value={values.name}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, name: e.target.value }));
                          if (errors.name)
                            setErrors((err) => ({ ...err, name: undefined }));
                          if (submitStatus !== 'idle') setSubmitStatus('idle');
                        }}
                        placeholder="e.g. Alex Rivera"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full px-4 py-3 rounded-xl bg-[#DFE3EA]/75 border text-sm text-[#0A0A0A] placeholder:text-zinc-500 focus:outline-none focus:bg-white transition-colors ${
                          errors.name
                            ? 'border-red-600'
                            : 'border-zinc-300/80 focus:border-[#0A0A0A]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs sm:text-[13px] font-mono font-medium text-[#18181B]"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        name="from_email"
                        type="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, email: e.target.value }));
                          if (errors.email)
                            setErrors((err) => ({ ...err, email: undefined }));
                          if (submitStatus !== 'idle') setSubmitStatus('idle');
                        }}
                        placeholder="e.g. alex@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full px-4 py-3 rounded-xl bg-[#DFE3EA]/75 border text-sm text-[#0A0A0A] placeholder:text-zinc-500 focus:outline-none focus:bg-white transition-colors ${
                          errors.email
                            ? 'border-red-600'
                            : 'border-zinc-300/80 focus:border-[#0A0A0A]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs sm:text-[13px] font-mono font-medium text-[#18181B]"
                    >
                      Subject / Inquiry
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, subject: e.target.value }));
                        if (submitStatus !== 'idle') setSubmitStatus('idle');
                      }}
                      placeholder="e.g. Internship Opportunities or Project Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-[#DFE3EA]/75 border border-zinc-300/80 text-sm text-[#0A0A0A] placeholder:text-zinc-500 focus:outline-none focus:bg-white focus:border-[#0A0A0A] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs sm:text-[13px] font-mono font-medium text-[#18181B]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, message: e.target.value }));
                        if (errors.message)
                          setErrors((err) => ({ ...err, message: undefined }));
                        if (submitStatus !== 'idle') setSubmitStatus('idle');
                      }}
                      placeholder="Hello Sneha, I reviewed your portfolio..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#DFE3EA]/75 border text-sm text-[#0A0A0A] placeholder:text-zinc-500 focus:outline-none focus:bg-white transition-colors resize-y ${
                        errors.message
                          ? 'border-red-600'
                          : 'border-zinc-300/80 focus:border-[#0A0A0A]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitStatus === 'sending'}
                    whileHover={
                      submitStatus === 'sending' ? undefined : { scale: 1.01 }
                    }
                    whileTap={
                      submitStatus === 'sending' ? undefined : { scale: 0.985 }
                    }
                    className="w-full py-3.5 px-6 rounded-xl bg-[#18181B] hover:bg-[#0A0A0A] disabled:opacity-70 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                  >
                    {submitStatus === 'sending' ? (
                      <>
                        <Loader2
                          className="w-4 h-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="p-4 sm:p-5 rounded-xl bg-red-50/90 border border-red-300/80 flex items-start gap-3 text-red-950"
                  >
                    <AlertCircle
                      className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p className="text-sm font-semibold">
                        Could not send message
                      </p>
                      <p className="text-xs text-red-800 leading-relaxed">
                        {statusMessage}
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#18181B] underline hover:text-black"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Email {PROFILE.email} directly</span>
                      </a>
                    </div>
                  </motion.div>
                )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Frosted Glass Resume Preview Modal */}
      <ResumePreviewModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </section>
  );
}
