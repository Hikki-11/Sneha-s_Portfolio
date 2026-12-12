import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SystemArchitectureBlueprint } from './SystemArchitectureBlueprint';
import { SocialPlaceholderLink } from './SocialPlaceholderLink';

interface ProjectSpecSectionsProps {
  project: ProjectItem;
  showActionButtons?: boolean;
}

export function ProjectSpecSections({
  project,
  showActionButtons = true,
}: ProjectSpecSectionsProps) {
  return (
    <div className="space-y-8">
      {/* Optional Project Overview Card */}
      {project.projectOverview && (
        <section className="rounded-[20px] bg-[#E3E7EC]/80 border border-zinc-300/90 p-5 sm:p-6 space-y-2.5">
          <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#18181B]">
            PROJECT OVERVIEW
          </h4>
          <p className="text-sm text-[#1F242D] leading-[1.7]">
            {project.projectOverview}
          </p>
        </section>
      )}

      {/* System Architecture Blueprint */}
      <SystemArchitectureBlueprint architecture={project.architecture} />

      {/* Optional Models Trained Section */}
      {project.trainedModels && project.trainedModels.length > 0 && (
        <section className="space-y-3.5">
          <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#18181B]">
            MODELS TRAINED
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.trainedModels.map((model, idx) => (
              <div
                key={model.name}
                className="rounded-[20px] bg-[#E3E7EC]/80 border border-zinc-300/90 p-5 sm:p-6 space-y-3.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#0A0A0A] text-white font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <h5 className="text-base font-semibold text-[#0A0A0A] leading-snug">
                      {model.name}
                    </h5>
                  </div>
                  <Cpu
                    className="w-4 h-4 text-zinc-600 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </div>

                <dl className="space-y-2 text-sm text-[#1F242D]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 shrink-0 sm:w-24">
                      Purpose
                    </dt>
                    <dd className="font-medium text-[#0A0A0A]">
                      {model.purpose}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 shrink-0 sm:w-24">
                      Dataset
                    </dt>
                    <dd>{model.dataset}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 shrink-0 sm:w-24">
                      Framework
                    </dt>
                    <dd>{model.framework}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 shrink-0 sm:w-24">
                      Deployment
                    </dt>
                    <dd>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-zinc-300/80 font-mono text-[11px] font-medium text-[#0A0A0A]">
                        {model.deployment}
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Role-Based Access Management & Permissions */}
      {project.rbacRoles && project.rbacRoles.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#18181B]">
              ROLE-BASED ACCESS MANAGEMENT &amp; PERMISSIONS
            </h4>
            {project.rbacBadge && (
              <span className="inline-flex items-center px-3 py-1 rounded-md bg-white border border-zinc-200/90 font-mono text-[11px] text-zinc-700 shadow-2xs">
                {project.rbacBadge}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {project.rbacRoles.map((item) => (
              <div
                key={item.role}
                className="rounded-[20px] bg-[#E3E7EC]/80 border border-zinc-300/90 p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h5 className="text-base font-semibold text-[#0A0A0A] leading-snug">
                    {item.role}
                  </h5>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white border border-zinc-200/90 font-mono text-[10px] font-medium text-[#18181B] shrink-0">
                    {item.badge}
                  </span>
                </div>
                <p className="text-sm text-[#1F242D] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Core Modules & Features (A-F Grid) */}
      {project.coreModules && project.coreModules.length > 0 && (
        <section className="space-y-3.5">
          <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#18181B]">
            CORE MODULES &amp; FEATURES
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.coreModules.map((mod) => (
              <div
                key={mod.code}
                className="rounded-[20px] bg-[#E3E7EC]/80 border border-zinc-300/90 p-5 sm:p-6 space-y-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-md bg-[#0A0A0A] text-white font-mono text-xs font-semibold flex items-center justify-center shrink-0">
                    {mod.code}
                  </span>
                  <h5 className="text-[15px] font-semibold text-[#0A0A0A] leading-snug">
                    {mod.title}
                  </h5>
                </div>
                <ul className="space-y-2">
                  {mod.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#1F242D] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Advanced Features & Integrations */}
      {project.advancedIntegrations &&
        project.advancedIntegrations.length > 0 && (
          <section className="space-y-3.5">
            <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#18181B]">
              ADVANCED FEATURES &amp; INTEGRATIONS
            </h4>
            <div className="space-y-4">
              {project.advancedIntegrations.map((integration) => (
                <div
                  key={integration.title}
                  className="rounded-[20px] bg-[#E3E7EC]/80 border border-zinc-300/90 p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="text-[15px] font-semibold text-[#0A0A0A]">
                      {integration.title}
                    </h5>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-zinc-200/90 font-mono text-[11px] font-medium text-[#18181B]">
                      {integration.badge}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {integration.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#1F242D] leading-relaxed"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

      {/* Optional Current Technical Limitations */}
      {project.technicalLimitations &&
        project.technicalLimitations.length > 0 && (
          <section className="rounded-[20px] bg-[#ECEFF3]/90 border border-zinc-300/90 p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center gap-2 text-[#18181B]">
              <AlertTriangle
                className="w-4 h-4 text-[#0A0A0A] shrink-0"
                aria-hidden="true"
              />
              <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em]">
                CURRENT TECHNICAL LIMITATIONS (ACTIVE DEVELOPMENT)
              </h4>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
              {project.technicalLimitations.map((limitation, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#1F242D] leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{limitation}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

      {/* Key System Features */}
      {project.keyFeatures.length > 0 && (
        <section className="space-y-3.5">
          <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#18181B]">
            KEY SYSTEM FEATURES
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {project.keyFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="rounded-[18px] bg-[#E3E7EC]/80 border border-zinc-300/90 px-4 sm:px-5 py-3.5 flex items-start gap-2.5 text-sm text-[#18181B] leading-relaxed"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] mt-2 shrink-0"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Problem Statement & Solution Architecture */}
      {project.problemStatement && project.solutionArchitecture && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[20px] bg-[#E3E7EC]/80 border border-zinc-300/90 p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#18181B]">
              <AlertTriangle
                className="w-4 h-4 text-[#0A0A0A] shrink-0"
                aria-hidden="true"
              />
              <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em]">
                PROBLEM STATEMENT
              </h4>
            </div>
            <p className="text-sm text-[#1F242D] leading-[1.7]">
              {project.problemStatement}
            </p>
          </div>

          <div className="rounded-[20px] bg-[#E3E7EC]/80 border border-zinc-300/90 p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#18181B]">
              <CheckCircle2
                className="w-4 h-4 text-[#0A0A0A] shrink-0"
                aria-hidden="true"
              />
              <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em]">
                SOLUTION ARCHITECTURE
              </h4>
            </div>
            <p className="text-sm text-[#1F242D] leading-[1.7]">
              {project.solutionArchitecture}
            </p>
          </div>
        </section>
      )}

      {/* Outcomes & Impact */}
      <section className="space-y-3.5">
        <h4 className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-[#18181B]">
          OUTCOMES &amp; IMPACT
        </h4>
        <div className="rounded-[20px] bg-[#E3E7EC]/80 border border-zinc-300/90 p-5 sm:p-6">
          <ul className="space-y-2.5">
            {project.outcomes.map((outcome, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#18181B] leading-relaxed"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] mt-2 shrink-0"
                  aria-hidden="true"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tech Stack & Live Demo Link */}
      <section className="pt-4 border-t border-zinc-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center px-3 py-1 rounded-lg bg-[#F1F3F6] border border-zinc-300/80 font-mono text-xs text-zinc-700"
            >
              {tech}
            </span>
          ))}
        </div>

        {showActionButtons &&
          (project.liveDemoUrl || !project.hideGithubButton) && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 bg-white text-[#0A0A0A] text-xs sm:text-sm font-medium hover:border-[#0A0A0A] transition-colors"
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
                  className="justify-center px-5 py-2.5 rounded-full bg-[#18181B] text-white text-xs sm:text-sm font-medium hover:bg-[#0A0A0A] transition-colors"
                />
              )}
            </div>
          )}
      </section>
    </div>
  );
}
