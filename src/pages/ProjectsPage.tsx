import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Award, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from '../components/ProjectVisual';
import { ProjectSpecSections } from '../components/ProjectSpecSections';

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
    if (
      activeFilter === 'IoT & Embedded' &&
      project.domainLabel?.includes('IoT')
    ) {
      return true;
    }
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
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto space-y-5 pb-9"
        >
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
                  className={`px-4 py-1.5 rounded-full font-mono text-xs sm:text-[13px] font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer border ${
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
        </motion.header>

        {/* Responsive 3-Column Portrait-Proportioned Tall Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {filteredProjects.map((project, idx) => {
            const visibleTechs = project.technologies.slice(0, 4);
            const remainingCount =
              project.technologies.length - visibleTechs.length;
            const topBadgeText =
              project.badgeLabel ?? project.statusLabel ?? project.status;
            const isDarkTopBadge =
              Boolean(project.badgeLabel) || project.status === 'Ongoing';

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
                  aria-label={`View specs and architecture for ${project.name}`}
                  className="relative block h-[205px] sm:h-[215px] w-full rounded-2xl overflow-hidden border border-zinc-200/70 text-left cursor-pointer shrink-0"
                >
                  <ProjectVisual project={project} className="w-full h-full" />

                  {/* Top-left Status / Recognition Badge */}
                  <span
                    className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium shadow-sm backdrop-blur-md ${
                      isDarkTopBadge
                        ? 'bg-[#18181B]/90 text-white border border-white/15'
                        : 'bg-white/95 text-[#0A0A0A] border border-zinc-200/80'
                    }`}
                  >
                    {project.badgeLabel && (
                      <Award className="w-3 h-3" aria-hidden="true" />
                    )}
                    <span>{topBadgeText}</span>
                  </span>

                  {/* Bottom-right Domain Category Badge */}
                  <span className="absolute bottom-3 right-3 z-10 inline-flex items-center px-3 py-1 rounded-full bg-white/95 text-[#0A0A0A] border border-zinc-200/80 font-mono text-[11px] font-medium shadow-sm backdrop-blur-md">
                    {project.domainLabel ?? project.category}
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

                  {/* Bottom Full-Width Black CTA */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="group/btn w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#18181B] text-white text-xs sm:text-sm font-medium hover:bg-[#0A0A0A] active:scale-[0.985] transition-all duration-200 cursor-pointer"
                    >
                      <span>View Specs &amp; Arch</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Expandable System Architecture & Specs Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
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
              className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F8F9FB] rounded-2xl border border-zinc-200 shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-20 bg-[#F8F9FB]/95 backdrop-blur-md px-5 sm:px-8 py-4 border-b border-zinc-200/90 flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-zinc-600">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E5E7EB]/90 border border-zinc-300/80 text-[#18181B] font-medium">
                    {selectedProject.domainLabel ?? selectedProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#0A0A0A] font-medium">
                    {selectedProject.badgeLabel ??
                      selectedProject.statusLabel ??
                      selectedProject.status}
                  </span>
                  {selectedProject.metaSuffix && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0A0A0A] font-medium">
                        {selectedProject.metaSuffix}
                      </span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-full bg-zinc-200/80 hover:bg-zinc-300/80 flex items-center justify-center text-[#0A0A0A] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-8 space-y-7">
                <div className="space-y-2.5">
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-[2.15rem] font-semibold tracking-tight leading-[1.12] text-[#0A0A0A]"
                  >
                    {selectedProject.name}
                  </h3>
                  <p className="font-mono text-sm sm:text-[15px] text-zinc-600 leading-relaxed max-w-3xl">
                    {selectedProject.subtitle}
                  </p>
                </div>

                {/* System Architecture Blueprint + Key Features + Problem/Solution + Outcomes */}
                <ProjectSpecSections project={selectedProject} />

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
