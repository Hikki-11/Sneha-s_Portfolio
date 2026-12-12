import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { ProjectVisual } from '../components/ProjectVisual';
import { ProjectSpecSections } from '../components/ProjectSpecSections';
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
      <article className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-20">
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
        <header className="pb-10 border-b border-zinc-200/80 space-y-5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs font-mono text-zinc-600">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E5E7EB]/90 border border-zinc-300/80 text-[#18181B] font-medium">
              {project.domainLabel ?? project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#0A0A0A] font-medium">
              {project.badgeLabel ?? project.statusLabel ?? project.status}
            </span>
            {project.metaSuffix && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#0A0A0A] font-medium">
                  {project.metaSuffix}
                </span>
              </>
            )}
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-tight leading-[1.06] text-[#0A0A0A] max-w-4xl">
            {project.name}
          </h1>

          <p className="font-mono text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed">
            {project.subtitle}
          </p>

          {(project.liveDemoUrl || !project.hideGithubButton) && (
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-300 bg-white text-[#0A0A0A] text-sm font-medium hover:border-[#0A0A0A] transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              )}
              {!project.hideGithubButton && (
                <SocialPlaceholderLink
                  label="View on GitHub"
                  url={project.githubUrl}
                  placeholderNote={project.githubPlaceholderLabel}
                  icon={<Github className="w-4 h-4" aria-hidden="true" />}
                  className="px-6 py-3 rounded-full bg-[#18181B] text-white text-sm font-medium hover:bg-[#0A0A0A] transition-colors"
                />
              )}
            </div>
          )}
        </header>

        {/* System Architecture Blueprint & Technical Specs */}
        <section className="mt-10 pb-14 border-b border-zinc-200/80 space-y-10">
          <ProjectSpecSections project={project} showActionButtons={false} />

          {/* Project Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl overflow-hidden border border-zinc-200/80 aspect-[16/9] max-h-[520px] w-full group"
          >
            <ProjectVisual project={project} className="w-full h-full" />
          </motion.div>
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
