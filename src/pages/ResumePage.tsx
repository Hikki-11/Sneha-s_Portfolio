import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, Printer } from 'lucide-react';
import {
  ABOUT_CONTENT,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  VERIFIED_EXPERIENCE,
} from '../data/portfolioData';
import { usePortfolioCustomization } from '../context/PortfolioMediaContext';
import { PageTransition } from '../components/PageTransition';
import { downloadVerifiedResumePdf } from '../utils/resumePdfGenerator';

export function ResumePage() {
  const { phoneNumber } = usePortfolioCustomization();

  const handlePrint = () => {
    window.print();
  };

  const completedProjects = PROJECTS.filter((p) => p.status === 'Completed');
  const ongoingProjects = PROJECTS.filter((p) => p.status === 'Ongoing');

  return (
    <PageTransition>
      <div className="max-w-[1040px] mx-auto px-4 sm:px-8 pt-10 pb-16 print:p-0 print:max-w-none">
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8">
          <div className="space-y-1">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-[#0A0A0A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              Single-Page Resume
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 bg-white text-sm font-medium text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              type="button"
              onClick={() => {
                void downloadVerifiedResumePdf(
                  PROFILE.resumePath,
                  'SNEHA_R_Resume.pdf'
                );
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0A] text-white text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Crisp A4 Single-Page Resume Sheet */}
        <article className="resume-sheet bg-white border border-zinc-200 shadow-sm rounded-xl p-6 sm:p-10 md:p-12 text-[#0A0A0A] print:border-0 print:shadow-none print:rounded-none print:p-0">
          {/* Header Block */}
          <header className="pb-4 border-b-2 border-[#0A0A0A] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] leading-none">
                {PROFILE.displayNameUpper}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-zinc-700">
                {PROFILE.professionalTitle}
              </p>
            </div>

            <div className="text-xs text-zinc-600 sm:text-right space-y-0.5 leading-snug">
              <p>{PROFILE.location}</p>
              <p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[#0A0A0A] hover:underline font-medium"
                >
                  {PROFILE.email}
                </a>
                {phoneNumber && !phoneNumber.includes('[Add Phone Number]') && (
                  <>
                    <span className="mx-1.5 text-zinc-400">·</span>
                    <span className="tabular-nums">{phoneNumber}</span>
                  </>
                )}
              </p>
              <p className="text-zinc-500">
                {PROFILE.githubUrl ? (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#0A0A0A] hover:underline"
                  >
                    github.com/sneha-cosmo
                  </a>
                ) : (
                  'GitHub'
                )}{' '}
                ·{' '}
                {PROFILE.linkedinUrl ? (
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#0A0A0A] hover:underline"
                  >
                    linkedin.com/in/sneha-r-tech
                  </a>
                ) : (
                  'LinkedIn'
                )}
              </p>
            </div>
          </header>

          {/* Summary */}
          <section className="pt-3.5 pb-3 border-b border-zinc-200">
            <p className="text-[12.5px] leading-[1.5] text-zinc-700">
              {PROFILE.homeIntroduction}
            </p>
          </section>

          {/* Education */}
          <section className="pt-3.5 pb-3 border-b border-zinc-200">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A] mb-1.5">
              Education
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <p className="text-[13px] font-semibold text-[#0A0A0A]">
                  {ABOUT_CONTENT.education.institution}
                </p>
                <p className="text-[12.5px] text-zinc-700">
                  {ABOUT_CONTENT.education.degree}
                </p>
              </div>
              <div className="sm:text-right text-[12px] tabular-nums">
                <p className="font-medium text-zinc-700">
                  {ABOUT_CONTENT.education.period}
                </p>
                <p className="font-semibold text-[#0A0A0A]">
                  CGPA: {ABOUT_CONTENT.education.cgpa}
                </p>
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="pt-3.5 pb-3 border-b border-zinc-200">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A] mb-1.5">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[12px] leading-[1.45]">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id} className="text-zinc-700">
                  <span className="font-semibold text-[#0A0A0A]">
                    {cat.title}:{' '}
                  </span>
                  <span>{cat.skills.join(', ')}</span>
                </p>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="pt-3.5 pb-3 border-b border-zinc-200">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A] mb-2">
              Projects
            </h3>
            <div className="space-y-2">
              {completedProjects.map((project) => (
                <div key={project.id} className="text-[12px] leading-[1.42]">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#0A0A0A]">
                        {project.name}
                      </span>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[11px] text-zinc-600 underline hover:text-[#0A0A0A]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500">
                      {project.technologies.join(' · ')}
                    </span>
                  </div>
                  <p className="text-zinc-700 mt-0.5">{project.summary}</p>
                </div>
              ))}

              {/* Ongoing Builds Compact Row */}
              {ongoingProjects.length > 0 &&
                ongoingProjects.map((project) => (
                  <div key={project.id} className="pt-0.5 text-[12px] leading-[1.42]">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="font-semibold text-[#0A0A0A]">
                        In Progress — {project.name}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {project.technologies.join(' · ')}
                      </span>
                    </div>
                    <p className="text-zinc-700 mt-0.5">{project.summary}</p>
                  </div>
                ))}
            </div>
          </section>

          {/* Hackathons, Presentations & Workshops */}
          <section className="pt-3.5 pb-3 border-b border-zinc-200">
            <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A] mb-1.5">
              Hackathons, Presentations &amp; Workshops
            </h3>
            <ul className="space-y-1.5 text-[12px] leading-[1.42] text-zinc-700">
              {VERIFIED_EXPERIENCE.map((item) => (
                <li key={item.id} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-zinc-500 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-[#0A0A0A]">
                      {item.title}
                    </span>{' '}
                    <span className="text-zinc-500">
                      ({item.durationOrFormat}, {item.organization}):
                    </span>{' '}
                    {item.bullets.join(' ')}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Achievements & Certifications */}
          <section className="pt-3.5 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A] mb-1.5">
                Achievements
              </h3>
              <ul className="space-y-1 text-[12px] leading-[1.4] text-zinc-700">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.id} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-zinc-500 shrink-0" aria-hidden="true" />
                    <span>{ach.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A0A0A] mb-1.5">
                Certifications
              </h3>
              <ul className="space-y-1 text-[12px] leading-[1.4] text-zinc-700">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-zinc-500 shrink-0" aria-hidden="true" />
                    <span>{cert.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </div>
    </PageTransition>
  );
}
