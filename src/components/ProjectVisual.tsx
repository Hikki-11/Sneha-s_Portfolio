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
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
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

  if (project.customVisual === 'invpredict') {
    return (
      <div
        className={`relative overflow-hidden bg-[#101113] flex items-center justify-center p-6 ${className}`}
      >
        <svg
          viewBox="0 0 640 420"
          className="w-full h-full max-w-[560px] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          aria-label="InvPredict Enterprise Inventory & Financial Management System wireframe visual"
        >
          <defs>
            <pattern id="invGrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#27272A"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="640" height="420" fill="url(#invGrid)" />

          {/* Main ERP Window Frame */}
          <rect
            x="24"
            y="24"
            width="592"
            height="372"
            rx="12"
            fill="#141518"
            stroke="#3F3F46"
            strokeWidth="1.2"
          />
          <line x1="24" y1="64" x2="616" y2="64" stroke="#27272A" strokeWidth="1" />
          <circle cx="48" cy="44" r="4" fill="#71717A" />
          <circle cx="64" cy="44" r="4" fill="#52525B" />
          <circle cx="80" cy="44" r="4" fill="#3F3F46" />
          <rect x="468" y="35" width="124" height="18" rx="9" fill="#27272A" />
          <rect x="484" y="42" width="92" height="4" rx="2" fill="#A1A1AA" />

          {/* Left Navigation Sidebar */}
          <rect x="38" y="80" width="112" height="300" rx="8" fill="#0D0E10" stroke="#27272A" />
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <g key={row}>
              <rect
                x="50"
                y={98 + row * 36}
                width="88"
                height="24"
                rx="6"
                fill={row === 0 ? '#FAFAFA' : '#18181B'}
              />
              <rect
                x="60"
                y={107 + row * 36}
                width={row === 0 ? 52 : 62}
                height="6"
                rx="2"
                fill={row === 0 ? '#09090B' : '#71717A'}
              />
            </g>
          ))}

          {/* Top KPI Metric Cards */}
          {[0, 1, 2].map((col) => {
            const x = 166 + col * 148;
            return (
              <g key={col}>
                <rect
                  x={x}
                  y="80"
                  width="136"
                  height="74"
                  rx="8"
                  fill="#0D0E10"
                  stroke="#27272A"
                />
                <rect x={x + 14} y="96" width="64" height="6" rx="2" fill="#52525B" />
                <rect x={x + 14} y="114" width="84" height="14" rx="3" fill="#FAFAFA" fillOpacity="0.92" />
                <rect x={x + 14} y="136" width="46" height="5" rx="2" fill="#71717A" />
              </g>
            );
          })}

          {/* Stock & Batch Analytics Chart Panel */}
          <rect x="166" y="168" width="284" height="122" rx="8" fill="#0D0E10" stroke="#27272A" />
          {[38, 64, 52, 82, 72, 94, 68].map((h, i) => (
            <rect
              key={i}
              x={186 + i * 36}
              y={274 - h}
              width="20"
              height={h}
              rx="3"
              fill={i === 5 ? '#FAFAFA' : '#3F3F46'}
            />
          ))}

          {/* GST & Batch Expiry Status Card */}
          <rect x="462" y="168" width="136" height="122" rx="8" fill="#0D0E10" stroke="#27272A" />
          <circle cx="530" cy="218" r="28" fill="none" stroke="#27272A" strokeWidth="8" />
          <circle
            cx="530"
            cy="218"
            r="28"
            fill="none"
            stroke="#FAFAFA"
            strokeWidth="8"
            strokeDasharray="118 180"
            strokeLinecap="round"
          />
          <rect x="486" y="262" width="88" height="7" rx="2" fill="#A1A1AA" />

          {/* Bottom Ledger / Batch Table */}
          <rect x="166" y="304" width="432" height="76" rx="8" fill="#0D0E10" stroke="#27272A" />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x="182" y={318 + r * 20} width="84" height="6" rx="2" fill="#E4E4E7" fillOpacity="0.85" />
              <rect x="292" y={318 + r * 20} width="120" height="6" rx="2" fill="#52525B" />
              <rect x="440" y={318 + r * 20} width="64" height="6" rx="2" fill="#71717A" />
              <rect x="526" y={316 + r * 20} width="56" height="10" rx="5" fill="#27272A" />
            </g>
          ))}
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
