import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface SocialPlaceholderLinkProps {
  label: string;
  url: string | null;
  placeholderNote: string;
  icon?: React.ReactNode;
  iconOnly?: boolean;
  className?: string;
}

export function SocialPlaceholderLink({
  label,
  url,
  placeholderNote,
  icon,
  iconOnly = false,
  className = '',
}: SocialPlaceholderLinkProps) {
  const [showNotice, setShowNotice] = useState(false);

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className={`inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap shrink-0 ${className}`}
      >
        {icon}
        {!iconOnly && (
          <>
            <span>{label}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </>
        )}
      </a>
    );
  }

  return (
    <div className="relative inline-flex">
      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        onBlur={() => window.setTimeout(() => setShowNotice(false), 180)}
        aria-label={label}
        className={`inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer ${className}`}
        title={placeholderNote}
      >
        {icon}
        {!iconOnly && (
          <>
            <span>{label}</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          </>
        )}
      </button>

      {showNotice && (
        <div
          role="status"
          className="absolute left-0 top-full mt-2.5 z-30 w-64 p-3 rounded-xl bg-[#0A0A0A] text-white text-xs leading-relaxed shadow-xl border border-zinc-800"
        >
          <p className="font-medium text-zinc-100">{label} Placeholder</p>
          <p className="text-zinc-400 mt-1">{placeholderNote}</p>
        </div>
      )}
    </div>
  );
}
