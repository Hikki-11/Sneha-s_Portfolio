import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Download,
  Edit3,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { usePortfolioCustomization } from '../context/PortfolioMediaContext';
import { SocialPlaceholderLink } from '../components/SocialPlaceholderLink';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const { phoneNumber, setPhoneNumber } = usePortfolioCustomization();
  const [editingPhone, setEditingPhone] = useState(false);
  const [phoneDraft, setPhoneDraft] = useState(phoneNumber);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<{
    href: string;
    plainText: string;
  } | null>(null);

  const handleSavePhone = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = phoneDraft.trim();
    setPhoneNumber(trimmed || PROFILE.phonePlaceholder);
    setEditingPhone(false);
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
    if (!values.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = values.subject.trim();
    const bodyText = [
      'Hi Sneha,',
      '',
      values.message.trim(),
      '',
      '—',
      `From: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
    ].join('\n');

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;

    setPreparedMailto({
      href: mailtoHref,
      plainText: `To: ${PROFILE.email}\nSubject: ${subject}\n\n${bodyText}`,
    });

    const link = document.createElement('a');
    link.href = mailtoHref;
    link.click();
  };

  const handleCopyDraft = async () => {
    if (!preparedMailto) return;
    try {
      await navigator.clipboard.writeText(preparedMailto.plainText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 portfolio-gray-canvas py-14 sm:py-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Heading */}
        <header className="max-w-4xl space-y-5 pb-12 border-b border-zinc-200/80">
          <p className="text-xs font-mono text-zinc-500 tracking-wide">
            06 · Contact
          </p>
          <h2 className="text-[clamp(2.25rem,4.8vw,4.25rem)] font-semibold tracking-tight leading-[1.03] text-[#0A0A0A]">
            LET&apos;S BUILD SOMETHING GREAT TOGETHER.
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl">
            Open to software engineering internships, collaborative technical projects, hackathons, and conversations around Java, IoT, and AI/ML.
          </p>
        </header>

        {/* Main Contact Split */}
        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details, Editable Phone, Socials & Resume */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <div className="pb-5 border-b border-zinc-200/80 space-y-1">
                <p className="text-xs font-mono text-zinc-500">Name</p>
                <p className="text-xl font-semibold text-[#0A0A0A]">Sneha R.</p>
              </div>

              <div className="pb-5 border-b border-zinc-200/80 space-y-1">
                <p className="text-xs font-mono text-zinc-500">Location</p>
                <p className="inline-flex items-center gap-2 text-base text-[#0A0A0A]">
                  <MapPin className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                  <span>Madurai, Tamil Nadu, India.</span>
                </p>
              </div>

              <div className="pb-5 border-b border-zinc-200/80 space-y-2">
                <p className="text-xs font-mono text-zinc-500">Email</p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-base font-medium text-[#0A0A0A] hover:underline"
                  >
                    <Mail className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200 bg-white text-xs text-zinc-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Editable Phone Field */}
              <div className="pb-5 border-b border-zinc-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-mono text-zinc-500">
                    Phone (Editable Contact Field)
                  </p>
                  {!editingPhone && (
                    <button
                      type="button"
                      onClick={() => {
                        setPhoneDraft(phoneNumber);
                        setEditingPhone(true);
                      }}
                      className="inline-flex items-center gap-1 text-xs text-zinc-600 hover:text-[#0A0A0A] transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>

                {editingPhone ? (
                  <form onSubmit={handleSavePhone} className="flex items-center gap-2">
                    <input
                      type="tel"
                      value={phoneDraft}
                      onChange={(e) => setPhoneDraft(e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-label="Edit phone number"
                      className="flex-1 px-3.5 py-2 rounded-lg bg-white border border-zinc-300 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingPhone(false)}
                      className="px-3 py-2 text-xs text-zinc-600 hover:text-[#0A0A0A] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <p className="inline-flex items-center gap-2 text-base text-[#0A0A0A] tabular-nums">
                    <Phone className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                    <span>{phoneNumber}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0A] text-white text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Sneha</span>
                </a>

                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-300 bg-white text-[#0A0A0A] text-sm font-medium hover:border-[#0A0A0A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-zinc-700">
                <SocialPlaceholderLink
                  label="GitHub Profile"
                  url={PROFILE.githubUrl}
                  placeholderNote="Add your GitHub profile URL to PROFILE.githubUrl in src/data/portfolioData.ts."
                  icon={<Github className="w-4 h-4" aria-hidden="true" />}
                  className="hover:text-[#0A0A0A] font-medium"
                />
                <SocialPlaceholderLink
                  label="LinkedIn Profile"
                  url={PROFILE.linkedinUrl}
                  placeholderNote="Add your LinkedIn profile URL to PROFILE.linkedinUrl in src/data/portfolioData.ts."
                  icon={<Linkedin className="w-4 h-4" aria-hidden="true" />}
                  className="hover:text-[#0A0A0A] font-medium"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form with Honest Mailto Handoff */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-white border border-zinc-200/90 space-y-6"
          >
            <div className="space-y-1.5 pb-4 border-b border-zinc-100">
              <h3 className="text-2xl font-semibold tracking-tight text-[#0A0A0A]">
                Send a Message
              </h3>
              <p className="text-sm text-zinc-600">
                Submitting validates your details and prepares an email addressed directly to{' '}
                <span className="font-medium text-[#0A0A0A]">{PROFILE.email}</span>{' '}
                via your default mail client.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, name: e.target.value }));
                      if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full px-4 py-3 rounded-xl bg-zinc-50/70 border text-sm text-[#0A0A0A] focus:outline-none focus:bg-white transition-colors ${
                      errors.name
                        ? 'border-red-600'
                        : 'border-zinc-200 focus:border-[#0A0A0A]'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-3 rounded-xl bg-zinc-50/70 border text-sm text-[#0A0A0A] focus:outline-none focus:bg-white transition-colors ${
                      errors.email
                        ? 'border-red-600'
                        : 'border-zinc-200 focus:border-[#0A0A0A]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-zinc-700"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, subject: e.target.value }));
                    if (errors.subject)
                      setErrors((err) => ({ ...err, subject: undefined }));
                  }}
                  placeholder="Project collaboration, internship opportunity, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full px-4 py-3 rounded-xl bg-zinc-50/70 border text-sm text-[#0A0A0A] focus:outline-none focus:bg-white transition-colors ${
                    errors.subject
                      ? 'border-red-600'
                      : 'border-zinc-200 focus:border-[#0A0A0A]'
                  }`}
                />
                {errors.subject && (
                  <p className="text-xs text-red-700" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, message: e.target.value }));
                    if (errors.message)
                      setErrors((err) => ({ ...err, message: undefined }));
                  }}
                  placeholder="Share details about your project, timeline, or how we can work together..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-4 py-3 rounded-xl bg-zinc-50/70 border text-sm text-[#0A0A0A] focus:outline-none focus:bg-white transition-colors resize-y ${
                    errors.message
                      ? 'border-red-600'
                      : 'border-zinc-200 focus:border-[#0A0A0A]'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-red-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0A0A0A] text-white text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>

                <span className="text-xs text-zinc-500">
                  Direct mailto handoff · No backend required
                </span>
              </div>
            </form>

            {/* Honest Mailto Confirmation & Copy Fallback */}
            {preparedMailto && (
              <div
                role="status"
                className="p-5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-3"
              >
                <p className="text-sm font-medium text-[#0A0A0A]">
                  Email draft ready for your mail client
                </p>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Because this portfolio runs without a custom mail server, your message opens directly in your email app addressed to {PROFILE.email}. If your mail client did not launch automatically, use either option below.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={preparedMailto.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-medium hover:bg-zinc-800 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Launch Mail Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-300 bg-white text-xs font-medium text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Formatted Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
