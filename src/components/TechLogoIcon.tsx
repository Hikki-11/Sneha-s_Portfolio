import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Github,
  Globe,
  Keyboard,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

interface TechLogoIconProps {
  name: string;
  className?: string;
}

/**
 * Renders crisp monochrome vector technology logos and icons matching the portfolio's editorial palette.
 */
export function TechLogoIcon({
  name,
  className = 'w-4 h-4',
}: TechLogoIconProps) {
  const key = name.toLowerCase();

  if (key === 'python') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M11.9 2C7.9 2 8.2 3.7 8.2 3.7V5.5H12.1V6.1H6.6C6.6 6.1 4 5.8 4 9.7C4 13.6 6.3 13.4 6.3 13.4H7.7V11.6C7.7 11.6 7.6 9.3 10 9.3H13.8C13.8 9.3 16 9.3 16 7.2V3.9C16 3.9 16.3 2 11.9 2Z"
          fill="#18181B"
        />
        <circle cx="9.9" cy="4.2" r="0.85" fill="#FFFFFF" />
        <path
          d="M12.1 22C16.1 22 15.8 20.3 15.8 20.3V18.5H11.9V17.9H17.4C17.4 17.9 20 18.2 20 14.3C20 10.4 17.7 10.6 17.7 10.6H16.3V12.4C16.3 12.4 16.4 14.7 14 14.7H10.2C10.2 14.7 8 14.7 8 16.8V20.1C8 20.1 7.7 22 12.1 22Z"
          fill="#52525B"
        />
        <circle cx="14.1" cy="19.8" r="0.85" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === 'tensorflow') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12.6 2.5L21 7.3V11.1L15.4 7.9V10.5L18.3 12.2V15.5L15.4 13.9V20.6L12.6 22.2V2.5Z"
          fill="#52525B"
        />
        <path
          d="M11.4 2.5L3 7.3V11.1L8.6 7.9V20.6L11.4 22.2V2.5Z"
          fill="#18181B"
        />
      </svg>
    );
  }

  if (key === 'opencv') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="7.2" r="3.3" stroke="#18181B" strokeWidth="2.2" />
        <circle cx="7.4" cy="15.8" r="3.3" stroke="#52525B" strokeWidth="2.2" />
        <circle cx="16.6" cy="15.8" r="3.3" stroke="#3F3F46" strokeWidth="2.2" />
      </svg>
    );
  }

  if (key === 'react') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#18181B" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#27272A" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#27272A"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#27272A"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (key === 'javascript') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#18181B" />
        <text
          x="12"
          y="16.2"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="800"
          fontFamily="monospace"
          fill="#FFFFFF"
        >
          JS
        </text>
      </svg>
    );
  }

  if (key === 'html') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" fill="#18181B" />
        <path d="M12 5V19.2L16.9 17.8L18.1 5H12Z" fill="#3F3F46" />
        <path
          d="M7.5 8.2H16.5L16.2 10.6H9.9L10.1 12.6H16L15.4 16.8L12 17.7L8.6 16.8L8.4 14.3H10.5L10.7 15.4L12 15.7L13.4 15.4L13.6 14.3H8L7.5 8.2Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === 'css') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" fill="#27272A" />
        <path d="M12 5V19.2L16.9 17.8L18.1 5H12Z" fill="#52525B" />
        <path
          d="M7.6 8.2H16.4L16.1 10.6H11.8L15.8 12.2L15.3 16.8L12 17.7L8.7 16.8L8.5 14.3H10.6L10.8 15.4L12 15.7L13.3 15.4L13.5 13.7H8.3L8.1 11.7H12.7L12.9 10.4H7.8L7.6 8.2Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === 'java') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M8.5 15.8C8.5 15.8 7.5 16.4 9.2 16.7C11.3 17 12.4 16.9 14.7 16.4C14.7 16.4 15.3 16.8 16.2 17.1C11 19.3 4.5 17 8.5 15.8Z" fill="#3F3F46" />
        <path d="M8 13.4C8 13.4 6.9 14.2 8.6 14.4C10.9 14.7 12.8 14.7 16 14C16 14 16.4 14.4 17 14.7C10.8 16.5 3.9 14.8 8 13.4Z" fill="#52525B" />
        <path d="M12.5 3.5C14.3 5.7 10.5 7.4 11.5 9.8C12 10.9 13.3 11.6 13.3 11.6C10.5 10.7 9.7 8.8 10.7 7.1C11.6 5.6 12.7 4.7 12.5 3.5Z" fill="#18181B" />
        <path d="M15.1 6C16.2 7.5 13.8 8.8 14.5 10.4C13.2 9.4 13.1 8.1 13.9 7.1C14.4 6.5 14.9 6.3 15.1 6Z" fill="#52525B" />
        <path d="M7 19.2C10.4 20 15.6 19.8 17.8 18.8" stroke="#18181B" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === 'c') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#27272A" />
        <path d="M15.4 9.6C14.6 8.6 13.4 8 12 8C9.6 8 7.8 9.8 7.8 12C7.8 14.2 9.6 16 12 16C13.4 16 14.6 15.4 15.4 14.4" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === 'c++') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#18181B" />
        <text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="800" fontFamily="monospace" fill="#FFFFFF">
          C++
        </text>
      </svg>
    );
  }

  if (key === 'bootstrap') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#18181B" />
        <text x="12" y="16.2" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="sans-serif" fill="#FFFFFF">
          B
        </text>
      </svg>
    );
  }

  if (key === 'spring boot') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#18181B" />
        <path d="M12 7.5V12M9.2 9.3A4 4 0 1 0 14.8 9.3" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === 'mongodb' || key === 'mongodb atlas') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M12 2.5C15.5 6.8 17 10.6 17 13.6C17 16.9 14.8 19.2 12 20.8C9.2 19.2 7 16.9 7 13.6C7 10.6 8.5 6.8 12 2.5Z" fill="#18181B" />
        <path d="M12 6.5V21.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === 'intellij idea') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#18181B" />
        <text x="12" y="14.2" textAnchor="middle" fontSize="8.8" fontWeight="800" fontFamily="monospace" fill="#FFFFFF">
          IJ
        </text>
        <line x1="7" y1="17.5" x2="14" y2="17.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === 'node.js') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#E4E4E7" stroke="#18181B" strokeWidth="1.6" />
        <text x="12" y="14.8" textAnchor="middle" fontSize="7.2" fontWeight="700" fontFamily="monospace" fill="#18181B">
          JS
        </text>
      </svg>
    );
  }

  if (key === 'supabase' || key === 'supabase cloud') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M13.3 21.2C12.7 21.9 11.5 21.5 11.5 20.6V13.4H19.6C20.5 13.4 21 14.4 20.4 15.1L13.3 21.2Z" fill="#18181B" />
        <path d="M10.7 2.8C11.3 2.1 12.5 2.5 12.5 3.4V10.6H4.4C3.5 10.6 3 9.6 3.6 8.9L10.7 2.8Z" fill="#52525B" />
      </svg>
    );
  }

  if (key === 'aws') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <text x="12" y="13" textAnchor="middle" fontSize="8.5" fontWeight="800" fontFamily="sans-serif" fill="#18181B">
          AWS
        </text>
        <path d="M4.5 16.5C8.5 19.3 15.5 19.3 19.5 16.5" stroke="#52525B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17.5 15.6L20 16.3L18.7 18.5" stroke="#52525B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key === 'snowflake') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4" stroke="#27272A" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key === 'google colab') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M8.5 7.5A4.5 4.5 0 1 0 8.5 16.5" stroke="#18181B" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M15.5 7.5A4.5 4.5 0 1 1 15.5 16.5" stroke="#52525B" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M8.5 7.5C11 7.5 13 16.5 15.5 16.5" stroke="#3F3F46" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === 'vs code') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M17.8 3.2L21 4.8V19.2L17.8 20.8L8.4 12L17.8 3.2Z" fill="#18181B" />
        <path d="M17.8 3.2L4.2 15.8L6.6 17.5L17.8 8.4V3.2Z" fill="#3F3F46" />
        <path d="M17.8 20.8L4.2 8.2L6.6 6.5L17.8 15.6V20.8Z" fill="#52525B" />
      </svg>
    );
  }

  const mono = `${className} text-[#18181B]`;

  if (key === 'git') return <GitBranch className={mono} aria-hidden="true" />;
  if (key === 'github') return <Github className={mono} aria-hidden="true" />;
  if (key === 'mysql' || key === 'cloud data warehousing') {
    return <Database className={mono} aria-hidden="true" />;
  }
  if (key === 'express.js') return <Server className={mono} aria-hidden="true" />;
  if (key === 'cnn' || key === 'deep learning') {
    return <Brain className={mono} aria-hidden="true" />;
  }
  if (key === 'machine learning') return <Sparkles className={mono} aria-hidden="true" />;
  if (key === 'streamlit cloud') return <Globe className={mono} aria-hidden="true" />;
  if (key.includes('typewriting') || key.includes('typing')) {
    return <Keyboard className={mono} aria-hidden="true" />;
  }
  if (key.includes('documentation') || key.includes('writing') || key.includes('formatting')) {
    return <FileText className={mono} aria-hidden="true" />;
  }
  if (key.includes('cloud')) return <Cloud className={mono} aria-hidden="true" />;
  if (key.includes('speed') || key.includes('accuracy')) {
    return <Zap className={mono} aria-hidden="true" />;
  }
  if (key.includes('api') || key.includes('terminal')) {
    return <Terminal className={mono} aria-hidden="true" />;
  }
  if (key.includes('hardware') || key.includes('esp')) {
    return <Cpu className={mono} aria-hidden="true" />;
  }
  if (key.includes('layers')) return <Layers className={mono} aria-hidden="true" />;

  return <Code2 className={mono} aria-hidden="true" />;
}
