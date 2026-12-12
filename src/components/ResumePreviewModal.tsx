import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  X,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  VERIFIED_EXPERIENCE,
} from '../data/portfolioData';
import {
  downloadVerifiedResumePdf,
  openVerifiedResumePdfInNewTab,
} from '../utils/resumePdfGenerator';

interface ResumePreviewModalProps {
  open: boolean;
  onClose: () => void;
}

function buildPlainTextResume(): string {
  const lines: string[] = [
    PROFILE.displayNameUpper,
    PROFILE.professionalTitle,
    'Java | Spring Boot | Python | TensorFlow | React | IoT',
    `Phone: ${PROFILE.phonePlaceholder} | Email: ${PROFILE.email} | LinkedIn: linkedin.com/in/sneha-r-tech | GitHub: github.com/sneha-cosmo`,
    `Location: ${PROFILE.location}`,
    '',
    'PROFILE SUMMARY',
    PROFILE.homeIntroduction,
    '',
    'EDUCATION',
    `${ABOUT_CONTENT.education.institution} (${ABOUT_CONTENT.education.period})`,
    `${ABOUT_CONTENT.education.degree} — CGPA: ${ABOUT_CONTENT.education.cgpa}`,
    '',
    'EXPERIENCE',
    'QixArc — Designer & Developer (Present)',
    'Designing and developing responsive web applications and digital interfaces with a focus on usability, performance, and scalable frontend engineering.',
    '',
    'PROJECTS',
    ...PROJECTS.flatMap((project) => [
      `${project.name} (${project.technologies.slice(0, 4).join(' · ')})`,
      ...project.highlights.slice(0, 3).map((h) => `• ${h}`),
      '',
    ]),
    'TECHNICAL SKILLS',
    ...SKILL_CATEGORIES.map((cat) => `${cat.title}: ${cat.skills.join(', ')}`),
    '',
    'WORKSHOPS & HACKATHON PARTICIPATION',
    ...VERIFIED_EXPERIENCE.map(
      (exp) =>
        `• ${exp.title} (${exp.durationOrFormat}, ${exp.organization}): ${exp.bullets.join(' ')}`
    ),
    '',
    'ACHIEVEMENTS',
    ...ACHIEVEMENTS.map((a) => `• ${a.title}: ${a.description}`),
    '',
    'CERTIFICATIONS',
    ...CERTIFICATIONS.map((c) => `• ${c.title} — ${c.issuer}`),
  ];

  return lines.join('\n');
}

export function ResumePreviewModal({
  open,
  onClose,
}: ResumePreviewModalProps) {
  const [copiedText, setCopiedText] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextResume());
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-filename"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[88vh] max-h-[860px] rounded-3xl bg-[#DCDFE6]/95 backdrop-blur-xl border border-white/75 shadow-[0_32px_90px_-16px_rgba(10,10,10,0.45)] flex flex-col overflow-hidden"
          >
            {/* Top Toolbar matching reference modal */}
            <div className="px-5 sm:px-7 py-4 border-b border-zinc-400/35 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="inline-flex items-center gap-2.5 text-sm font-mono font-semibold text-[#18181B] min-w-0">
                <FileText className="w-4 h-4 shrink-0 text-zinc-700" aria-hidden="true" />
                <span id="resume-modal-filename" className="truncate">
                  SNEHA_R_Resume.pdf
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    void openVerifiedResumePdfInNewTab(PROFILE.resumePath);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#18181B] hover:bg-[#0A0A0A] text-white text-xs sm:text-sm font-medium transition-colors shadow-xs cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open in New Tab</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    void downloadVerifiedResumePdf(
                      PROFILE.resumePath,
                      'SNEHA_R_Resume.pdf'
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 hover:bg-white border border-zinc-300/80 text-[#18181B] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyText}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 hover:bg-white border border-zinc-300/80 text-[#18181B] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-zinc-300/80 flex items-center justify-center text-[#18181B] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* White Scrollable Resume Document Sheet */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 pt-5 pb-2">
              <article className="bg-white rounded-2xl border border-zinc-200/90 shadow-sm px-6 sm:px-12 py-8 sm:py-11 text-[#18181B] space-y-7">
                {/* Centered Resume Header */}
                <header className="text-center pb-6 border-b border-zinc-200 space-y-2">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B]">
                    {PROFILE.displayNameUpper}
                  </h2>
                  <p className="text-base sm:text-lg font-semibold text-[#18181B]">
                    {PROFILE.professionalTitle}
                  </p>
                  <p className="text-xs sm:text-[13px] font-mono text-zinc-600">
                    Java &nbsp;|&nbsp; Spring Boot &nbsp;|&nbsp; Python &nbsp;|&nbsp; TensorFlow &nbsp;|&nbsp; React &nbsp;|&nbsp; IoT
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px] font-mono text-zinc-700">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                      <span>Phone: {PROFILE.phonePlaceholder}</span>
                    </span>
                    <span className="text-zinc-300 hidden sm:inline">|</span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-[#0A0A0A] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                      <span>Email: {PROFILE.email}</span>
                    </a>
                    <span className="text-zinc-300 hidden sm:inline">|</span>
                    <a
                      href={
                        PROFILE.linkedinUrl ||
                        'https://www.linkedin.com/in/sneha-r-tech'
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#0A0A0A] hover:underline"
                    >
                      <Linkedin className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                      <span>LinkedIn: linkedin.com/in/sneha-r-tech</span>
                    </a>
                    <span className="text-zinc-300 hidden sm:inline">|</span>
                    <a
                      href={PROFILE.githubUrl || 'https://github.com/sneha-cosmo'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#0A0A0A] hover:underline"
                    >
                      <Github className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                      <span>GitHub: github.com/sneha-cosmo</span>
                    </a>
                  </div>
                </header>

                {/* PROFILE SUMMARY */}
                <section className="space-y-3">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-zinc-700 pb-2 border-b border-zinc-200">
                    Profile Summary
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700">
                    {PROFILE.homeIntroduction}
                  </p>
                </section>

                {/* PROJECTS */}
                <section className="space-y-4">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-zinc-700 pb-2 border-b border-zinc-200">
                    Projects
                  </h3>
                  <div className="space-y-5">
                    {PROJECTS.map((project) => (
                      <div key={project.id} className="space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h4 className="text-base font-semibold text-[#18181B]">
                            {project.name}
                          </h4>
                          <span className="text-xs font-mono text-zinc-500">
                            {project.technologies.slice(0, 4).join(' · ')}
                          </span>
                        </div>
                        <ul className="space-y-1 pl-4 list-disc text-sm text-zinc-700 leading-relaxed marker:text-zinc-500">
                          {project.highlights.slice(0, 4).map((bullet, i) => (
                            <li key={i}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* EXPERIENCE */}
                <section className="space-y-3">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-zinc-700 pb-2 border-b border-zinc-200">
                    Experience
                  </h3>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-[#18181B]">
                        QixArc — Designer &amp; Developer
                      </h4>
                      <span className="text-xs font-mono text-zinc-500">
                        Present
                      </span>
                    </div>
                    <p className="text-sm text-zinc-700 leading-relaxed">
                      Designing and developing responsive web applications and digital interfaces with a focus on usability, performance, and scalable frontend engineering.
                    </p>
                  </div>
                </section>

                {/* EDUCATION */}
                <section className="space-y-3">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-zinc-700 pb-2 border-b border-zinc-200">
                    Education
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                    <div>
                      <p className="text-base font-semibold text-[#18181B]">
                        {ABOUT_CONTENT.education.institution}
                      </p>
                      <p className="text-sm text-zinc-700">
                        {ABOUT_CONTENT.education.degree}
                      </p>
                    </div>
                    <div className="sm:text-right text-xs sm:text-sm font-mono text-zinc-600 tabular-nums">
                      <p>{ABOUT_CONTENT.education.period}</p>
                      <p className="font-semibold text-[#18181B]">
                        CGPA: {ABOUT_CONTENT.education.cgpa}
                      </p>
                    </div>
                  </div>
                </section>

                {/* TECHNICAL SKILLS */}
                <section className="space-y-3">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-zinc-700 pb-2 border-b border-zinc-200">
                    Technical Skills
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm leading-relaxed">
                    {SKILL_CATEGORIES.map((cat) => (
                      <p key={cat.id} className="text-zinc-700">
                        <span className="font-semibold text-[#18181B]">
                          {cat.title}:{' '}
                        </span>
                        <span>{cat.skills.join(', ')}</span>
                      </p>
                    ))}
                  </div>
                </section>

                {/* WORKSHOPS & HACKATHON PARTICIPATION */}
                <section className="space-y-3">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-zinc-700 pb-2 border-b border-zinc-200">
                    Workshops &amp; Hackathon Participation
                  </h3>
                  <ul className="space-y-2 pl-4 list-disc text-sm text-zinc-700 leading-relaxed marker:text-zinc-500">
                    {VERIFIED_EXPERIENCE.map((item) => (
                      <li key={item.id}>
                        <span className="font-semibold text-[#18181B]">
                          {item.title}
                        </span>{' '}
                        <span className="text-zinc-500">
                          ({item.durationOrFormat}, {item.organization})
                        </span>
                        : {item.bullets.join(' ')}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* ACHIEVEMENTS & CERTIFICATIONS */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-zinc-700 pb-2 border-b border-zinc-200">
                      Achievements
                    </h3>
                    <ul className="space-y-1.5 pl-4 list-disc text-sm text-zinc-700 leading-relaxed marker:text-zinc-500">
                      {ACHIEVEMENTS.map((ach) => (
                        <li key={ach.id}>{ach.description}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-zinc-700 pb-2 border-b border-zinc-200">
                      Certifications
                    </h3>
                    <ul className="space-y-1.5 pl-4 list-disc text-sm text-zinc-700 leading-relaxed marker:text-zinc-500">
                      {CERTIFICATIONS.map((cert) => (
                        <li key={cert.id}>{cert.title}</li>
                      ))}
                    </ul>
                  </div>
                </section>
              </article>
            </div>

            {/* Bottom Modal Footer Bar */}
            <div className="px-5 sm:px-7 py-3.5 border-t border-zinc-400/35 flex items-center justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-white/90 hover:bg-white border border-zinc-300/80 text-sm font-medium text-[#18181B] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
