import React, { useRef } from 'react';
import { Camera, RotateCcw } from 'lucide-react';
import { usePortfolioCustomization } from '../context/PortfolioMediaContext';

interface PortraitFrameProps {
  variant?: 'cinematic' | 'editorial';
  className?: string;
  allowUpload?: boolean;
  src?: string | null;
}

export function PortraitFrame({
  variant = 'editorial',
  className = '',
  allowUpload = true,
  src,
}: PortraitFrameProps) {
  const { portraitSrc, setPortraitSrc } = usePortfolioCustomization();
  const inputRef = useRef<HTMLInputElement>(null);
  const resolvedSrc = src !== undefined ? src : portraitSrc;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPortraitSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const isCinematic = variant === 'cinematic';

  return (
    <div
      className={`relative overflow-hidden select-none group ${
        isCinematic
          ? 'bg-[#050505]'
          : 'bg-[#111111] border border-zinc-200/80 rounded-2xl'
      } ${className}`}
    >
      {resolvedSrc ? (
        <>
          <img
            src={resolvedSrc}
            alt="Portrait of Sneha R"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            className={`w-full h-full object-cover object-[50%_14%] transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
              isCinematic
                ? 'grayscale contrast-110 brightness-105'
                : ''
            }`}
          />
          {isCinematic && (
            <>
              {/* Wide, generous studio lighting area with soft outer edge feather into #050505 */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 64% at 48% 40%, rgba(255,255,255,0.06) 0%, transparent 72%)',
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 78% 76% at 50% 44%, transparent 56%, rgba(5,5,5,0.42) 84%, #050505 100%)',
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#050505]/70 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#050505] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#050505]/75 to-transparent" />
            </>
          )}
        </>
      ) : (
        /* Replaceable monochrome fine-art portrait placeholder (never assumes a real photo) */
        <div className="relative w-full h-full flex items-center justify-center bg-[#090909]">
          {/* Subtle studio chiaroscuro spotlight */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 56% 36%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 34%, rgba(5,5,5,0.92) 74%, #050505 100%)',
            }}
          />

          {/* Subtle editorial halftone matrix backdrop */}
          <svg
            className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id={`portrait-dots-${variant}`}
                width="14"
                height="14"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="0.9" fill="#ffffff" />
              </pattern>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill={`url(#portrait-dots-${variant})`}
            />
          </svg>

          {/* Editorial monochrome portrait silhouette study */}
          <svg
            viewBox="0 0 400 500"
            className="relative z-10 w-[84%] h-[88%] max-w-[360px] object-contain"
            aria-label="Replaceable monochrome portrait placeholder for Sneha R"
          >
            <defs>
              <linearGradient
                id={`rimLight-${variant}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
                <stop offset="45%" stopColor="#a1a1aa" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#18181b" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient
                id={`figureFill-${variant}`}
                x1="25%"
                y1="10%"
                x2="80%"
                y2="95%"
              >
                <stop offset="0%" stopColor="#27272a" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#141416" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#050505" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Architectural viewfinder framing corners */}
            <g stroke="#ffffff" strokeOpacity="0.24" strokeWidth="1" fill="none">
              <path d="M24 44 L24 24 L44 24" />
              <path d="M356 24 L376 24 L376 44" />
              <path d="M24 456 L24 476 L44 476" />
              <path d="M356 476 L376 476 L376 456" />
            </g>

            {/* Fine circular aura rings */}
            <circle
              cx="200"
              cy="196"
              r="116"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.1"
              strokeDasharray="2 6"
            />

            {/* Minimalist sculptural silhouette */}
            <path
              d="M200 108 C236 108 262 138 262 178 C262 214 240 245 200 245 C160 245 138 214 138 178 C138 138 164 108 200 108 Z"
              fill={`url(#figureFill-${variant})`}
              stroke={`url(#rimLight-${variant})`}
              strokeWidth="1.4"
            />
            <path
              d="M84 468 C90 362 132 308 200 308 C268 308 310 362 316 468 Z"
              fill={`url(#figureFill-${variant})`}
              stroke={`url(#rimLight-${variant})`}
              strokeWidth="1.4"
            />
            <path
              d="M174 240 L174 316 Q200 330 226 316 L226 240"
              fill={`url(#figureFill-${variant})`}
            />

            {/* Subtle editorial monogram & caption inside frame */}
            <text
              x="200"
              y="404"
              textAnchor="middle"
              fill="#ffffff"
              fillOpacity="0.82"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="24"
              fontStyle="italic"
              letterSpacing="1"
            >
              Sneha R
            </text>
            <text
              x="200"
              y="428"
              textAnchor="middle"
              fill="#a1a1aa"
              fillOpacity="0.72"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="10"
              letterSpacing="2.2"
            >
              PORTRAIT PLACEHOLDER
            </text>
          </svg>

          {isCinematic && (
            <>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#050505] to-transparent" />
            </>
          )}
        </div>
      )}

      {/* Subtle replaceable portrait control */}
      {allowUpload && (
        <div
          className="absolute top-4 right-4 z-20 flex items-center gap-2 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Upload portrait photograph preview"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black text-white text-xs font-medium border border-white/20 backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Preview your own black-and-white portrait photograph"
          >
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{portraitSrc ? 'Change Photo' : 'Replace Portrait'}</span>
          </button>
          {portraitSrc && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPortraitSrc(null);
              }}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/75 hover:bg-black text-white border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
              title="Reset to placeholder"
              aria-label="Reset portrait placeholder"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
