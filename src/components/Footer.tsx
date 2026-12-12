import { ArrowUp } from 'lucide-react';
import { PROFILE, SectionId } from '../data/portfolioData';

interface FooterProps {
  onReplayIntro?: () => void;
  onNavigateSection?: (sectionId: SectionId) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const githubHref = PROFILE.githubUrl || 'https://github.com/sneha-cosmo';
  const linkedinHref =
    PROFILE.linkedinUrl || 'https://www.linkedin.com/in/sneha-r-tech';

  const handleBackToTop = () => {
    if (onNavigateSection) {
      onNavigateSection('home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="no-print border-t border-zinc-300/80 bg-[#E4E7ED]/90">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 sm:py-12">
        {/* Top Row: Name & Role on left, Back to Top button on right */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-zinc-300/80">
          <div className="space-y-1">
            <p className="font-mono text-base sm:text-lg font-bold tracking-[0.06em] uppercase text-[#18181B]">
              {PROFILE.displayNameUpper}
            </p>
            <p className="font-mono text-xs sm:text-sm text-zinc-600">
              {PROFILE.professionalTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-2.5 rounded-2xl bg-[#F8F9FB] hover:bg-white border border-white/95 shadow-[0_6px_18px_-6px_rgba(24,24,27,0.14)] font-mono text-xs sm:text-sm font-medium text-[#18181B] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Row: Copyright on left, GitHub · LinkedIn · Email on right */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs sm:text-[13px] text-zinc-600">
          <p>
            © {new Date().getFullYear()} {PROFILE.displayNameUpper}. All rights
            reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0A0A0A] transition-colors"
            >
              GitHub
            </a>
            <span className="text-zinc-400" aria-hidden="true">
              ·
            </span>
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0A0A0A] transition-colors"
            >
              LinkedIn
            </a>
            <span className="text-zinc-400" aria-hidden="true">
              ·
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#0A0A0A] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
