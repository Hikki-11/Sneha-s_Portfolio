import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from '../components/ProjectVisual';
import { SocialPlaceholderLink } from '../components/SocialPlaceholderLink';

type FilterOption =
  | 'All'
  | 'AI & ML'
  | 'IoT & Embedded'
  | 'Full-Stack & Java'
  | 'Ongoing';

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'AI & ML',
  'IoT & Embedded',
  'Full-Stack & Java',
  'Ongoing',
];

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects: ProjectItem[] = PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Ongoing') return project.status === 'Ongoing';
    return project.category === activeFilter;
  });

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const navigateModalProject = (direction: -1 | 1) => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (idx < 0) return;
    const nextIdx = (idx + direction + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 portfolio-gray-canvas border-b border-zinc-300/70 py-10 sm:py-14"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Centered Header & Individual Pill Filter Row */}
        <header className="text-center max-w-3xl mx-auto space-y-5 pb-9">
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-zinc-500 tracking-wide">
              03 · Project Showcase · {PROJECTS.length} Works
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-tight leading-[1.12] text-[#0A0A0A]">
              Selected software, IoT, and AI engineering builds.
            </h2>
          </div>

          {/* Centered Pill Filter Controls matching reference */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`px-4 py-1.5 rounded-full font-mono text-xs sm:text-[13px] font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] shadow-sm'
                      : 'bg-[#E5E7EB]/80 text-zinc-700 border-zinc-300/80 hover:border-zinc-400 hover:bg-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </header>

        {/* Responsive 3-Column Portrait-Proportioned Tall Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {filteredProjects.map((project, idx) => {
            const visibleTechs = project.technologies.slice(0, 4);
            const remainingCount =
              project.technologies.length - visibleTechs.length;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col h-full bg-white rounded-[24px] p-5 border border-zinc-200/90 shadow-[0_8px_32px_rgba(24,24,27,0.08)] hover:border-zinc-400/90 hover:shadow-[0_14px_40px_rgba(24,24,27,0.14)] hover:-translate-y-1 transition-all duration-300"
              >
                {/* Inset Rounded Visual Frame with Status & Category Overlays */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View full details for ${project.name}`}
                  className="relative block h-[205px] sm:h-[215px] w-full rounded-2xl overflow-hidden border border-zinc-200/70 text-left cursor-pointer shrink-0"
                >
                  <ProjectVisual project={project} className="w-full h-full" />

                  {/* Top-left Status Badge */}
                  <span
                    className={`absolute top-3 left-3 z-10 inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium shadow-sm backdrop-blur-md ${
                      project.status === 'Ongoing'
                        ? 'bg-[#0A0A0A]/90 text-white border border-white/15'
                        : 'bg-white/95 text-[#0A0A0A] border border-zinc-200/80'
                    }`}
                  >
                    {project.status}
                  </span>

                  {/* Bottom-right Domain Category Badge */}
                  <span className="absolute bottom-3 right-3 z-10 inline-flex items-center px-3 py-1 rounded-full bg-white/95 text-[#0A0A0A] border border-zinc-200/80 font-mono text-[11px] font-medium shadow-sm backdrop-blur-md">
                    {project.category}
                  </span>
                </button>

                {/* Tall Card Body */}
                <div className="pt-5 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-[1.3rem] font-semibold tracking-tight text-[#0A0A0A] leading-snug">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="hover:underline text-left cursor-pointer"
                      >
                        {project.name}
                      </button>
                    </h3>

                    <p className="font-mono text-xs font-medium text-zinc-700 leading-relaxed">
                      {project.subtitle}
                    </p>

                    <p className="text-sm text-zinc-600 leading-[1.65] line-clamp-3">
                      {project.summary}
                    </p>

                    {/* Individual Tech Pills */}
                    <div className="pt-1 flex flex-wrap items-center gap-1.5">
                      {visibleTechs.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F4F5F7] border border-zinc-200/90 font-mono text-[11px] text-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                      {remainingCount > 0 && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F4F5F7] border border-zinc-200/90 font-mono text-[11px] text-zinc-600 tabular-nums">
                          +{remainingCount}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom Full-Width Black CTA + Secondary Links */}
                  <div className="pt-4 border-t border-zinc-100 space-y-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#18181B] text-white text-xs sm:text-sm font-medium hover:bg-[#0A0A0A] transition-colors cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <div className="flex items-center justify-between gap-3 px-1 text-xs">
                      <SocialPlaceholderLink
                        label="GitHub"
                        url={project.githubUrl}
                        placeholderNote={project.githubPlaceholderLabel}
                        icon={<Github className="w-3.5 h-3.5" aria-hidden="true" />}
                        className="text-zinc-600 hover:text-[#0A0A0A] font-medium"
                      />

                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A] hover:underline whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                          #{project.index}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Expandable Editorial Project Detail Modal (preserves scroll position) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 sm:px-8 py-4 border-b border-zinc-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <span className="tabular-nums">Project {selectedProject.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0A0A0A] font-medium">
                    {selectedProject.status}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-[#0A0A0A] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-8">
                <div className="space-y-3">
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0A]"
                  >
                    {selectedProject.name}
                  </h3>
                  <p className="font-mono text-sm sm:text-base text-zinc-600">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <div className="rounded-xl overflow-hidden border border-zinc-200 aspect-[16/9] w-full group">
                  <ProjectVisual project={selectedProject} className="w-full h-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-4 space-y-5">
                    <div>
                      <p className="text-xs font-mono text-zinc-500 mb-2">
                        Technologies Used
                      </p>
                      <ul className="space-y-1.5 text-sm font-medium text-[#0A0A0A]">
                        {selectedProject.technologies.map((tech) => (
                          <li key={tech} className="flex items-center gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-zinc-400"
                              aria-hidden="true"
                            />
                            <span>{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-3 pt-2">
                      {selectedProject.liveDemoUrl && (
                        <a
                          href={selectedProject.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0A] text-white text-xs sm:text-sm font-medium hover:bg-zinc-800 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          <span>Open Live Demo</span>
                        </a>
                      )}
                      <SocialPlaceholderLink
                        label="GitHub Repository"
                        url={selectedProject.githubUrl}
                        placeholderNote={selectedProject.githubPlaceholderLabel}
                        icon={<Github className="w-4 h-4" aria-hidden="true" />}
                        className="justify-center px-5 py-2.5 rounded-full border border-zinc-300 bg-white text-xs sm:text-sm font-medium text-[#0A0A0A] hover:border-[#0A0A0A]"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-8 space-y-5">
                    <div className="space-y-2">
                      <p className="text-xs font-mono text-zinc-500">Overview</p>
                      <p className="text-base text-[#0A0A0A] leading-relaxed">
                        {selectedProject.summary}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-mono text-zinc-500">
                        Key Highlights
                      </p>
                      <ul className="space-y-2.5">
                        {selectedProject.highlights.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm sm:text-[15px] text-zinc-700 leading-relaxed"
                          >
                            <span className="font-mono text-xs text-zinc-400 mt-1 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Previous / Next Modal Controls */}
                <div className="pt-6 border-t border-zinc-200 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => navigateModalProject(-1)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-600 hover:text-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous Project</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModalProject(1)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-600 hover:text-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    <span>Next Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
