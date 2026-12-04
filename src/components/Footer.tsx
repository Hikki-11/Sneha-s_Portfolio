import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  NAVIGATION_ITEMS,
  PROFILE,
  SectionId,
} from '../data/portfolioData';

interface FooterProps {
  onReplayIntro: () => void;
  onNavigateSection: (sectionId: SectionId) => void;
}

export function Footer({ onReplayIntro, onNavigateSection }: FooterProps) {
  return (
    <footer className="no-print border-t border-zinc-200 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-200/80">
          <div className="md:col-span-5 space-y-3">
            <p className="text-xl font-semibold tracking-tight text-[#0A0A0A]">
              {PROFILE.name}
            </p>
            <p className="text-sm text-zinc-600 max-w-sm leading-relaxed">
              {PROFILE.professionalTitle}
            </p>
            <p className="text-xs text-zinc-500">{PROFILE.location}</p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium tracking-wider text-zinc-500">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {NAVIGATION_ITEMS.map((item) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => onNavigateSection(item.sectionId)}
                  className="text-sm text-zinc-700 hover:text-[#0A0A0A] transition-colors w-fit text-left cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium tracking-wider text-zinc-500">
              Direct Contact
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-sm text-[#0A0A0A] hover:underline w-fit"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                to="/resume"
                className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-[#0A0A0A] transition-colors w-fit"
              >
                <span>View 1-Page Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-[#0A0A0A] transition-colors w-fit"
              >
                <span>Download Resume PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-600 hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay Introduction</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
