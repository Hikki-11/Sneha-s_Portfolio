import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { ProjectVisual } from '../components/ProjectVisual';
import { SocialPlaceholderLink } from '../components/SocialPlaceholderLink';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : null;

  if (!project) {
    return (
      <PageTransition>
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-24 space-y-6">
          <h1 className="text-3xl font-semibold text-[#0A0A0A]">
            Project not found
          </h1>
          <p className="text-zinc-600">
            The requested project could not be located in the portfolio catalog.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0A] text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Projects</span>
          </Link>
        </div>
      </PageTransition>
    );
  }

  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <PageTransition>
      <article className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14">
        {/* Back Breadcrumb */}
        <div className="pb-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-[#0A0A0A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* Project Editorial Header */}
        <header className="pb-12 border-b border-zinc-200/80 space-y-6">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-500">
            <span className="tabular-nums">Project {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                project.status === 'Ongoing'
                  ? 'text-[#0A0A0A] font-medium'
                  : 'text-zinc-500'
              }
            >
              {project.status}
            </span>
          </div>

          <h1 className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold tracking-tight leading-[1.04] text-[#0A0A0A] max-w-4xl">
            {project.name}
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-zinc-600 max-w-3xl">
            {project.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0A] text-white text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}

            <SocialPlaceholderLink
              label="GitHub Repository"
              url={project.githubUrl}
              placeholderNote={project.githubPlaceholderLabel}
              icon={<Github className="w-4 h-4" aria-hidden="true" />}
              className="px-6 py-3 rounded-full border border-zinc-300 bg-white text-sm font-medium text-[#0A0A0A] hover:border-[#0A0A0A]"
            />
          </div>
        </header>

        {/* Full-Width Hero Visual */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-2xl overflow-hidden border border-zinc-200/80 aspect-[16/9] max-h-[600px] w-full group"
        >
          <ProjectVisual project={project} className="w-full h-full" />
        </motion.div>

        {/* Detailed Breakdown */}
        <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-zinc-200/80">
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-2 pb-6 border-b border-zinc-200/70">
              <p className="text-xs font-mono text-zinc-500">Status</p>
              <p className="text-base font-medium text-[#0A0A0A]">
                {project.status}
              </p>
            </div>

            <div className="space-y-2 pb-6 border-b border-zinc-200/70">
              <p className="text-xs font-mono text-zinc-500">Domain</p>
              <p className="text-base font-medium text-[#0A0A0A]">
                {project.category}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono text-zinc-500">
                Technologies Used
              </p>
              <ul className="space-y-2 text-sm text-[#0A0A0A] font-medium">
                {project.technologies.map((tech) => (
                  <li key={tech} className="flex items-center gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-zinc-400"
                      aria-hidden="true"
                    />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-mono text-zinc-500">Overview</p>
              <p className="text-lg sm:text-xl text-[#0A0A0A] leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <p className="text-xs font-mono text-zinc-500">
                Key Implementation Details
              </p>
              <ul className="space-y-4">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 pb-4 border-b border-zinc-100 last:border-b-0 text-base text-zinc-700 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-zinc-400 mt-1 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="pt-10 grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group p-6 rounded-2xl border border-zinc-200/80 bg-white hover:border-[#0A0A0A] transition-colors space-y-2"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous Project</span>
            </span>
            <p className="text-lg font-semibold text-[#0A0A0A] group-hover:underline">
              {prevProject.name}
            </p>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group p-6 rounded-2xl border border-zinc-200/80 bg-white hover:border-[#0A0A0A] transition-colors space-y-2 sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 sm:justify-end">
              <span>Next Project</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <p className="text-lg font-semibold text-[#0A0A0A] group-hover:underline">
              {nextProject.name}
            </p>
          </Link>
        </nav>
      </article>
    </PageTransition>
  );
}
