import { useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0E0E0F] ${className}`}>
        <img
          src={project.image}
          alt={`${project.name} — ${project.subtitle}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      </div>
    );
  }

  if (project.customVisual === 'fruit-store') {
    return (
      <div
        className={`relative overflow-hidden bg-[#121213] flex items-center justify-center p-6 ${className}`}
      >
        <svg
          viewBox="0 0 640 420"
          className="w-full h-full max-w-[560px] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          aria-label="Fruit Store Website responsive editorial wireframe visual"
        >
          {/* Minimalist monochrome storefront wireframe */}
          <rect
            x="24"
            y="24"
            width="592"
            height="372"
            rx="12"
            fill="#18181B"
            stroke="#3F3F46"
            strokeWidth="1.2"
          />
          <line x1="24" y1="68" x2="616" y2="68" stroke="#27272A" strokeWidth="1" />
          <circle cx="48" cy="46" r="4" fill="#52525B" />
          <circle cx="64" cy="46" r="4" fill="#3F3F46" />
          <circle cx="80" cy="46" r="4" fill="#27272A" />
          <rect x="240" y="39" width="160" height="14" rx="7" fill="#27272A" />

          {/* Storefront hero banner */}
          <rect
            x="48"
            y="92"
            width="544"
            height="112"
            rx="8"
            fill="#09090B"
            stroke="#27272A"
          />
          <rect x="74" y="122" width="176" height="14" rx="2" fill="#FAFAFA" fillOpacity="0.9" />
          <rect x="74" y="148" width="230" height="8" rx="2" fill="#71717A" />
          <rect x="74" y="168" width="84" height="18" rx="9" fill="#FAFAFA" />
          {/* Sculptural geometric botanical emblem */}
          <circle cx="512" cy="148" r="34" fill="none" stroke="#FAFAFA" strokeOpacity="0.28" strokeWidth="1.2" />
          <circle cx="512" cy="148" r="20" fill="#27272A" stroke="#FAFAFA" strokeOpacity="0.55" />
          <path d="M512 124 Q524 110 538 116 Q528 130 512 128" fill="#FAFAFA" fillOpacity="0.7" />

          {/* 3-Column responsive product grid */}
          {[0, 1, 2].map((col) => {
            const x = 48 + col * 188;
            return (
              <g key={col}>
                <rect
                  x={x}
                  y="224"
                  width="168"
                  height="148"
                  rx="8"
                  fill="#0E0E10"
                  stroke="#27272A"
                />
                <circle
                  cx={x + 84}
                  cy="278"
                  r="24"
                  fill="#18181B"
                  stroke="#52525B"
                  strokeWidth="1.2"
                />
                <rect x={x + 20} y="320" width="90" height="8" rx="2" fill="#E4E4E7" fillOpacity="0.85" />
                <rect x={x + 20} y="338" width="56" height="6" rx="2" fill="#52525B" />
                <rect x={x + 124} y="332" width="24" height="16" rx="8" fill="#27272A" />
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (project.customVisual === 'digital-smell') {
    return (
      <div
        className={`relative overflow-hidden bg-[#0A0A0B] flex items-center justify-center p-6 ${className}`}
      >
        <svg
          viewBox="0 0 640 420"
          className="w-full h-full max-w-[560px] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          aria-label="Digital Smell embedded gas sensor and anomaly detection waveform visual"
        >
          {/* Architectural telemetry grid */}
          <defs>
            <pattern id="smellGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#27272A"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>
          <rect width="640" height="420" fill="url(#smellGrid)" />

          {/* Concentric molecular detection radar rings */}
          <g transform="translate(215, 210)">
            {[36, 72, 108, 144].map((r, i) => (
              <circle
                key={r}
                cx="0"
                cy="0"
                r={r}
                fill="none"
                stroke="#FAFAFA"
                strokeOpacity={0.42 - i * 0.08}
                strokeWidth={i === 1 ? 1.4 : 0.9}
                strokeDasharray={i % 2 === 1 ? '4 6' : undefined}
              />
            ))}
            <circle cx="0" cy="0" r="10" fill="#FAFAFA" />
            {/* Gas particle scatter nodes */}
            <circle cx="52" cy="-38" r="3.5" fill="#FAFAFA" fillOpacity="0.85" />
            <circle cx="-68" cy="46" r="3" fill="#A1A1AA" />
            <circle cx="88" cy="30" r="4" fill="#FAFAFA" fillOpacity="0.7" />
            <circle cx="-44" cy="-78" r="2.5" fill="#71717A" />
            <line x1="0" y1="0" x2="88" y2="30" stroke="#FAFAFA" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="0" y1="0" x2="52" y2="-38" stroke="#FAFAFA" strokeOpacity="0.35" strokeWidth="1" />
          </g>

          {/* Right-side sensor anomaly waveform */}
          <g transform="translate(390, 96)">
            <rect
              x="0"
              y="0"
              width="210"
              height="228"
              rx="8"
              fill="#111113"
              stroke="#3F3F46"
              strokeWidth="1"
            />
            <line x1="16" y1="118" x2="194" y2="118" stroke="#27272A" strokeDasharray="3 4" />
            <path
              d="M 16 146 Q 36 144 52 142 T 86 140 T 108 134 L 122 58 L 136 154 L 150 132 T 194 140"
              fill="none"
              stroke="#FAFAFA"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="122" cy="58" r="5" fill="#FAFAFA" />
            <circle cx="122" cy="58" r="12" fill="none" stroke="#FAFAFA" strokeOpacity="0.4" />
            <rect x="16" y="182" width="112" height="6" rx="2" fill="#52525B" />
            <rect x="16" y="198" width="76" height="6" rx="2" fill="#3F3F46" />
          </g>
        </svg>
      </div>
    );
  }

  /* Resilient editorial fallback container */
  return (
    <div
      className={`relative overflow-hidden bg-[#111112] flex flex-col items-center justify-center p-8 text-center ${className}`}
    >
      <span className="font-mono text-xs text-zinc-500 tracking-widest mb-2">
        {project.index}
      </span>
      <p className="text-lg font-medium text-white tracking-tight">
        {project.name}
      </p>
      <p className="text-xs text-zinc-400 mt-1">{project.category}</p>
    </div>
  );
}
